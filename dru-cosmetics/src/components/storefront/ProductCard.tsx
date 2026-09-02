'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Star, Check, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/lib/store/cart-context';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group relative bg-white rounded-3xl border border-editorial-border hover:border-brand-300 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Product Image Container */}
      <Link href={`/products/${product.id}`} className="relative aspect-square w-full bg-editorial-sand/30 overflow-hidden block">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider bg-editorial-dark text-white rounded-full">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2.5 py-0.5 text-[10px] font-bold bg-brand-600 text-white rounded-full">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Quick View Hover overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="bg-white/95 text-gray-900 text-xs font-bold px-4 py-2 rounded-full border border-editorial-border flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-brand-600" /> View Details
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span className="uppercase tracking-widest font-semibold text-brand-600 text-[10px]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating || 4.9}</span>
              <span className="text-gray-400 text-[10px]">({product.reviewCount || 20})</span>
            </div>
          </div>

          {/* Title in Editorial Serif */}
          <Link href={`/products/${product.id}`}>
            <h3 className="font-serif font-bold text-gray-900 text-base sm:text-lg group-hover:text-brand-600 line-clamp-2 transition leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Short tagline or description */}
          <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed font-light">
            {product.tagline || product.shortDescription}
          </p>
        </div>

        {/* Price & Add to Cart button */}
        <div className="pt-3 border-t border-editorial-border/60 flex items-center justify-between gap-2">
          <div>
            {product.compareAtPrice && (
              <span className="text-xs text-gray-400 line-through">
                GH₵ {product.compareAtPrice.toFixed(2)}
              </span>
            )}
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-serif font-black text-gray-900">
                GH₵ {product.price.toFixed(2)}
              </span>

            </div>
            <span className="text-[10px] text-emerald-600 font-semibold block">
              {product.inStock ? '● In Stock' : '○ Out of stock'}
            </span>
          </div>

          <div className="relative group/btn">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`p-3 rounded-full font-bold text-xs flex items-center justify-center transition-all border border-editorial-border ${added
                  ? 'bg-emerald-600 text-white scale-105'
                  : 'bg-editorial-sand text-editorial-dark hover:bg-brand-600 hover:text-white hover:scale-110 active:scale-95'
                }`}
              aria-label="Add to cart"
            >
              {added ? (
                <Check className="w-4 h-4 text-white" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>

            {/* Dropdown Text Tooltip */}
            <div className="absolute right-0 bottom-full mb-2 opacity-0 group-hover/btn:opacity-100 transition-all duration-200 pointer-events-none z-20">
              <div className="bg-editorial-dark text-white text-[11px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap border border-white/10 flex items-center gap-1.5 relative">
                <span>{added ? 'Added to Cart!' : 'Add to Cart'}</span>
                <div className="absolute top-full right-3.5 border-4 border-transparent border-t-editorial-dark" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
