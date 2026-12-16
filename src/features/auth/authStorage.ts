import type { AuthSession } from "./types";

const AUTH_STORAGE_KEY = 'smartparking.auth.session';

function isValidSession(value: unknown): value is AuthSession {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const session = value as Partial<AuthSession>;

    return (
        typeof session.token === 'string' && 
        session.token.trim().length > 0 &&
        typeof session.user?.username === 'string' && 
        session.user.username.trim().length > 0 && 
        (
            session.user.role === 'Admin' ||
            session.user.role === 'Staff'
        )
    );
}

function isTokenExpired(token: string): boolean {
    try {
        const parts = token.split('.');

        if (parts.length !==3) {
            return true;
        }

        const base64 = parts[1]
            .replace(/-/g, '+')
            .replace(/_/g, '/');

        const payload = JSON.parse(atob(base64));

        return (
            typeof payload.exp !== 'number' ||
            !Number.isFinite(payload.exp) ||
            payload.exp * 1000 <= Date.now()
        );
    } catch {
        return true;
    }
}

export const authStorage = {
    getSession(): AuthSession | null {
        if (typeof window === 'undefined') {
            return null;
        }

        try {
            const storedSession = localStorage.getItem(AUTH_STORAGE_KEY);

            if (!storedSession) {
                return null;
            }

            const session: unknown = JSON.parse(storedSession);

            if (!isValidSession(session) || isTokenExpired(session.token)) {
                authStorage.clearSession();
                return null;
            }

            return session;
        } catch {
            authStorage.clearSession();
            return null;
        }
    },

    saveSession(session: AuthSession): void {
        if (typeof window === 'undefined') {
            return;
        }

        localStorage.setItem(
            AUTH_STORAGE_KEY,
            JSON.stringify(session)
        );
    },

    clearSession(): void {
        if (typeof window === 'undefined') {
            return;
        }

        try {
            localStorage.removeItem(AUTH_STORAGE_KEY);
        } catch {}
    },
}
