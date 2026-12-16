'use client';

import { useActionState } from "react";
import { Loader2, LogIn } from "lucide-react";
import { toast } from 'react-hot-toast';
import axios from 'axios';

import { useAppDispatch } from "@/store/hooks";
import { setCredentials } from "@/features/auth/authSlice";
import { authService } from "@/features/auth/authService";
import { authStorage } from "@/features/auth/authStorage";
import GuestGuard from '@/features/auth/components/GuestGuard';

type ActionState = string | null;

export default function LoginPage() {
    const dispatch = useAppDispatch();

    const loginAction = async (prevState: ActionState, formData: FormData): Promise<ActionState> => {
        const username = String(formData.get('username') ?? '').trim();
        const password = String(formData.get('password') ?? '').trim();

        if (!username || !password) {
            return 'Please enter username and password';
        }

        try {
            const session = await authService.login({ 
                username, 
                password 
            });

            authStorage.saveSession(session);
            
            dispatch(setCredentials(session));

            toast.success('Login successful! Welcome back.', {
                position: 'bottom-center'
            });

            return null;
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                if (!error.response) {
                    return 'Unable to connect to the server. Please try again.';
                }

                const status = error.response.status;

                if (status === 400 || status === 401) {
                    return 'Invalid username or password';
                }

                return 'Unable to sign in. Please try again.';
            }

            return 'An unexpected error occurred. Please try again.';
        }
    };

    // Hook usage
    const [ errorMessage, formAction, isPending ] = useActionState<ActionState, FormData>(
        loginAction,
        null
    );

    return (
        <GuestGuard>
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <form
                    action={formAction}
                    aria-busy={isPending}
                    className="p-8 bg-white shadow-xl rounded-2xl w-full max-w-md border border-slate-50"
                >
                    <div className="flex items-center gap-2 mb-6 text-indigo-600">
                        <LogIn size={28} />
                        <h1 className="text-2xl font-bold text-slate-800">Smart Parking System</h1>
                    </div>
                    <p className="text-slate-500 mb-6 text-sm">Please sign in to manage your parking slots.</p>

                    {errorMessage && (
                        <div 
                            role="alert"
                            className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {errorMessage}
                        </div>
                    )}

                    <fieldset
                        disabled={isPending}
                        className="space-y-4"
                    >
                        <div>
                            <label 
                                htmlFor="username"  
                                className="block text-sm font-medium text-slate-700 mb-1"
                            >
                                Username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                placeholder="Enter your username"
                                required
                            />
                        </div>
                        <div>
                            <label 
                                htmlFor="password"  
                                className="block text-sm font-medium text-slate-700 mb-1"
                            >
                                Password
                            </label>
                            <input 
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white p-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors disabled:bg-slate-400"
                        >
                            {isPending ? (
                                <>
                                    <Loader2 
                                        size={20} 
                                        className="animate-spin" 
                                        aria-hidden="true"
                                    />
                                    <span>Signing in...</span>
                                </>
                            ): (
                                <>
                                    Sign In
                                </>
                            )}
                        </button>
                    </fieldset>
                </form>
            </div>
        </GuestGuard>
    );
}