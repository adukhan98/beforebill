'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Mail, ArrowRight, Loader2, Check } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
    const { sendMagicLink } = useAuth();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await sendMagicLink(email);
            setSent(true);
        } catch (err) {
            setError('Failed to send magic link. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const checkNumber = Math.floor(Math.random() * 900000 + 100000);

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            {/* Guest Check Card */}
            <div className="w-full max-w-md">
                {/* Check Header */}
                <div className="bg-[#c41e3a] border-2 border-b-0 border-black p-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-white font-bold text-2xl tracking-widest uppercase" style={{ fontFamily: 'Courier New, monospace' }}>
                            GUEST CHECK
                        </h1>
                        <p className="text-white/80 text-xs tracking-wider mt-1" style={{ fontFamily: 'Courier New, monospace' }}>
                            BEFOREBILL SUBSCRIPTION TRACKER
                        </p>
                    </div>
                    <div className="text-right">
                        <div className="bg-white text-black px-3 py-1" style={{ fontFamily: 'Courier New, monospace' }}>
                            <span className="text-xs">No.</span>
                            <span className="font-bold ml-1">{checkNumber}</span>
                        </div>
                    </div>
                </div>

                {/* Check Body */}
                <div
                    className="bg-[#faf6e9] border-2 border-black p-6 relative"
                    style={{
                        backgroundImage: `
              repeating-linear-gradient(
                transparent,
                transparent 27px,
                #c5d4e8 27px,
                #c5d4e8 28px
              )
            `
                    }}
                >
                    {/* Red margin line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#c41e3a]" />

                    {/* Date row */}
                    <div className="flex justify-between text-sm mb-6 pl-6" style={{ fontFamily: 'Courier New, monospace' }}>
                        <div className="flex gap-4">
                            <span className="text-gray-500">Date:</span>
                            <span className="border-b border-dashed border-black px-2">{currentDate}</span>
                        </div>
                        <div className="flex gap-4">
                            <span className="text-gray-500">Table:</span>
                            <span className="border-b border-dashed border-black px-2">WEB</span>
                        </div>
                    </div>

                    {!sent ? (
                        <>
                            {/* Welcome text */}
                            <div className="pl-6 mb-8">
                                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                                    Welcome Back
                                </h2>
                                <p className="text-gray-600 text-sm" style={{ fontFamily: 'Courier New, monospace' }}>
                                    Enter your email for a magic link
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="pl-6 space-y-6">
                                {/* Order item style */}
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="bg-[#c41e3a] text-white w-6 h-6 flex items-center justify-center text-sm font-bold" style={{ fontFamily: 'Courier New, monospace' }}>
                                            1
                                        </span>
                                        <label htmlFor="email" className="font-bold uppercase tracking-wide text-sm" style={{ fontFamily: 'Courier New, monospace' }}>
                                            Email Address
                                        </label>
                                    </div>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                        <input
                                            type="email"
                                            id="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            className="input pl-11"
                                            required
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <div className="border-2 border-[#c41e3a] bg-red-50 p-3 text-[#c41e3a] text-sm" style={{ fontFamily: 'Courier New, monospace' }}>
                                        ✗ {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading || !email}
                                    className="btn btn-primary w-full"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            PROCESSING...
                                        </>
                                    ) : (
                                        <>
                                            SEND MAGIC LINK
                                            <ArrowRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>

                                {/* Divider */}
                                <div className="flex items-center gap-4 text-xs text-gray-500" style={{ fontFamily: 'Courier New, monospace' }}>
                                    <span className="flex-1 border-b border-dashed border-gray-400" />
                                    NO PASSWORD REQUIRED
                                    <span className="flex-1 border-b border-dashed border-gray-400" />
                                </div>
                            </form>
                        </>
                    ) : (
                        <div className="pl-6 text-center py-4">
                            {/* Approved stamp */}
                            <div className="inline-block border-4 border-[#2d5a27] text-[#2d5a27] px-6 py-3 transform -rotate-6 mb-6" style={{ fontFamily: 'Courier New, monospace' }}>
                                <div className="text-2xl font-bold tracking-widest">✓ SENT</div>
                            </div>

                            <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                                Check Your Inbox
                            </h2>
                            <p className="text-gray-600 mb-4" style={{ fontFamily: 'Courier New, monospace' }}>
                                Magic link sent to:
                            </p>
                            <p className="font-bold text-lg mb-6 border-b-2 border-black inline-block px-4" style={{ fontFamily: 'Courier New, monospace' }}>
                                {email}
                            </p>

                            <div className="border-t border-dashed border-gray-400 pt-4 mt-6">
                                <p className="text-xs text-gray-500" style={{ fontFamily: 'Courier New, monospace' }}>
                                    EXPIRES IN 15 MINUTES
                                </p>
                            </div>

                            <button
                                onClick={() => setSent(false)}
                                className="btn btn-secondary mt-6"
                            >
                                USE DIFFERENT EMAIL
                            </button>
                        </div>
                    )}

                    {/* Thank you footer */}
                    <div className="mt-8 pt-4 border-t-2 border-black text-center">
                        <p className="text-lg italic" style={{ fontFamily: 'Georgia, serif' }}>
                            Thank you!
                        </p>
                        <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Courier New, monospace' }}>
                            BEFOREBILL.COM
                        </p>
                    </div>
                </div>

                {/* Perforated bottom edge */}
                <div
                    className="h-4 bg-[#faf6e9] border-l-2 border-r-2 border-black"
                    style={{
                        backgroundImage: `repeating-linear-gradient(
              90deg,
              #faf6e9 0px,
              #faf6e9 8px,
              transparent 8px,
              transparent 12px
            )`,
                        borderTop: '2px dashed #1a1a1a'
                    }}
                />

                {/* Terms */}
                <p className="text-center text-white/80 text-xs mt-6" style={{ fontFamily: 'Courier New, monospace' }}>
                    By signing in, you agree to our Terms of Service
                </p>
            </div>
        </div>
    );
}
