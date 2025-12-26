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
      <section className="min-h-[90vh] flex items-center justify-center py-20 px-6 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute top-20 left-10 transform -rotate-12">
            <Receipt className="w-32 h-32 text-white" />
          </div>
          <div className="absolute bottom-20 right-10 transform rotate-12">
            <Bell className="w-32 h-32 text-white" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Copy */}
          <div className="text-center md:text-left text-white z-10">
            <div className="inline-block border-2 border-[#fff066] bg-[#d4a800]/20 text-[#fff066] px-4 py-2 mb-6 transform -rotate-2" style={{ fontFamily: 'Courier New, monospace' }}>
              <span className="font-bold tracking-widest">STOP THE BLEED</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Your Subscriptions<br />
              <span className="text-[#fff066] decoration-4 underline decoration-[#c41e3a]">Are Due.</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed font-light" style={{ fontFamily: 'Courier New, monospace' }}>
              BeforeBill finds every recurring charge in your Gmail and alerts you <span className="underline decoration-wavy decoration-[#c41e3a]">before</span> it hits your card.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/login" className="btn btn-secondary text-lg px-8 py-4 border-none shadow-[4px_4px_0_rgba(0,0,0,0.5)] hover:shadow-[2px_2px_0_rgba(0,0,0,0.5)] hover:translate-y-[2px] transition-all">
                START TRACKING
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <p className="mt-6 text-sm text-white/60" style={{ fontFamily: 'Courier New, monospace' }}>
              * AVERAGE USER SAVES $400/YEAR
            </p>
          </div>

          {/* Right Column: Giant Receipt */}
          <div className="relative z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500 ease-out">
            <div className="bg-[#faf6e9] border-4 border-black shadow-[16px_16px_0_rgba(0,0,0,0.3)] relative">
              {/* Perforated top */}
              <div
                className="h-4 border-b-4 border-dashed border-black"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    90deg,
                    transparent 0px,
                    transparent 10px,
                    #4a7fc1 10px,
                    #4a7fc1 16px
                  )`
                }}
              />

              <div className="p-8">
                {/* Receipt Header */}
                <div className="text-center border-b-4 border-black pb-6 mb-6">
                  <h2 className="text-4xl font-bold tracking-widest mb-2" style={{ fontFamily: 'Courier New, monospace' }}>GUEST CHECK</h2>
                  <div className="flex justify-between text-sm font-bold text-gray-500" style={{ fontFamily: 'Courier New, monospace' }}>
                    <span>DATE: {new Date().toLocaleDateString()}</span>
                    <span>NO. 0001</span>
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-4 mb-8" style={{ fontFamily: 'Courier New, monospace' }}>
                  {[
                    { name: 'NETFLIX PREMIUM', price: 22.99, date: 'IN 2 DAYS' },
                    { name: 'ADOBE CREATIVE CLOUD', price: 59.99, date: 'TOMORROW' },
                    { name: 'SPOTIFY DUO', price: 14.99, date: 'IN 5 DAYS' },
                    { name: 'UNKNOWN TRIAL', price: 0.00, date: 'ENDS SOON' },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-end border-b border-dashed border-gray-400 pb-2">
                      <div>
                        <div className="font-bold text-lg">{item.name}</div>
                        <div className="text-xs text-[#c41e3a] font-bold">{item.date}</div>
                      </div>
                      <div className="font-bold text-xl">${item.price.toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="border-t-4 border-black pt-4 flex justify-between items-center mb-8">
                  <span className="text-2xl font-bold" style={{ fontFamily: 'Courier New, monospace' }}>TOTAL / MO</span>
                  <span className="text-4xl font-bold" style={{ fontFamily: 'Courier New, monospace' }}>$97.97</span>
                </div>

                {/* Stamp */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-12 border-4 border-[#c41e3a] text-[#c41e3a] px-4 py-2 text-2xl font-bold opacity-80 pointer-events-none whitespace-nowrap" style={{ fontFamily: 'Courier New, monospace' }}>
                  CANCEL THIS?
                </div>

                <div className="text-center text-sm text-gray-500 italic" style={{ fontFamily: 'Georgia, serif' }}>
                  Don't pay for what you don't use.
                </div>
              </div>

              {/* Jagged bottom */}
              <div
                className="h-4 bg-[#faf6e9]"
                style={{
                  clipPath: 'polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%)'
                }}
              />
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
