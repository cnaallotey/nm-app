import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function RitualsCategoryGrid() {
  const rituals = [
    {
      title: 'Facial Toning & Lifting',
      category: 'tools',
      desc: 'Rotating massage heads to sculpt jawline, enhance blood flow, and lift facial contours.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
      tag: '5-in-1 Tech',
    },
    {
      title: 'Ultrasonic Deep Cleansing',
      category: 'tools',
      desc: 'Sonic micro-pulsations removing 99.5% of dirt, sebum, and makeup buildup.',
      image: 'https://images.unsplash.com/photo-1512290900672-1f4a9b6c085b?w=800&auto=format&fit=crop&q=80',
      tag: 'Sonic Silicone',
    },
    {
      title: 'Cellular Renewal & Age Defense',
      category: 'serums',
      desc: 'Dermatologist-grade Retinol 2.5% accelerating skin turnover and fading hyperpigmentation.',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80',
      tag: 'Retinol Serum',
    },
    {
      title: 'Pore Detox & Blackhead Purifying',
      category: 'masks',
      desc: 'Mess-free Green Tea & Bamboo Charcoal roll-on clay masks to balance oily shine.',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80',
      tag: 'Clay Detox',
    },
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header with Luxury Serif Styling */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
          Our Signature Rituals
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-normal">
          Skincare Tailored to Your{' '}
          <span className="italic text-brand-600">Glow</span>
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
          Explore curated beauty rituals designed to restore balance, youthfulness, and flawless clarity to your complexion.
        </p>
      </div>

      {/* 4 Portrait Cards Grid (Clean border, zero shadow) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {rituals.map((ritual, idx) => (
          <Link
            key={idx}
            href={`/#${ritual.category}`}
            className="group relative aspect-[3/4] rounded-3xl overflow-hidden border border-editorial-border transition-all duration-500 flex flex-col justify-end p-6"
          >
            {/* Background Image */}
            <Image
              src={ritual.image}
              alt={ritual.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.85]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            {/* Top Badge */}
            <div className="absolute top-4 left-4 z-10">
              <span className="backdrop-blur-md bg-white/20 border border-white/30 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {ritual.tag}
              </span>
            </div>

            {/* Content */}
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-brand-300 transition-colors leading-snug">
                  {ritual.title}
                </h3>
                <span className="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-brand-600 transition">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed font-light">
                {ritual.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
