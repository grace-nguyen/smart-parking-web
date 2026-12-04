'use client';
import { useAppSelector } from '@/store/hooks';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';

interface AuthGuardProps {
    readonly children: ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
    const { isAuthenticated, token } = useAppSelector((state) => state.auth);
    const router = useRouter();

    const [ mounted, setMounted ] = useState<boolean>(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && (!isAuthenticated || !token)) {
            router.push('/login');
        }
    }, [mounted, isAuthenticated, token, router]);

    if (!mounted) {
        return (
            <div className='min-h-screen flex flex-col items-center justify-center bg-slate-50'>
                <Loader2 className='animate-spin text-indigo-600 mb-4' size={40} />
            </div>
        );
    }

    if (!isAuthenticated || !token) {
        return (
            <div className='min-h-screen flex flex-col items-center justify-center bg-slate-50'>
                <Loader2 className='animate-spin text-indigo-600 mb-4' size={40} />
            </div>
        );
    }
    return <>{children}</>
}