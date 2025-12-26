'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { CreditCard, Loader2, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function VerifyPage() {
    const { completeSignIn } = useAuth();
    const router = useRouter();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [error, setError] = useState('');

    useEffect(() => {
        const verifySignIn = async () => {
            const email = window.localStorage.getItem('emailForSignIn');

            if (!email) {
                setError('Email not found. Please try signing in again.');
                setStatus('error');
                return;
            }

            try {
                await completeSignIn(email);
                setStatus('success');
                setTimeout(() => router.push('/dashboard'), 1500);
            } catch (err) {
                console.error(err);
                setError('Failed to verify sign in. The link may have expired.');
                setStatus('error');
            }
        };

        verifySignIn();
    }, [completeSignIn, router]);

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                {/* Logo */}
                <Link href="/" className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-accent-primary flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold">BeforeBill</span>
                </Link>

                {/* Card */}
                <div className="glass-card p-8 text-center">
                    {status === 'loading' && (
                        <>
                            <Loader2 className="w-12 h-12 text-accent-primary animate-spin mx-auto mb-6" />
                            <h1 className="text-2xl font-bold mb-2">Verifying...</h1>
                            <p className="text-foreground-muted">Please wait while we sign you in.</p>
                        </>
                    )}

                    {status === 'success' && (
                        <>
                            <div className="w-16 h-16 rounded-full bg-accent-success/20 flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-accent-success" />
                            </div>
                            <h1 className="text-2xl font-bold mb-2">You&apos;re in!</h1>
                            <p className="text-foreground-muted">Redirecting to your dashboard...</p>
                        </>
                    )}

                    {status === 'error' && (
                        <>
                            <div className="w-16 h-16 rounded-full bg-accent-danger/20 flex items-center justify-center mx-auto mb-6">
                                <XCircle className="w-8 h-8 text-accent-danger" />
                            </div>
                            <h1 className="text-2xl font-bold mb-2">Verification Failed</h1>
                            <p className="text-foreground-muted mb-6">{error}</p>
                            <Link href="/login" className="btn btn-primary">
                                Try Again
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
