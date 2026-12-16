'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

import { useAppSelector } from '@/store/hooks';
import { selectAuthStatus } from '../authSelectors';

interface AuthGuardProps {
    readonly children: ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
    const status = useAppSelector(selectAuthStatus);
    const router = useRouter();

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.replace('/login');
        }
    }, [status, router])

    if (status !== 'authenticated') {
        return (
            <div
                role='status'
                className='min-h-screen flex flex-col items-center justify-center bg-slat-50'
            >
                <Loader2 
                    className='animate-spin text-indigo-600 mb-4'
                    size={40}
                    aria-hidden="true"
                />

                <p className='text-slate-500 font-medium'>
                    {status === 'initializing'
                        ? 'Verifying your session...'
                        : 'Redirecting to sign in...'
                    }
                </p>
            </div>
        );
    }
    return <>{children}</>
}
