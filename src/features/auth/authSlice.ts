import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthSession, AuthState } from './types';

const initialState = {
    status: 'initializing',
    session: null,
} satisfies AuthState as AuthState;

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (
            _state,
            action: PayloadAction<AuthSession>
        ): AuthState => ({
            status: 'authenticated',
            session: action.payload,
        }),

        initializeAuth: (
            _state,
            action: PayloadAction<AuthSession | null>
        ): AuthState => {
            if (action.payload) {
                return {
                    status: 'authenticated',
                    session: action.payload
                };
            }
            return {
                status: 'unauthenticated',
                session: null
            }
        },

        logout: (): AuthState => ({
            status: 'unauthenticated',
            session: null
        }),
    },
});

export const {
    setCredentials,
    initializeAuth,
    logout,
} = authSlice.actions;

export default authSlice.reducer;

