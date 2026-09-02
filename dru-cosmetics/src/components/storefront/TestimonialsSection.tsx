import React from 'react';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
          Testimonial
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-normal">
          What Our Clients{' '}
          <span className="italic text-brand-600">Say</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 sm:p-12 border border-editorial-border">
        {/* Left Testimonial Quote */}
        <div className="lg:col-span-7 space-y-6">
          <Quote className="w-12 h-12 text-brand-400/40 fill-brand-400/20" />
          <p className="font-serif text-lg sm:text-2xl text-gray-800 italic leading-relaxed">
            &ldquo;I finally found skincare tools and serums in Ghana that truly work for my sensitive skin. The 5-in-1 facial massager and Retinol serum gave me my dream glass-skin glow in just 3 weeks. Ordering via Mobile Money was instantaneous!&rdquo;
          </p>

          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>

          <div>
            <h4 className="font-bold text-sm text-gray-900">Akosua Frimpong</h4>
            <p className="text-xs text-gray-400">East Legon, Accra • Verified Customer</p>
          </div>
        </div>

        {/* Right Photo Frame */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-editorial-border">
            <Image
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
              alt="Happy customer with glowing skin"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 400px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
