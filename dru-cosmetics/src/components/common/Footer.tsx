import React from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, Truck, CreditCard, MessageCircle, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-gray-300 pt-16 pb-12 border-t border-luxury-border">
      {/* Brand Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-8 px-6 rounded-2xl bg-luxury-card border border-luxury-border">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-brand-500/10 text-brand-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">100% Authentic</h4>
              <p className="text-xs text-gray-400 mt-1">Genuine premium beauty tools & dermatologist-grade serums.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-brand-500/10 text-brand-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Nationwide Delivery</h4>
              <p className="text-xs text-gray-400 mt-1">Same-day dispatch in Accra & reliable shipping across Ghana.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-brand-500/10 text-brand-400">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Instant Moolre Pay</h4>
              <p className="text-xs text-gray-400 mt-1">Secure Mobile Money (MTN, Telecel, AT) & Card payments.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-brand-500/10 text-brand-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base">Skincare Advisory</h4>
              <p className="text-xs text-gray-400 mt-1">Direct personalized beauty consultation via WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-600 to-pink-400 flex items-center justify-center text-white font-bold text-lg">
                DS
              </div>
              <span className="font-bold text-xl text-white">DS Beauty Care</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed italic">
              &ldquo;A glowing skin is as a result of proper skincare.&rdquo;
            </p>
            <p className="text-xs text-gray-400">
              Elevating daily self-care routines across Ghana with innovative facial massagers, purifying masks, and glowing serums.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#tools" className="hover:text-brand-400 transition">Facial Massagers & Tools</Link>
              </li>
              <li>
                <Link href="/#serums" className="hover:text-brand-400 transition">Retinol & Vitamin C Serums</Link>
              </li>
              <li>
                <Link href="/#masks" className="hover:text-brand-400 transition">Green Tea & Detox Clay Masks</Link>
              </li>
              <li>
                <Link href="/#accessories" className="hover:text-brand-400 transition">Mini Fans & Skincare Essentials</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact & Socials */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-brand-400 font-bold">WhatsApp:</span>
                <a href="https://wa.me/233540572716" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                  0540572716
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-yellow-400 font-bold">Snapchat:</span>
                <span className="text-gray-300">@drucilla_dru</span>
              </li>
              <li className="flex items-center gap-2 text-xs text-gray-400">
                <span>Location:</span>
                <span>Accra, Ghana (Nationwide Shipping)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Payments & Security */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Secure Checkout</h4>
            <p className="text-xs text-gray-400 mb-3">
              Powered by <strong className="text-white">Moolre</strong> payments for instant, encrypted Ghana Mobile Money and Visa/Mastercard processing.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-[11px] font-semibold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-md">
                MTN MoMo
              </span>
              <span className="px-2.5 py-1 text-[11px] font-semibold bg-red-500/20 text-red-300 border border-red-500/30 rounded-md">
                Telecel Cash
              </span>
              <span className="px-2.5 py-1 text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-md">
                AT Money
              </span>
              <span className="px-2.5 py-1 text-[11px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-md">
                Visa / Card
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-luxury-border/60 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} DS Beauty Care (Dru Cosmetics). All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Crafted for flawless, radiant skincare <Heart className="w-3.5 h-3.5 text-brand-500 fill-brand-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
}
