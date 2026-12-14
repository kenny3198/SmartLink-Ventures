'use client';

import Image from 'next/image';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatNaira } from '../data/products';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlistIds } = useCart();
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <div className="group flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand-blue/30 transition-all duration-300 overflow-hidden">
      <div>
        <div className="relative h-52 sm:h-56 w-full bg-slate-100 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {product.badge && (
            <span className="absolute top-3 left-3 rounded-lg bg-brand-orange px-2.5 py-1 text-xs font-bold text-white shadow-sm">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={
              isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
            }
            className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center shadow-md transition ${
              isWishlisted
                ? 'bg-rose-50 text-rose-600'
                : 'bg-white/90 text-slate-600 hover:text-rose-600 hover:bg-white'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isWishlisted ? 'fill-rose-600' : ''}`}
            />
          </button>
        </div>

        <div className="p-4 sm:p-5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
            {product.category}
          </span>

          <h3 className="mt-1 font-heading font-semibold text-navy-900 text-sm sm:text-base line-clamp-2 min-h-[2.75rem] group-hover:text-brand-blue transition">
            {product.name}
          </h3>

          <div className="mt-2 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-slate-300'
                }`}
              />
            ))}
            <span className="text-xs font-medium text-slate-500 ml-1">
              ({product.rating})
            </span>
          </div>

          <div className="mt-3 flex flex-col">
            {product.oldPrice && (
              <span className="text-xs text-slate-400 line-through">
                {formatNaira(product.oldPrice)}
              </span>
            )}
            <span className="text-lg sm:text-xl font-extrabold text-navy-900">
              {formatNaira(product.price)}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 sm:px-5 sm:pb-5">
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-navy-900 hover:bg-brand-blue text-white font-semibold py-2.5 sm:py-3 px-4 text-sm transition-colors duration-200 active:scale-[0.99]"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}