'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { BillingCycle, SubscriptionFormData } from '@/types';
import AppLayout from '@/components/AppLayout';
import { ArrowLeft, Loader2, Plus } from 'lucide-react';
import Link from 'next/link';

const billingCycles: { value: BillingCycle; label: string }[] = [
    { value: 'monthly', label: 'MONTHLY' },
    { value: 'yearly', label: 'YEARLY' },
    { value: 'weekly', label: 'WEEKLY' },
    { value: 'quarterly', label: 'QUARTERLY' },
    { value: 'trial', label: 'FREE TRIAL' },
    { value: 'one-time', label: 'ONE-TIME' },
];

const currencies = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'INR'];

export default function AddSubscriptionPage() {
    const { user, userData } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState<SubscriptionFormData>({
        serviceName: '',
        amount: '',
        currency: 'USD',
        billingCycle: 'monthly',
        renewalDate: '',
        cancelUrl: '',
        reminderDays: userData?.defaultReminderDays || 3,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setError('');
        setLoading(true);

        try {
            await addDoc(collection(db, 'subscriptions'), {
                userId: user.uid,
                serviceName: formData.serviceName,
                amount: parseFloat(formData.amount),
                currency: formData.currency,
                billingCycle: formData.billingCycle,
                renewalDate: Timestamp.fromDate(new Date(formData.renewalDate)),
                cancelUrl: formData.cancelUrl || null,
                reminderDays: formData.reminderDays,
                status: 'active',
                source: 'manual',
                confirmed: true,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now(),
            });

            router.push('/dashboard');
        } catch (err) {
            console.error(err);
            setError('Failed to add subscription. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppLayout>
            <div className="max-w-xl mx-auto">
                {/* Back link */}
                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-white hover:text-[#fff066] mb-6 transition-all"
                    style={{ fontFamily: 'Courier New, monospace' }}
                >
                    <ArrowLeft className="w-4 h-4" />
                    ← BACK TO DASHBOARD
                </Link>

                {/* Form as a receipt */}
                <div className="bg-[#faf6e9] border-2 border-black">
                    {/* Header */}
                    <div className="bg-[#c41e3a] p-4">
                        <h1 className="text-2xl font-bold text-white tracking-widest text-center" style={{ fontFamily: 'Courier New, monospace' }}>
                            NEW ORDER
                        </h1>
                        <p className="text-white/80 text-sm text-center mt-1" style={{ fontFamily: 'Courier New, monospace' }}>
                            ADD SUBSCRIPTION MANUALLY
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6" style={{ fontFamily: 'Courier New, monospace' }}>
                        {/* Service Name */}
                        <div className="mb-5">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-[#c41e3a] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                    1
                                </span>
                                <label htmlFor="serviceName" className="font-bold uppercase tracking-wide text-sm">
                                    Service Name *
                                </label>
                            </div>
                            <input
                                type="text"
                                id="serviceName"
                                name="serviceName"
                                value={formData.serviceName}
                                onChange={handleChange}
                                placeholder="e.g. Netflix, Spotify"
                                className="input"
                                required
                            />
                        </div>

                        {/* Amount & Currency */}
                        <div className="grid grid-cols-2 gap-4 mb-5">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="bg-[#c41e3a] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                        2
                                    </span>
                                    <label htmlFor="amount" className="font-bold uppercase tracking-wide text-sm">
                                        Amount *
                                    </label>
                                </div>
                                <input
                                    type="number"
                                    id="amount"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    placeholder="9.99"
                                    step="0.01"
                                    min="0"
                                    className="input"
                                    required
                                />
                            </div>
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="bg-[#2b4b8c] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                        $
                                    </span>
                                    <label htmlFor="currency" className="font-bold uppercase tracking-wide text-sm">
                                        Currency
                                    </label>
                                </div>
                                <select
                                    id="currency"
                                    name="currency"
                                    value={formData.currency}
                                    onChange={handleChange}
                                    className="input"
                                >
                                    {currencies.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Billing Cycle */}
                        <div className="mb-5">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-[#c41e3a] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                    3
                                </span>
                                <label htmlFor="billingCycle" className="font-bold uppercase tracking-wide text-sm">
                                    Billing Cycle *
                                </label>
                            </div>
                            <select
                                id="billingCycle"
                                name="billingCycle"
                                value={formData.billingCycle}
                                onChange={handleChange}
                                className="input"
                            >
                                {billingCycles.map((cycle) => (
                                    <option key={cycle.value} value={cycle.value}>{cycle.label}</option>
                                ))}
                            </select>
                        </div>

                        {/* Renewal Date */}
                        <div className="mb-5">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-[#c41e3a] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                    4
                                </span>
                                <label htmlFor="renewalDate" className="font-bold uppercase tracking-wide text-sm">
                                    Next Renewal Date *
                                </label>
                            </div>
                            <input
                                type="date"
                                id="renewalDate"
                                name="renewalDate"
                                value={formData.renewalDate}
                                onChange={handleChange}
                                className="input"
                                required
                            />
                        </div>

                        {/* Cancel URL */}
                        <div className="mb-5">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-[#2b4b8c] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                    ?
                                </span>
                                <label htmlFor="cancelUrl" className="font-bold uppercase tracking-wide text-sm">
                                    Cancel URL <span className="text-gray-500">(optional)</span>
                                </label>
                            </div>
                            <input
                                type="url"
                                id="cancelUrl"
                                name="cancelUrl"
                                value={formData.cancelUrl}
                                onChange={handleChange}
                                placeholder="https://..."
                                className="input"
                            />
                        </div>

                        {/* Reminder Days */}
                        <div className="mb-6">
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-[#c41e3a] text-white w-6 h-6 flex items-center justify-center text-sm font-bold">
                                    5
                                </span>
                                <label htmlFor="reminderDays" className="font-bold uppercase tracking-wide text-sm">
                                    Remind Me
                                </label>
                            </div>
                            <select
                                id="reminderDays"
                                name="reminderDays"
                                value={formData.reminderDays}
                                onChange={handleChange}
                                className="input"
                            >
                                <option value={1}>1 DAY BEFORE</option>
                                <option value={3}>3 DAYS BEFORE</option>
                                <option value={5}>5 DAYS BEFORE</option>
                                <option value={7}>1 WEEK BEFORE</option>
                                <option value={14}>2 WEEKS BEFORE</option>
                            </select>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="border-2 border-[#c41e3a] bg-red-50 p-3 text-[#c41e3a] text-sm mb-4">
                                ✗ {error}
                            </div>
                        )}

                        {/* Divider */}
                        <div className="border-t-2 border-black my-4" />

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary w-full text-lg"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    PROCESSING...
                                </>
                            ) : (
                                <>
                                    <Plus className="w-5 h-5" />
                                    ADD SUBSCRIPTION
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="p-4 text-center border-t-2 border-dashed border-black">
                        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif' }}>
                            Thank you!
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
