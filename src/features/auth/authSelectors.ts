import type { RootState } from '@/store/store';

export const selectAuthStatus = (state: RootState) =>
    state.auth.status;

export const selectIsInitializing = (state: RootState) =>
    state.auth.status === 'initializing';

export const selectIsAuthenticated = (state: RootState) =>
    state.auth.status === 'authenticated';

export const selectAuthSession = (state: RootState) => 
    state.auth.session;

export const selectCurrentUser = (state: RootState) =>
    state.auth.session?.user ?? null;

export const selectToken = (state: RootState) => 
    state.auth.session?.token ?? null;

export const selectUserRole = (state:RootState) => 
    state.auth.session?.user.role ?? null;