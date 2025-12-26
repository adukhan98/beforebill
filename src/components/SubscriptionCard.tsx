'use client';

import { Subscription } from '@/types';
import { format, differenceInDays } from 'date-fns';
import { Calendar, ExternalLink, AlertCircle, Check } from 'lucide-react';
import Link from 'next/link';

interface SubscriptionCardProps {
    subscription: Subscription;
}

export default function SubscriptionCard({ subscription }: SubscriptionCardProps) {
    const daysUntilRenewal = differenceInDays(new Date(subscription.renewalDate), new Date());
    const isUrgent = daysUntilRenewal <= 3 && daysUntilRenewal >= 0;
    const isPast = daysUntilRenewal < 0;

    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency || 'USD',
        }).format(amount);
    };

    const getBillingLabel = (cycle: string) => {
        const labels: Record<string, string> = {
            monthly: '/MO',
            yearly: '/YR',
            weekly: '/WK',
            quarterly: '/QTR',
            trial: 'TRIAL',
            'one-time': 'ONCE',
        };
        return labels[cycle] || '';
    };

    return (
        <Link
            href={`/subscription/${subscription.id}`}
            className="block bg-[#faf6e9] border-2 border-black hover:shadow-[4px_4px_0_#1a1a1a] transition-all"
        >
            {/* Line item header */}
            <div className="flex items-center justify-between p-4 border-b border-dashed border-black">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#2b4b8c] flex items-center justify-center text-white font-bold text-lg" style={{ fontFamily: 'Courier New, monospace' }}>
                        {subscription.serviceName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg" style={{ fontFamily: 'Courier New, monospace' }}>
                            {subscription.serviceName.toUpperCase()}
                        </h3>
                        <p className="text-sm text-gray-600" style={{ fontFamily: 'Courier New, monospace' }}>
                            {formatCurrency(subscription.amount, subscription.currency)}
                            <span className="text-gray-400 ml-1">{getBillingLabel(subscription.billingCycle)}</span>
                        </p>
                    </div>
                </div>

                {/* Status badge */}
                {subscription.status === 'canceled' ? (
                    <div className="border-2 border-[#2d5a27] bg-[#d4edda] px-3 py-1 flex items-center gap-1" style={{ fontFamily: 'Courier New, monospace' }}>
                        <Check className="w-4 h-4 text-[#2d5a27]" />
                        <span className="text-sm font-bold text-[#2d5a27]">CANCELED</span>
                    </div>
                ) : isUrgent ? (
                    <div className="border-2 border-[#c41e3a] bg-red-50 px-3 py-1 flex items-center gap-1 transform -rotate-2" style={{ fontFamily: 'Courier New, monospace' }}>
                        <AlertCircle className="w-4 h-4 text-[#c41e3a]" />
                        <span className="text-sm font-bold text-[#c41e3a]">
                            {daysUntilRenewal === 0 ? 'TODAY!' : `${daysUntilRenewal}D LEFT`}
                        </span>
                    </div>
                ) : isPast ? (
                    <div className="border-2 border-[#d4a800] bg-[#fff066] px-3 py-1" style={{ fontFamily: 'Courier New, monospace' }}>
                        <span className="text-sm font-bold">RENEWED</span>
                    </div>
                ) : (
                    <div className="bg-[#2b4b8c] text-white px-3 py-1" style={{ fontFamily: 'Courier New, monospace' }}>
                        <span className="text-sm font-bold">{daysUntilRenewal} DAYS</span>
                    </div>
                )}
            </div>

            {/* Details row */}
            <div className="flex items-center justify-between p-3 text-sm" style={{ fontFamily: 'Courier New, monospace' }}>
                <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>RENEWS: {format(new Date(subscription.renewalDate), 'MMM d, yyyy').toUpperCase()}</span>
                </div>

                {subscription.cancelUrl && (
                    <span className="text-[#2b4b8c] flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        CANCEL →
                    </span>
                )}
            </div>
        </Link>
    );
}
