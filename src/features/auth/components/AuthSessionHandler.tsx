'use client';

import { useEffect } from "react";
import toast from "react-hot-toast";

import { useEndSession } from "../hooks/useEndSession";
import { setUnauthorizedHandler } from "@/lib/api";

export default function AuthSessionHandler() {
    const endSession  = useEndSession();

    useEffect(() => {
        const unregister = setUnauthorizedHandler(
            (requestToken) => {
                const hasEndSession = endSession(requestToken);

                if (hasEndSession) {
                    toast.error(
                        'Your session has expired. Please sign in again.',
                        { id: 'session-expired' }
                    );
                }
            }
        );
        return unregister
    }, [endSession]);

    return null;
}