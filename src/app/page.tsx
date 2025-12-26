'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  CreditCard,
  Bell,
  Mail,
  Shield,
  ArrowRight,
  Receipt,
  Check
} from 'lucide-react';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl" style={{ fontFamily: 'Courier New, monospace' }}>
          LOADING...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#c41e3a] border-b-4 border-black">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Receipt className="w-8 h-8 text-white" />
            <span className="text-xl font-bold text-white tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
              BEFOREBILL
            </span>
          </div>
          <Link href="/login" className="btn btn-secondary">
            SIGN IN
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Main receipt card */}
          <div className="bg-[#faf6e9] border-2 border-black shadow-lg max-w-2xl mx-auto">
            {/* Perforated top */}
            <div
              className="h-3 border-b-2 border-dashed border-black"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  90deg,
                  transparent 0px,
                  transparent 8px,
                  #4a7fc1 8px,
                  #4a7fc1 12px
                )`
              }}
            />

            {/* Receipt body */}
            <div className="p-8 text-center" style={{ fontFamily: 'Courier New, monospace' }}>
              <div className="text-xs tracking-widest text-gray-500 mb-2">*** SUBSCRIPTION TRACKER ***</div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Stop Paying for<br />
                <span className="text-[#c41e3a]">Forgotten Subscriptions</span>
              </h1>

              <div className="border-t border-b border-dashed border-black py-4 my-6">
                <p className="text-lg text-gray-700">
                  We scan your Gmail, find your subscriptions,<br />
                  and remind you before they charge.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/login" className="btn btn-primary text-lg px-8 py-4">
                  GET STARTED FREE
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="mt-8 pt-4 border-t border-dashed border-gray-400">
                <p className="text-xs text-gray-500">
                  NO CREDIT CARD REQUIRED
                </p>
                <p className="text-lg italic mt-2" style={{ fontFamily: 'Georgia, serif' }}>
                  Thank you for choosing BeforeBill!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-white" style={{ fontFamily: 'Georgia, serif' }}>
            How It Works
          </h2>
          <p className="text-white/80 text-center mb-12" style={{ fontFamily: 'Courier New, monospace' }}>
            THREE SIMPLE STEPS
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-[#faf6e9] border-2 border-black p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c41e3a] text-white w-10 h-10 flex items-center justify-center text-xl font-bold" style={{ fontFamily: 'Courier New, monospace' }}>
                  1
                </span>
                <h3 className="text-xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>Connect Gmail</h3>
              </div>
              <p className="text-gray-600" style={{ fontFamily: 'Courier New, monospace' }}>
                Read-only access. We only look for subscription emails.
              </p>
              <div className="mt-4 flex justify-center">
                <Mail className="w-12 h-12 text-[#2b4b8c]" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#faf6e9] border-2 border-black p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c41e3a] text-white w-10 h-10 flex items-center justify-center text-xl font-bold" style={{ fontFamily: 'Courier New, monospace' }}>
                  2
                </span>
                <h3 className="text-xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>Review & Confirm</h3>
              </div>
              <p className="text-gray-600" style={{ fontFamily: 'Courier New, monospace' }}>
                We detect your subs automatically. You confirm what to track.
              </p>
              <div className="mt-4 flex justify-center">
                <CreditCard className="w-12 h-12 text-[#2d5a27]" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-[#faf6e9] border-2 border-black p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#c41e3a] text-white w-10 h-10 flex items-center justify-center text-xl font-bold" style={{ fontFamily: 'Courier New, monospace' }}>
                  3
                </span>
                <h3 className="text-xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>Get Reminded</h3>
              </div>
              <p className="text-gray-600" style={{ fontFamily: 'Courier New, monospace' }}>
                Email reminder 3 days before renewal. Cancel what you don&apos;t need.
              </p>
              <div className="mt-4 flex justify-center">
                <Bell className="w-12 h-12 text-[#c41e3a]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#faf6e9] border-2 border-black">
            {/* Header bar */}
            <div className="bg-[#2b4b8c] p-4 flex items-center gap-3">
              <Shield className="w-6 h-6 text-white" />
              <h2 className="text-xl font-bold text-white tracking-widest" style={{ fontFamily: 'Courier New, monospace' }}>
                YOUR PRIVACY MATTERS
              </h2>
            </div>

            {/* Checklist */}
            <div className="p-6">
              <ul className="space-y-4">
                {[
                  'No bank or credit card access — ever',
                  'Read-only Gmail access, scoped to subscription emails',
                  'Disconnect anytime with one click',
                  'We never store or share your email content'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 border-2 border-[#2d5a27] bg-[#d4edda] flex items-center justify-center">
                      <Check className="w-4 h-4 text-[#2d5a27]" />
                    </div>
                    <span style={{ fontFamily: 'Courier New, monospace' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="inline-block border-4 border-white text-white px-8 py-4 transform -rotate-2 mb-8" style={{ fontFamily: 'Courier New, monospace' }}>
          <div className="text-2xl font-bold tracking-widest">READY TO START?</div>
        </div>
        <div>
          <Link href="/login" className="btn btn-primary text-lg px-8 py-4">
            GET STARTED — IT&apos;S FREE
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-[#1a1a1a] border-t-4 border-[#c41e3a]">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm" style={{ fontFamily: 'Courier New, monospace' }}>
          <div className="flex items-center gap-3">
            <Receipt className="w-5 h-5 text-[#c41e3a]" />
            <span className="text-white tracking-widest">BEFOREBILL</span>
          </div>
          <p className="text-gray-400">© {new Date().getFullYear()} ALL RIGHTS RESERVED</p>
        </div>
      </footer>
    </div>
  );
}
