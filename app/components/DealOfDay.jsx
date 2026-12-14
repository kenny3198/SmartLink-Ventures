'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Flame, ShoppingCart, Star, Clock } from 'lucide-react';
import { dealProduct, formatNaira } from '../data/products';
import { useCart } from '../context/CartContext';

export default function DealOfDay() {
  const { addToCart } = useCart();
  const [secondsLeft, setSecondsLeft] = useState(23 * 3600 + 59 * 60 + 45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 24 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    '0'
  );
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section
      id="deal-of-the-day"
      className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 text-white p-6 sm:p-10 lg:p-12 shadow-2xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative h-64 sm:h-80 lg:h-96 w-full rounded-2xl overflow-hidden bg-slate-800 border border-white/10">
                <Image
                  src={dealProduct.image}
                  alt={dealProduct.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded-xl bg-brand-orange px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white shadow-lg">
                  {dealProduct.badge}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/15 border border-orange-500/30 px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-orange uppercase tracking-wider">
                  <Flame className="h-4 w-4 fill-brand-orange" />
                  Deal of the Day
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-slate-400 mr-1" />
                  <span className="text-slate-300 text-xs sm:text-sm">
                    Ends in:
                  </span>
                  <div className="flex items-center gap-1.5 font-mono font-bold">
                    <span className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1.5 text-white">
                      {hours}h
                    </span>
                    <span>:</span>
                    <span className="rounded-lg bg-white/10 border border-white/15 px-2.5 py-1.5 text-white">
                      {minutes}m
                    </span>
                    <span>:</span>
                    <span className="rounded-lg bg-brand-orange px-2.5 py-1.5 text-white">
                      {seconds}s
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                  {dealProduct.name}
                </h2>
                <div className="mt-2.5 flex items-center gap-1.5">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                  <span className="text-sm text-slate-300 ml-1">
                    {dealProduct.rating} (128 verified Nigerian buyers)
                  </span>
                </div>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-3xl sm:text-4xl font-extrabold text-brand-orange">
                  {formatNaira(dealProduct.price)}
                </span>
                <span className="text-lg sm:text-xl text-slate-400 line-through">
                  {formatNaira(dealProduct.oldPrice)}
                </span>
              </div>

              <div className="space-y-2 max-w-lg">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="text-orange-300">
                    Sold: {dealProduct.soldPercentage}%
                  </span>
                  <span className="text-slate-400">
                    Available: {dealProduct.totalStock - dealProduct.soldCount}{' '}
                    units left
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-orange to-amber-400 transition-all duration-500"
                    style={{ width: `${dealProduct.soldPercentage}%` }}
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => addToCart(dealProduct)}
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-blue hover:bg-brand-blueHover text-white font-bold px-8 py-4 text-base shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Grab This Deal Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}