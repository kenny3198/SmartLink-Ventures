'use client';

import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-blue px-6 py-10 sm:px-12 sm:py-14 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
                VIP Tech Deals
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold">
                Get ₦5,000 Off Your First Order above 300k
              </h2>
              <p className="text-blue-100 text-sm sm:text-base max-w-xl">
                Subscribe for exclusive price drops on MacBooks, iPhones, Anker
                chargers, and weekly flash sales delivered straight to your
                inbox.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-2xl bg-white/15 border border-white/25 p-4 text-white">
                  <CheckCircle2 className="h-6 w-6 text-emerald-300 shrink-0" />
                  <p className="text-sm font-medium">
                    You&apos;re in! Use code{' '}
                    <span className="font-bold underline">SmartLink</span> at
                    checkout for ₦5,000 off.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full rounded-xl bg-white pl-11 pr-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-orange"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-navy-900 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 text-sm transition shrink-0 shadow-md"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              <p className="text-xs text-blue-100/80 mt-2.5">
                Zero spam. Unsubscribe anytime with one click.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}