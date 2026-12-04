import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
    token: string | null;
    userName: string | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
    userName: typeof window !== 'undefined' ? localStorage.getItem('userName'): null,
    isAuthenticated: typeof window !== 'undefined' ? !!localStorage.getItem('token') : false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<{ token: string; userName: string }>) => {
            state.token = action.payload.token;
            state.userName = action.payload.userName;
            state.isAuthenticated = true;
            localStorage.setItem('token', action.payload.token);
        },
        logout: (state) => {
            state.token = null;
            state.userName = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('userName');
        }
    }
})

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer; 