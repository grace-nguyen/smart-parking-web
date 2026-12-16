'use client';

import { selectCurrentUser } from "@/features/auth/authSelectors";
import { useAppSelector } from "@/store/hooks";
import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
    const user = useAppSelector(selectCurrentUser);
    const userName = user?.username;

    return (
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
            <div className="relative w-96">
                <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                    <Search size={18} />
                </span>
                <input 
                    type="text"
                    placeholder="Search by license plate..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
            </div>
            <div className="flex items-center gap-5">
                <button className="text-slate-500 hover:text-indigo-600 relative">
                    <Bell size={22} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
                <div className="flex items-center gap-3 cursor-pointer group">
                    <div className="text-right">
                        <p className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{userName || 'User'}</p>
                        <p className="text-xs text-slate-500">System Administrator</p>
                    </div>
                    <UserCircle size={36} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
            </div>
        </header>
    )
}