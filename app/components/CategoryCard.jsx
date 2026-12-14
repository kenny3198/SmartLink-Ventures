'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CategoryCard({ category }) {
  const { setSelectedCategory } = useCart();

  return (
    <a
      href="#featured-products"
      onClick={() => setSelectedCategory(category.filterKey)}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-36 sm:h-44 w-full bg-slate-100 overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition" />
        <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 text-navy-900 flex items-center justify-center shadow-sm group-hover:bg-brand-blue group-hover:text-white transition">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="p-4 text-center">
        <h3 className="font-heading font-bold text-navy-900 text-sm sm:text-base group-hover:text-brand-blue transition">
          {category.name}
        </h3>
        <p className="text-xs text-slate-500 mt-1">{category.count}</p>
      </div>
    </a>
  );
}