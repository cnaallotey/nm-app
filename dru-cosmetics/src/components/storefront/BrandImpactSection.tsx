import React from 'react';
import Image from 'next/image';

export default function BrandImpactSection() {
  return (
    <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Big Impact Stat */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
            Who are we?
          </span>

          <div className="flex items-baseline gap-4">
            <span className="font-serif text-7xl sm:text-8xl lg:text-9xl font-black text-editorial-dark tracking-tighter leading-none">
              100<span className="text-brand-600">%</span>
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 max-w-[100px] leading-tight">
                Authentic Skincare & Tools
              </span>
            </div>
          </div>

          {/* Social Proof Avatars */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex -space-x-2 overflow-hidden">
              {[
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
              ].map((src, i) => (
                <div key={i} className="relative w-9 h-9 rounded-full border-2 border-white overflow-hidden">
                  <Image src={src} alt="Customer avatar" fill className="object-cover" />
                </div>
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Trusted by 2,500+ ladies for skincare in Ghana
            </span>
          </div>
        </div>

        {/* Right Column: Editorial Mission & Photo Card */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <p className="font-medium text-gray-900">
              We are a premier beauty and skincare brand based in Ghana, dedicated to helping women unlock radiant, clear, and glowing skin through clinically proven products and salon-grade dermal gadgets.
            </p>
            <p>
              Our mission is to make advanced skincare routines simple, effective, and empowering for everyone across Accra, Kumasi, and nationwide.
            </p>
          </div>

          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-editorial-border bg-white">
            <Image
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&auto=format&fit=crop&q=80"
              alt="Skincare consultation"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 350px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
