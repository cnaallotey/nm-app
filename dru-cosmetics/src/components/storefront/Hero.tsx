'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShoppingBag, CheckCircle2, MessageCircle } from 'lucide-react';
import { useCart } from '@/lib/store/cart-context';
import { INITIAL_PRODUCTS } from '@/lib/products/data';

export default function Hero() {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  // Flagship product spotlight
  const flagshipProduct = INITIAL_PRODUCTS[0];

  const handleQuickAdd = () => {
    if (flagshipProduct) {
      addItem(flagshipProduct, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#12050E] text-white">
      {/* Editorial Background Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&auto=format&fit=crop&q=90"
          alt="DS Beauty Care editorial skincare ritual"
          fill
          priority
          className="object-cover object-center brightness-[0.6] contrast-[1.05]"
          sizes="100vw"
        />
        {/* Soft Dark Vignette Tint */}
        <div className="absolute inset-0 bg-[#12050E]/70" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-28 sm:pt-36 lg:pt-40 pb-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* LEFT: Luxury Editorial Copy */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Minimalist Brand Eyebrow */}
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1px] bg-brand-400" />
              <span className="text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold text-brand-200">
                DS Beauty Care — Skincare Rituals
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-[1.1] tracking-tight">
              A glowing skin is as a result of{' '}
              <span className="italic font-serif block sm:inline text-brand-300">
                proper skincare.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-gray-200/90 max-w-lg font-light leading-relaxed">
              Explore salon-grade facial massagers, sonic cleansing devices, and age-defying serums formulated for radiant, healthy skin.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white hover:bg-brand-50 text-editorial-dark font-bold text-xs sm:text-sm transition-all duration-300 hover:scale-105 group"
              >
                <span>Explore Collection</span>
                <span className="w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <a
                href="https://wa.me/233540572716?text=Hi%20DS%20Beauty%20Care!%20I%20want%20to%20inquire%20about%20your%20skincare%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-200 hover:text-white transition-colors underline-offset-8 underline"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                <span>WhatsApp Consultation (0540572716)</span>
              </a>
            </div>

          </div>

          {/* RIGHT: Clean Editorial Spotlight Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-3xl overflow-hidden border border-white/20 bg-black/40 backdrop-blur-xl p-4 space-y-4">
              
              {/* Product Visual */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1512290900672-1f4a9b6c085b?w=1000&auto=format&fit=crop&q=85"
                  alt="DS Beauty Care 5-in-1 Facial Massager & Cleanser"
                  fill
                  priority
                  className="object-cover object-center brightness-[0.95]"
                  sizes="(max-width: 768px) 100vw, 420px"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Clean Product Details Box */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-xl border border-white/20 rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-bold text-brand-300 tracking-wider block">
                      Featured Beauty Tool
                    </span>
                    <h3 className="text-sm font-semibold text-white truncate">
                      5-in-1 Facial Massager
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm font-bold text-white">GH₵ 150</span>
                      <span className="text-xs text-gray-400 line-through">GH₵ 195</span>
                    </div>
                  </div>

                  <button
                    onClick={handleQuickAdd}
                    className={`shrink-0 px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all duration-200 ${
                      added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-brand-600 hover:bg-brand-700 text-white hover:scale-105'
                    }`}
                  >
                    {added ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Subtle Bottom Navigation Links Bar */}
      <div className="relative z-10 w-full backdrop-blur-xl bg-black/40 border-t border-white/15 py-4 px-6 sm:px-12 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs tracking-widest text-gray-300 font-semibold uppercase">
          Curated Rituals:
        </span>
        <div className="flex flex-wrap items-center gap-6 text-xs text-gray-200 font-medium">
          <Link href="/products" className="hover:text-brand-300 transition-colors">
            Facial Massagers
          </Link>
          <Link href="/products" className="hover:text-brand-300 transition-colors">
            Sonic Cleansers
          </Link>
          <Link href="/products" className="hover:text-brand-300 transition-colors">
            Retinol Night Serums
          </Link>
          <Link href="/products" className="hover:text-brand-300 transition-colors">
            Green Tea Detox Sticks
          </Link>
        </div>
      </div>
    </section>
  );
}
