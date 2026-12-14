'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const slides = [
  {
    id: 1,
    badge: 'Limited Time Tech Sale',
    headline: 'Up to 30% Off Laptops',
    subtext:
      'Brand-new and UK-used Apple MacBooks, HP EliteBooks & Dell XPS machines with 1-Year Warranty and free laptop bag.',
    priceBadge: 'Starting from ₦485,000',
    ctaText: 'Shop Laptops',
    targetCategory: 'Laptops',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Apple MacBook Pro Laptop on dark desk',
  },
  {
    id: 2,
    badge: '100% Factory Unlocked',
    headline: 'Latest Phones, Best Prices',
    subtext:
      'Authentic iPhone 15 Pro Max, Samsung Galaxy S24 Ultra & Redmi series with instant swap options and nationwide delivery.',
    priceBadge: 'Starting from ₦215,000',
    ctaText: 'Shop Phones',
    targetCategory: 'Phones',
    image:
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Latest flagship smartphones',
  },
  {
    id: 3,
    badge: 'Zero Fake Accessories',
    headline: 'Original Chargers & Fast Charging',
    subtext:
      'Protect your battery health with certified Anker, Ugreen, Oraimo & Apple GaN fast chargers, MagSafe cables, and 30,000mAh power banks.',
    priceBadge: 'Starting from ₦12,500',
    ctaText: 'Shop Accessories',
    targetCategory: 'Chargers',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Fast GaN USB-C Wall Charger and cables',
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const { setSelectedCategory } = useCart();

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    setTouchStartX(null);
  };

  const active = slides[currentSlide];

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-slate-900 text-white"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand-orange/15 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-blue-300">
              <Sparkles className="h-4 w-4 text-brand-orange" />
              <span>{active.badge}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              {active.headline}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              {active.subtext}
            </p>

            <div className="inline-block rounded-xl bg-slate-800/90 border border-slate-700 px-4 py-2.5">
              <span className="text-xs uppercase tracking-wider text-slate-400 block">
                Best Market Offer
              </span>
              <span className="text-lg sm:text-xl font-bold text-brand-orange">
                {active.priceBadge}
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#featured-products"
                onClick={() => setSelectedCategory(active.targetCategory)}
                className="inline-flex items-center gap-2.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base shadow-lg shadow-orange-600/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                {active.ctaText}
                <ArrowRight className="h-5 w-5" />
              </a>

              <a
                href="#deal-of-the-day"
                className="inline-flex items-center justify-center rounded-xl border border-slate-600 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white font-medium px-6 py-3.5 sm:py-4 text-sm sm:text-base transition"
              >
                Today&apos;s Flash Deal
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-64 sm:h-80 lg:h-[420px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-800">
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? 'w-8 bg-brand-orange'
                    : 'w-2.5 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="h-10 w-10 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-brand-blue hover:border-brand-blue text-white flex items-center justify-center transition"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="h-10 w-10 rounded-full border border-slate-700 bg-slate-800/80 hover:bg-brand-blue hover:border-brand-blue text-white flex items-center justify-center transition"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}