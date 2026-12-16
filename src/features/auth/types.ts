export type UserRole = 'Admin' | 'Staff';

export interface User {
    username: string;
    role: UserRole;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    message: string;
    token: string;
    username: string;
    role: UserRole;
}

export interface AuthSession {
    token: string;
    user: User;
}

export type AuthStatus = 
    | 'initializing'
    | 'authenticated'
    | 'unauthenticated';

export type AuthState = 
    | {
        status: 'initializing',
        session: null
    }
    | {
        status: 'authenticated'
        session: AuthSession
    }
    | {
        status: 'unauthenticated'
        session: null
    };