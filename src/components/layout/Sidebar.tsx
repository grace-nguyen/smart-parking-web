import { Car, History, LayoutDashboard, LogOut, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAppDispatch } from '@/store/hooks';
import { logout } from "@/features/auth/authSlice";

const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
    { icon: Car, label: 'Parking Map', href: '/dashboard/vehicles' },
    { icon: History, label: 'History', href: 'dashboard/history' },
    { icon: Settings, label: 'Settings', href:'/dashboard/settings' }
]

export default function Sidebar() {
    const pathname = usePathname();

    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleLogout = () => {
        dispatch(logout());
        router.push('/login');
    }

    return (
        <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen p-4 flex flex-col">
            <div className="flex items-center gap-2 px-2 mb-10 text-white">
                <Car className="text-indigo-400" size={32} />
                <span className="text-xl font-bold tracking-tight">Smart Park</span>
            </div>

            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
                        isActive
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                        : 'hover:bg-slate-800 hover:text-white'   
                        } `}
                    >
                        <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
                        <span className="font-medium">{item.label}</span>
                    </Link>
                );
                })}
            </nav>

            <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 mt-auto text-red-400 hover:bg-red-500/10 rounded-lg transition-colors font-medium">
                <LogOut size={20} />
                <span>Sign Out</span>
            </button>
        </aside>
    )
}