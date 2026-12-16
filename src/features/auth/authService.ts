import api from "@/lib/api";

import { LoginRequest, LoginResponse, AuthSession } from './types';

export const authService = {
    async login(credentials: LoginRequest): Promise<AuthSession> {
        const { data } = await api.post<LoginResponse>(
            '/auth/login', credentials
        );
        
        return {
            token: data.token,
            user: {
                username: data.username,
                role: data.role
            },
        };
    },
};
