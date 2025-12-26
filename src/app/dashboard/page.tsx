'use client';

import { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { Subscription } from '@/types';
import AppLayout from '@/components/AppLayout';
import SubscriptionCard from '@/components/SubscriptionCard';
import { Plus, Receipt, AlertCircle, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { user } = useAuth();
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        const q = query(
            collection(db, 'subscriptions'),
            where('userId', '==', user.uid),
            where('status', '==', 'active'),
            orderBy('renewalDate', 'asc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const subs = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            })) as Subscription[];
            setSubscriptions(subs);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const totalMonthly = subscriptions.reduce((acc, sub) => {
        if (sub.billingCycle === 'monthly') return acc + sub.amount;
        if (sub.billingCycle === 'yearly') return acc + sub.amount / 12;
        if (sub.billingCycle === 'weekly') return acc + sub.amount * 4;
        if (sub.billingCycle === 'quarterly') return acc + sub.amount / 3;
        return acc;
    }, 0);

    const upcomingCount = subscriptions.filter((sub) => {
        const days = Math.ceil((new Date(sub.renewalDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        return days <= 7 && days >= 0;
    }).length;

    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <AppLayout>
            <div className="max-w-4xl mx-auto">
                {/* Receipt-style header */}
                <div className="bg-[#faf6e9] border-2 border-black mb-8">
                    <div className="bg-[#c41e3a] p-4 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-white tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
                                DASHBOARD
                            </h1>
                            <p className="text-white/80 text-sm mt-1" style={{ fontFamily: 'Courier New, monospace' }}>
                                {currentDate.toUpperCase()}
                            </p>
                        </div>
                        <Link href="/add" className="btn btn-secondary">
                            <Plus className="w-5 h-5" />
                            ADD NEW
                        </Link>
                    </div>

                    {/* Stats as line items */}
                    <div className="p-4" style={{ fontFamily: 'Courier New, monospace' }}>
                        <div className="flex justify-between items-center py-3 border-b border-dashed border-black">
                            <div className="flex items-center gap-3">
                                <Receipt className="w-5 h-5 text-[#2b4b8c]" />
                                <span>ACTIVE SUBSCRIPTIONS</span>
                            </div>
                            <span className="font-bold text-xl">{subscriptions.length}</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-b border-dashed border-black">
                            <div className="flex items-center gap-3">
                                <AlertCircle className="w-5 h-5 text-[#c41e3a]" />
                                <span>DUE THIS WEEK</span>
                            </div>
                            <span className="font-bold text-xl text-[#c41e3a]">{upcomingCount}</span>
                        </div>
                        <div className="flex justify-between items-center py-3 border-t-2 border-black mt-2">
                            <div className="flex items-center gap-3">
                                <DollarSign className="w-5 h-5 text-[#2d5a27]" />
                                <span className="font-bold">MONTHLY TOTAL</span>
                            </div>
                            <span className="font-bold text-2xl">${totalMonthly.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Subscriptions List */}
                {loading ? (
                    <div className="text-center py-12">
                        <div className="text-white text-xl tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
                            LOADING...
                        </div>
                    </div>
                ) : subscriptions.length === 0 ? (
                    <div className="bg-[#faf6e9] border-2 border-black p-12 text-center">
                        <div className="inline-block border-4 border-[#2b4b8c] text-[#2b4b8c] px-6 py-3 transform -rotate-3 mb-6" style={{ fontFamily: 'Courier New, monospace' }}>
                            <div className="text-xl font-bold tracking-widest">NO ITEMS</div>
                        </div>
                        <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                            No subscriptions yet
                        </h2>
                        <p className="text-gray-600 mb-6" style={{ fontFamily: 'Courier New, monospace' }}>
                            ADD YOUR FIRST SUBSCRIPTION OR CONNECT GMAIL
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/add" className="btn btn-primary">
                                <Plus className="w-5 h-5" />
                                ADD MANUALLY
                            </Link>
                            <Link href="/settings" className="btn btn-secondary">
                                CONNECT GMAIL
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="text-white text-sm tracking-widest mb-4" style={{ fontFamily: 'Courier New, monospace' }}>
                            UPCOMING RENEWALS ({subscriptions.length} ITEMS)
                        </div>
                        {subscriptions.map((sub) => (
                            <SubscriptionCard key={sub.id} subscription={sub} />
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
