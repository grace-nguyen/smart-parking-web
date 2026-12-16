    'use client';

import { Provider } from "react-redux";
import { store } from "../store/store";
import type { ReactNode } from "react";
import AuthInitializer from "@/features/auth/components/AuthInitializer";

interface Props {
    readonly children: ReactNode;
}

export const StoreProvider = ({ children }: Props) => {
    return (
        <Provider store={store}>
            <AuthInitializer />
            {children}
        </Provider>
    )
};