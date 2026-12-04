'use client';

import { toast, Toaster } from 'react-hot-toast';
import { useActionState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { Loader2, LogIn } from "lucide-react";
import { useRouter } from "next/navigation";
import api from '../../../lib/api';
import { setCredentials } from "@/features/auth/authSlice";
import axios from 'axios';
import GuestGuard from '@/features/auth/components/GuestGuard';

type ActionState = string | null;

export default function LoginPage() {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const loginAction = async (prevState: ActionState, formData: FormData): Promise<ActionState> => {
        const username = formData.get('username') as string;
        const password = formData.get('password') as string;

        try {
            const response = await api.post('/auth/login', { username, password });

            // Dispatch to redux
            dispatch(setCredentials({ 
                token: response.data.token,
                userName: response.data.username
             }));

            toast.success('Login successful! Welcome back.', { position: 'bottom-center'});
            
            // Navigate to home
            setTimeout(() => router.push('/dashboard'), 1000)

            return null;
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                toast.error( err.response?.data?.message || 'Invalid credentials, please try again.');
                return 'Login failed'
            }
            return 'An unexpected error occured'
        }
    };

    // Hook usage
    const [ errorMessage, formAction, isPending ] = useActionState<ActionState, FormData>(
        loginAction,
        null
    )

    return (
        <GuestGuard>
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Toaster />
                <form
                    action={formAction}
                    className="p-8 bg-white shadow-xl rounded-2xl w-full max-w-md border border-slate-50"
                >
                    <div className="flex items-center gap-2 mb-6 text-indigo-600">
                        <LogIn size={28} />
                        <h1 className="text-2xl font-bold text-slate-800">Smart Parking System</h1>
                    </div>
                    <p className="text-slate-500 mb-6 text-sm">Please sign in to manage your parking slots.</p>
                    {errorMessage && (
                        <div className="">
                            {errorMessage}
                        </div>
                    )}
                    <div className="space-y-4">
                        <div className="username">
                            <label htmlFor="username"  className="block text-sm font-medium text-slate-700 mb-1">Username</label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                placeholder="Enter your username"
                                required
                            />
                        </div>
                        <div className="password">
                            <label htmlFor="password"  className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                            <input 
                                id="password"
                                name="password"
                                type="password"
                                className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full bg-indigo-600 text-white p-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors disabled:bg-slate-400"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="animate-spin size={20}" />
                                    <span>Verifying...</span>
                                </>
                            ): (
                                <>
                                    Sign In
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </GuestGuard>
    );
}