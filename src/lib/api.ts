import axios from "axios";
import { selectAuthSession } from "@/features/auth/authSelectors";
import { store } from "@/store/store";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

type UnauthorizedHandler = (requestToken: string) => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

export function setUnauthorizedHandler(handler: UnauthorizedHandler): () => void {
    unauthorizedHandler = handler;

    return () => {
        if (unauthorizedHandler === handler) {
            unauthorizedHandler = null;
        }
    };
}

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor
api.interceptors.request.use((config) => {
    const session = selectAuthSession(store.getState());

    if (session && config.url !== '/auth/login') {
        config.headers.Authorization = `Bearer ${session.token}`
    }
    return config;
});

// Response Interceptor
api.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (
            axios.isAxiosError(error) &&
            error.response?.status === 401 &&
            error.config?.url !== '/auth/login'
        ) {
            const authorization = error.config?.headers.get('Authorization');

            if (
                typeof authorization === 'string' &&
                authorization.startsWith('Bearer ')
            ) {
                const requestToken = authorization.slice(7);

                unauthorizedHandler?.(requestToken);
            }
        }
        return Promise.reject(error);
    }
)


export default api;