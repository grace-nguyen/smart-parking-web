'use client';

import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useAppDispatch } from "@/store/hooks";
import { selectAuthSession } from "../authSelectors";
import { store } from "@/store/store";
import { authStorage } from "../authStorage";
import { logout } from "../authSlice";


export function useEndSession() {
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();

    const endSession = useCallback(
        (requestToken?: string): boolean => {
            const currentSession = selectAuthSession(store.getState());

            if (!currentSession) return false;

            if (requestToken !== undefined && requestToken !== currentSession.token) 
            {
                return false;
            }

            authStorage.clearSession();
            dispatch(logout());
            queryClient.clear();

            return true;
        },
        [dispatch, queryClient]
    );

    return endSession;
}
