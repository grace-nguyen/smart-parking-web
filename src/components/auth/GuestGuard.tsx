
'use client';
import { useAppSelector } from "@/store/hooks";
import { Loader2 } from 'lucide-react';
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

interface GuestGuardProps {
    readonly children: ReactNode;
}

export default function GuestGuard({ children }: GuestGuardProps) {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (isAuthenticated) {
            router.push('/dashboard')
        }
    }, [isAuthenticated, router]);

    if (isAuthenticated) {
        return (
            <div className='min-h-screen flex flex-col items-center justify-center bg-slate-50'>
                <Loader2 className='animate-spin text-indigo-600 mb-4' size={40} />
                <p className='text-slate-500 font-medium italic'>Verifying your secction...</p>
            </div>
        );
    }
    return <>{children}</>
}