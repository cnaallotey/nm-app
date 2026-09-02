import React from 'react';
import Hero from '@/components/storefront/Hero';
import BrandImpactSection from '@/components/storefront/BrandImpactSection';
import RitualsCategoryGrid from '@/components/storefront/RitualsCategoryGrid';
import WhyChooseSection from '@/components/storefront/WhyChooseSection';
import ProductGrid from '@/components/storefront/ProductGrid';
import { getAllProducts } from '@/lib/products/service';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';

export const revalidate = 60;

export default async function HomePage() {
  const products = await getAllProducts();

  return (
    <div className="space-y-4 pb-20 overflow-hidden">
      {/* 1. Full-Bleed Editorial Hero */}
      <Hero />

      {/* 2. Brand Impact & Story Section ("Who are we? 100% Authentic") */}
      <BrandImpactSection />

      {/* 3. Signature Rituals Category Grid ("Skincare Tailored to Your Glow") */}
      <RitualsCategoryGrid />

      {/* 4. Interactive Product Catalog */}
      <ProductGrid initialProducts={products} />

      {/* 5. Orbital Ecosystem Section ("Why choose DS Beauty Care") */}
      <WhyChooseSection />


      {/* 7. Bottom WhatsApp Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-editorial-dark rounded-[2.5rem] p-8 sm:p-14 text-center text-white space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-600/30 rounded-full blur-3xl pointer-events-none" />
          <div className="w-14 h-14 rounded-full bg-brand-500/20 text-brand-400 mx-auto flex items-center justify-center border border-brand-500/30">
            <Heart className="w-7 h-7 fill-brand-400 text-brand-400" />
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal">
              Not sure which product suits your skin type?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 font-light max-w-lg mx-auto">
              Our skincare specialists are available on WhatsApp to guide you with personalized recommendations tailored to your goals.
            </p>
          </div>
          <div className="pt-2">
            <a
              href="https://wa.me/233540572716?text=Hi%20DS%20Beauty%20Care!%20Can%20you%20recommend%20the%20best%20skincare%20products%20for%20my%20skin%20type?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-600/30 transition hover:scale-105"
            >
              <span>Get Free Skincare Advice (0540572716)</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
