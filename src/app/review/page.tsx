'use client';

import { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot, doc, updateDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { Subscription } from '@/types';
import AppLayout from '@/components/AppLayout';
import { Check, X, Edit, AlertCircle, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

export default function ReviewPage() {
    const { user } = useAuth();
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState<string | null>(null);

    useEffect(() => {
        if (!user) return;

        const q = query(
            collection(db, 'subscriptions'),
            where('userId', '==', user.uid),
            where('confirmed', '==', false),
            orderBy('createdAt', 'desc')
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

    const handleConfirm = async (id: string) => {
        setProcessingId(id);
        try {
            await updateDoc(doc(db, 'subscriptions', id), {
                confirmed: true,
                updatedAt: Timestamp.now(),
            });
        } catch (err) {
            console.error(err);
        } finally {
            setProcessingId(null);
        }
    };

    const handleDismiss = async (id: string) => {
        setProcessingId(id);
        try {
            await deleteDoc(doc(db, 'subscriptions', id));
        } catch (err) {
            console.error(err);
        } finally {
            setProcessingId(null);
        }
    };

    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency || 'USD',
        }).format(amount);
    };

    return (
        <AppLayout>
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-1">Review Queue</h1>
                    <p className="text-foreground-muted">
                        Confirm or dismiss detected subscriptions
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto" />
                    </div>
                ) : subscriptions.length === 0 ? (
                    <div className="glass-card p-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-accent-success/20 flex items-center justify-center mx-auto mb-6">
                            <Check className="w-8 h-8 text-accent-success" />
                        </div>
                        <h2 className="text-xl font-semibold mb-2">All caught up!</h2>
                        <p className="text-foreground-muted mb-6">
                            No subscriptions need review right now.
                        </p>
                        <Link href="/dashboard" className="btn btn-secondary">
                            Back to Dashboard
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <p className="text-sm text-foreground-muted">
                            {subscriptions.length} subscription{subscriptions.length !== 1 ? 's' : ''} need{subscriptions.length === 1 ? 's' : ''} review
                        </p>

                        {subscriptions.map((sub) => (
                            <div key={sub.id} className="glass-card p-5">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-lg bg-accent-warning/20 flex items-center justify-center">
                                            <AlertCircle className="w-6 h-6 text-accent-warning" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-lg">{sub.serviceName}</h3>
                                            <p className="text-foreground-muted">
                                                {formatCurrency(sub.amount, sub.currency)} / {sub.billingCycle}
                                            </p>
                                        </div>
                                    </div>

                                    {sub.confidenceScore && (
                                        <span className="text-xs text-foreground-muted">
                                            {Math.round(sub.confidenceScore * 100)}% confidence
                                        </span>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                                    <div>
                                        <span className="text-foreground-muted">Next renewal</span>
                                        <p className="font-medium">
                                            {format(new Date(sub.renewalDate), 'MMM d, yyyy')}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-foreground-muted">Source</span>
                                        <p className="font-medium capitalize">{sub.source}</p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleConfirm(sub.id)}
                                        disabled={processingId === sub.id}
                                        className="btn btn-primary flex-1"
                                    >
                                        {processingId === sub.id ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : (
                                            <>
                                                <Check className="w-4 h-4" />
                                                Confirm
                                            </>
                                        )}
                                    </button>
                                    <Link
                                        href={`/subscription/${sub.id}/edit`}
                                        className="btn btn-secondary"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </Link>
                                    <button
                                        onClick={() => handleDismiss(sub.id)}
                                        disabled={processingId === sub.id}
                                        className="btn btn-secondary hover:bg-accent-danger/20 hover:border-accent-danger/50"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
