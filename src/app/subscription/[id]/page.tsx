'use client';

import { useEffect, useState, use } from 'react';
import { doc, getDoc, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Subscription } from '@/types';
import AppLayout from '@/components/AppLayout';
import {
    ArrowLeft,
    Calendar,
    CreditCard,
    ExternalLink,
    Bell,
    Edit,
    Check,
    Loader2,
    Trash2
} from 'lucide-react';
import Link from 'next/link';
import { format, differenceInDays } from 'date-fns';

export default function SubscriptionDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [subscription, setSubscription] = useState<Subscription | null>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchSubscription = async () => {
            try {
                const docRef = doc(db, 'subscriptions', id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setSubscription({ id: docSnap.id, ...docSnap.data() } as Subscription);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchSubscription();
    }, [id]);

    const handleMarkCanceled = async () => {
        if (!subscription) return;

        setUpdating(true);
        try {
            await updateDoc(doc(db, 'subscriptions', subscription.id), {
                status: subscription.status === 'canceled' ? 'active' : 'canceled',
                updatedAt: Timestamp.now(),
            });
            setSubscription({
                ...subscription,
                status: subscription.status === 'canceled' ? 'active' : 'canceled',
            });
        } catch (err) {
            console.error(err);
        } finally {
            setUpdating(false);
        }
    };

    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency || 'USD',
        }).format(amount);
    };

    const getBillingLabel = (cycle: string) => {
        const labels: Record<string, string> = {
            monthly: 'Monthly',
            yearly: 'Yearly',
            weekly: 'Weekly',
            quarterly: 'Quarterly',
            trial: 'Trial',
            'one-time': 'One-time',
        };
        return labels[cycle] || cycle;
    };

    if (loading) {
        return (
            <AppLayout>
                <div className="text-center py-12">
                    <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto" />
                </div>
            </AppLayout>
        );
    }

    if (!subscription) {
        return (
            <AppLayout>
                <div className="max-w-2xl mx-auto text-center py-12">
                    <h2 className="text-xl font-semibold mb-4">Subscription not found</h2>
                    <Link href="/dashboard" className="btn btn-primary">
                        Back to Dashboard
                    </Link>
                </div>
            </AppLayout>
        );
    }

    const daysUntilRenewal = differenceInDays(new Date(subscription.renewalDate), new Date());

    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link href="/dashboard" className="flex items-center gap-2 text-foreground-muted hover:text-foreground mb-4 transition-smooth">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </Link>

                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-xl bg-accent-primary/20 flex items-center justify-center text-accent-primary text-2xl font-bold">
                                {subscription.serviceName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold">{subscription.serviceName}</h1>
                                <p className="text-foreground-muted">
                                    {formatCurrency(subscription.amount, subscription.currency)} / {getBillingLabel(subscription.billingCycle)}
                                </p>
                            </div>
                        </div>

                        <span className={`badge ${subscription.status === 'canceled' ? 'badge-success' : 'badge-warning'}`}>
                            {subscription.status === 'canceled' ? 'Canceled' : 'Active'}
                        </span>
                    </div>
                </div>

                {/* Details Card */}
                <div className="glass-card p-6 mb-6">
                    <h2 className="font-semibold mb-4 flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-foreground-muted" />
                        Subscription Details
                    </h2>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <p className="text-sm text-foreground-muted mb-1">Amount</p>
                            <p className="text-lg font-semibold">
                                {formatCurrency(subscription.amount, subscription.currency)}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-foreground-muted mb-1">Billing Cycle</p>
                            <p className="text-lg font-semibold">{getBillingLabel(subscription.billingCycle)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-foreground-muted mb-1">Next Renewal</p>
                            <p className="text-lg font-semibold">
                                {format(new Date(subscription.renewalDate), 'MMM d, yyyy')}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-foreground-muted mb-1">Days Until Renewal</p>
                            <p className={`text-lg font-semibold ${daysUntilRenewal <= 3 ? 'text-accent-danger' : ''}`}>
                                {daysUntilRenewal < 0 ? 'Past due' : daysUntilRenewal === 0 ? 'Today' : `${daysUntilRenewal} days`}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Reminder Card */}
                <div className="glass-card p-6 mb-6">
                    <h2 className="font-semibold mb-4 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-foreground-muted" />
                        Reminder Settings
                    </h2>
                    <p className="text-foreground-muted">
                        You will be reminded <span className="text-foreground font-medium">{subscription.reminderDays} days</span> before renewal
                    </p>
                </div>

                {/* Cancel Link */}
                {subscription.cancelUrl && (
                    <div className="glass-card p-6 mb-6">
                        <h2 className="font-semibold mb-4">Cancel Subscription</h2>
                        <a
                            href={subscription.cancelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary w-full"
                        >
                            <ExternalLink className="w-4 h-4" />
                            Go to Cancel Page
                        </a>
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-4">
                    <button
                        onClick={handleMarkCanceled}
                        disabled={updating}
                        className={`btn flex-1 ${subscription.status === 'canceled' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        {updating ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : subscription.status === 'canceled' ? (
                            <>
                                <Check className="w-4 h-4" />
                                Mark as Active
                            </>
                        ) : (
                            <>
                                <Check className="w-4 h-4" />
                                Mark as Canceled
                            </>
                        )}
                    </button>
                    <Link href={`/subscription/${id}/edit`} className="btn btn-secondary">
                        <Edit className="w-4 h-4" />
                        Edit
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
