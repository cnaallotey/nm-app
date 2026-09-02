import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Zap, Phone, ArrowRight } from 'lucide-react';

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-gradient-to-b from-editorial-sand/50 via-white to-editorial-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
            Why DS Beauty Care
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-normal">
            Why choose{' '}
            <span className="italic text-brand-600 font-serif">DS Beauty Care</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            A connected skincare ritual that elevates every step of your self-care journey.
          </p>
        </div>

        {/* Orbit / Ecosystem Layout (Zero shadow) */}
        <div className="relative max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column Nodes */}
          <div className="lg:col-span-4 space-y-10 text-center lg:text-right">
            <div className="space-y-2 bg-white/90 p-6 rounded-3xl border border-editorial-border">
              <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto lg:ml-auto lg:mr-0">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900">
                Salon-Grade Precision
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                High-frequency sonic pulses and interchangeable rotating massagers delivering professional results.
              </p>
            </div>

            <div className="space-y-2 bg-white/90 p-6 rounded-3xl border border-editorial-border">
              <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto lg:ml-auto lg:mr-0">
                <Phone className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900">
                1-on-1 WhatsApp Advisory
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Direct consultation via WhatsApp (0540572716) for customized product recommendations.
              </p>
            </div>
          </div>

          {/* Center Image Showcase (Circular rounded model) */}
          <div className="lg:col-span-4 flex justify-center relative">
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-full overflow-hidden border-4 border-white bg-editorial-dark">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80"
                alt="Glowing facial skin"
                fill
                className="object-cover"
                sizes="300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 inset-x-4 text-center">
                <Link
                  href="#catalog"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-editorial-dark font-bold text-[11px] hover:scale-105 transition"
                >
                  <span>Explore Rituals</span>
                  <ArrowRight className="w-3 h-3 text-brand-600" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column Nodes */}
          <div className="lg:col-span-4 space-y-10 text-center lg:text-left">
            <div className="space-y-2 bg-white/90 p-6 rounded-3xl border border-editorial-border">
              <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto lg:mr-auto lg:ml-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900">
                Dermatologically Safe
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Active Retinol, Hyaluronic Acid, and Vitamin C that renew skin without harsh stripping.
              </p>
            </div>

            <div className="space-y-2 bg-white/90 p-6 rounded-3xl border border-editorial-border">
              <div className="w-9 h-9 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto lg:mr-auto lg:ml-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-gray-900">
                Instant Checkout
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Encrypted Mobile Money (MTN, Telecel, AT) and Card checkout with same-day Accra dispatch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
