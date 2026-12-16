'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

import { useAppSelector } from '@/store/hooks';
import { selectAuthStatus } from '../authSelectors';

interface GuestGuardProps {
    readonly children: ReactNode;
}

export default function GuestGuard({ children }: GuestGuardProps) {
    const status = useAppSelector(selectAuthStatus);
    const router = useRouter();

    useEffect(() => {
        if (status === 'authenticated') {
            router.replace('/dashboard');
        }
    }, [status, router]);

    if (status !== 'unauthenticated') {
        return (
            <div
                role='status'
                className='min-h-screen flex flex-col items-center justify-center bg-slate-50'
            >
                <Loader2 
                    className='animate-spin text-indigo-600 mn-4'
                    size={48}
                    aria-hidden="true"
                />

                <p className='text-slate-50 font-medium'>
                    {status === 'initializing'
                        ? 'Verifying your session...'
                        : 'Redirecting to dashboard..'
                    }
                </p>
            </div>
        );
    }
    return <>{children}</>;
}
