'use client';

import Image from 'next/image';
import {
  BadgeCheck,
  Zap,
  Headphones,
  Star,
  Quote,
  RotateCcw,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import TrustBar from './components/TrustBar';
import CategoryCard from './components/CategoryCard';
import ProductCard from './components/ProductCard';
import DealOfDay from './components/DealOfDay';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { categories, products } from './data/products';
import { useCart } from './context/CartContext';

const filterTabs = ['All', 'Laptops', 'Phones', 'Chargers', 'Accessories'];

const benefits = [
  {
    icon: BadgeCheck,
    title: '100% Original & Verified',
    description:
      'Every laptop, smartphone, and charger is sourced from authorized distributors with verifiable serial numbers—zero clones or refurbished surprises.',
  },
  {
    icon: Zap,
    title: 'Same-Day Lagos Dispatch',
    description:
      'Order before 2 PM for express same-day delivery across Lagos, and 24–48 hour insured doorstep shipping to Abuja, Port Harcourt, and nationwide.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Tech Support',
    description:
      'Need help picking the right wattage charger or laptop spec? Our in-house engineers assist you via WhatsApp or in-store at Ikeja.',
  },
];

const testimonials = [
  {
    name: 'Chinedu Okafor',
    role: 'Software Developer, Lekki',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'Ordered my MacBook Air M2 and an Anker 65W GaN charger at 11 AM and received both in Lekki by 3:30 PM. Sealed box, genuine serial number, and fair Naira pricing.',
  },
  {
    name: 'Aisha Abdullahi',
    role: 'Content Creator, Abuja',
    avatar:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'I used to struggle with fake iPhone chargers ruining my battery health. Smart-Link delivered my original 20W Apple adapter and Oraimo power bank to Abuja in 24 hours.',
  },
  {
    name: 'Tunde Adeyemi',
    role: 'Architect, Ikeja',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'Bought an HP EliteBook 840 G8 for my firm. Clean unit, strong battery life, and their 1-year warranty gave me complete peace of mind. Highly recommended.',
  },
];

export default function HomePage() {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useCart();

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleProducts = filteredProducts.slice(0, 8);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroCarousel />
        <TrustBar />

        <section id="categories" className="py-12 sm:py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                  Browse Store
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                  Shop by Category
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Click any category to filter our catalog below
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
              {categories.map((cat) => (
                <CategoryCard key={cat.id} category={cat} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="featured-products"
          className="py-12 sm:py-16 bg-white border-t border-slate-200/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 sm:mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                  Top Picks
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                  Featured Gadgets &amp; Accessories
                </h2>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === tab
                        ? 'bg-navy-900 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {searchQuery.trim() && (
              <div className="mb-6 flex items-center justify-between rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-navy-900">
                <span>
                  Showing results for{' '}
                  <strong className="text-brand-blue">
                    &ldquo;{searchQuery}&rdquo;
                  </strong>{' '}
                  in <strong>{selectedCategory}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-brand-blue hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Filters
                </button>
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-16 px-4 text-center">
                <p className="font-heading text-lg font-bold text-navy-900">
                  No matching gadgets found
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Try clearing your search keyword or switching back to All
                  categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-blueHover transition"
                >
                  Show All Products
                </button>
              </div>
            )}
          </div>
        </section>

        <DealOfDay />

        <section
          id="why-choose-us"
          className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-blue">
                  The Smart-Link Standard
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                  Why Thousands of Nigerians Shop With Us
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className="rounded-2xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition"
                    >
                      <div className="h-12 w-12 rounded-2xl bg-navy-900 text-brand-orange flex items-center justify-center mb-5">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-navy-900">
                        {benefit.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                  Verified Reviews
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                  Trusted by Buyers Across Nigeria
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {testimonials.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 border border-slate-200/80 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 text-amber-400 fill-amber-400"
                            />
                          ))}
                        </div>
                        <Quote className="h-5 w-5 text-slate-300" />
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        &ldquo;{item.review}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3.5">
                      <div className="relative h-11 w-11 rounded-full overflow-hidden bg-slate-200 shrink-0">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-sm text-navy-900">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-500">{item.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}