'use client';

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { initializeAuth } from "../authSlice";
import { selectIsInitializing } from "../authSelectors";
import { authStorage } from "../authStorage";

export default function AuthInitializer() {
    const dispatch = useAppDispatch();
    const isInitializing = useAppSelector(selectIsInitializing);

    useEffect(() => {
      if (!isInitializing) return;
    
      const session = authStorage.getSession();
      
      dispatch(initializeAuth(session));
    }, [dispatch, isInitializing]);

    return null;
}