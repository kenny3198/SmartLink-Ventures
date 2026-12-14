'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  Zap,
  PhoneCall,
  MapPin,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const navCategories = ['All', 'Laptops', 'Phones', 'Chargers', 'Accessories'];

export default function Navbar() {
  const {
    cartCount,
    wishlistCount,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const productsEl = document.getElementById('featured-products');
    if (productsEl) {
      productsEl.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleNavClick = (category) => {
    setSelectedCategory(category);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-navy-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="font-medium tracking-wide text-center sm:text-left w-full sm:w-auto">
            Free delivery on orders above{' '}
            <span className="text-brand-orange font-bold">₦50,000</span> |{' '}
            <span className="text-blue-400 font-semibold">1-Year Warranty</span>
          </p>
          <div className="hidden md:flex items-center gap-6 text-slate-300 text-xs">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-orange" />
            Gidan Kwanu, &amp; Minna, Niger
            </span>
            <a
              href="tel:+2347060457692"
              className="flex items-center gap-1.5 hover:text-white transition"
            >
              <PhoneCall className="h-3.5 w-3.5 text-brand-blue" />
              070-SMART-LINK
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="h-10 w-10 rounded-xl bg-navy-900 flex items-center justify-center shadow-md">
              <Zap className="h-5 w-5 text-brand-orange fill-brand-orange" />
            </div>
            <div>
              <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-navy-900">
                Smart<span className="text-brand-blue">Link</span>
              </span>
              <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-slate-500 -mt-1">
                Nigeria Tech Store
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar with Category Filter */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex flex-1 max-w-2xl items-center rounded-xl border border-slate-300 bg-slate-50 focus-within:border-brand-blue focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-blue/20 transition overflow-hidden"
          >
            <select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-100 text-slate-700 text-sm font-medium px-3.5 py-2.5 border-r border-slate-300 outline-none cursor-pointer hover:bg-slate-200/70 transition"
            >
              {navCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search MacBooks, iPhones, Anker chargers, power banks..."
              className="w-full bg-transparent px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
            />
            <button
              type="submit"
              className="bg-brand-blue hover:bg-brand-blueHover text-white px-5 py-2.5 text-sm font-semibold flex items-center gap-2 transition"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </form>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="#featured-products"
              aria-label="Wishlist"
              className="relative p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-navy-900 transition"
            >
              <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-navy-900 text-white text-[11px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </a>

            <a
              href="#featured-products"
              aria-label="Shopping Cart"
              className="relative flex items-center gap-2 p-2.5 sm:px-3.5 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-navy-900 transition"
            >
              <div className="relative">
                <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
                <span className="absolute -top-2 -right-2.5 h-5 min-w-[20px] px-1 rounded-full bg-brand-orange text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              </div>
              <span className="hidden sm:inline text-sm font-semibold">
                Cart
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Quick Navigation Links */}
        <nav className="hidden lg:block border-t border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto px-8 h-11 flex items-center justify-between text-sm font-medium text-slate-600">
            <div className="flex items-center gap-8">
              <a
                href="#categories"
                className="hover:text-brand-blue transition"
              >
                All Categories
              </a>
              <a
                href="#featured-products"
                onClick={() => handleNavClick('Laptops')}
                className="hover:text-brand-blue transition"
              >
                Laptops
              </a>
              <a
                href="#featured-products"
                onClick={() => handleNavClick('Phones')}
                className="hover:text-brand-blue transition"
              >
                Smartphones
              </a>
              <a
                href="#featured-products"
                onClick={() => handleNavClick('Chargers')}
                className="hover:text-brand-blue transition"
              >
                Fast Chargers
              </a>
              <a
                href="#featured-products"
                onClick={() => handleNavClick('Accessories')}
                className="hover:text-brand-blue transition"
              >
                Power Banks &amp; Audio
              </a>
              <a
                href="#deal-of-the-day"
                className="text-brand-orange font-semibold hover:underline"
              >
                Deal of the Day
              </a>
            </div>
            <span className="text-xs text-slate-500">
              Same-Day Lagos Delivery • 24–48hr Nationwide
            </span>
          </div>
        </nav>

        {/* Mobile Search & Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-4 pb-6 space-y-4 shadow-xl">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search laptops, phones, chargers..."
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-brand-blue"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="rounded-xl bg-brand-blue px-4 py-2.5 text-white font-semibold text-sm"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {navCategories.map((cat) => (
                <a
                  key={cat}
                  href="#featured-products"
                  onClick={() => handleNavClick(cat)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium border transition ${
                    selectedCategory === cat
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {cat}
                </a>
              ))}
              <a
                href="#deal-of-the-day"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-orange-50 text-brand-orange border border-orange-200"
              >
                Deal of the Day
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}