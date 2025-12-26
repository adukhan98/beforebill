'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
    LayoutDashboard,
    Bell,
    Settings,
    Plus,
    LogOut,
    Receipt,
    AlertCircle
} from 'lucide-react';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/review', label: 'Review', icon: AlertCircle },
    { href: '/add', label: 'Add New', icon: Plus },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { userData, signOut } = useAuth();

    return (
        <aside className="fixed left-0 top-0 h-full w-64 bg-[#faf6e9] border-r-4 border-black flex flex-col">
            {/* Header - like receipt header */}
            <div className="bg-[#c41e3a] p-4 border-b-2 border-black">
                <Link href="/dashboard" className="flex items-center gap-3">
                    <Receipt className="w-8 h-8 text-white" />
                    <span className="text-xl font-bold text-white tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
                        BEFOREBILL
                    </span>
                </Link>
            </div>

            {/* Navigation - like line items */}
            <nav className="flex-1 p-4">
                <div className="text-xs text-gray-500 mb-3 tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
                    MENU
                </div>
                <ul className="space-y-1">
                    {navItems.map((item, index) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 px-3 py-3 border-2 transition-all ${isActive
                                            ? 'bg-[#c41e3a] text-white border-[#c41e3a]'
                                            : 'border-transparent hover:border-black hover:bg-[#fff066]'
                                        }`}
                                    style={{ fontFamily: 'Courier New, monospace' }}
                                >
                                    <span className={`w-6 h-6 flex items-center justify-center text-sm font-bold ${isActive ? 'bg-white text-[#c41e3a]' : 'bg-[#2b4b8c] text-white'
                                        }`}>
                                        {index + 1}
                                    </span>
                                    <Icon className="w-5 h-5" />
                                    <span className="font-medium uppercase tracking-wide text-sm">{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* User section - like receipt footer */}
            <div className="p-4 border-t-2 border-dashed border-black">
                <div className="text-xs text-gray-500 mb-2 tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
                    CUSTOMER
                </div>
                <div className="flex items-center gap-3 mb-4 p-2 bg-white border-2 border-black">
                    <div className="w-8 h-8 bg-[#2b4b8c] flex items-center justify-center text-white font-bold" style={{ fontFamily: 'Courier New, monospace' }}>
                        {userData?.email?.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" style={{ fontFamily: 'Courier New, monospace' }}>
                            {userData?.email || 'Loading...'}
                        </p>
                    </div>
                </div>
                <button
                    onClick={signOut}
                    className="flex items-center gap-2 w-full px-3 py-2 border-2 border-transparent hover:border-black hover:bg-red-50 transition-all"
                    style={{ fontFamily: 'Courier New, monospace' }}
                >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm uppercase tracking-wide">Sign Out</span>
                </button>
            </div>

            {/* Thank you footer */}
            <div className="p-4 text-center border-t border-dashed border-gray-400">
                <p className="text-sm italic" style={{ fontFamily: 'Georgia, serif' }}>
                    Thank you!
                </p>
            </div>
        </aside>
    );
}
