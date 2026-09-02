'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X, ArrowRight, Phone } from 'lucide-react';
import { useCart } from '@/lib/store/cart-context';

export default function Header() {
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Why Us', href: '/#why-us' },
    { name: 'Contact', href: 'https://wa.me/233540572716' },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full pt-4 sm:pt-6 px-4 sm:px-6 lg:px-8 transition-all pointer-events-none">
      {/* Floating Pill Nav Shell (Zero shadow, crisp border) */}
      <div className="max-w-6xl mx-auto backdrop-blur-xl bg-white/90 border border-white/40 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 transition-all pointer-events-auto">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-brand-600 to-pink-500 flex items-center justify-center text-white font-serif font-bold text-base sm:text-lg group-hover:scale-105 transition-transform">
              DS
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base sm:text-xl tracking-tight text-gray-900 group-hover:text-brand-600 transition-colors leading-none">
                DS Beauty Care
              </span>
              <span className="text-[9px] sm:text-[10px] text-brand-600 font-semibold tracking-widest uppercase mt-0.5">
                Skin • Glow • Cosmetics
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 font-medium text-xs sm:text-sm text-gray-700">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="px-3.5 py-1.5 rounded-full hover:text-brand-600 hover:bg-brand-50/60 transition-colors duration-150"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp Consultation Action Button */}
            <a
              href="https://wa.me/233540572716?text=Hello%20DS%20Beauty%20Care,%20I'd%20like%20to%20consult%20about%20your%20skincare%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-editorial-dark hover:bg-black text-white text-xs font-bold transition group"
            >
              <span>Consult a Specialist</span>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3 h-3 text-white" />
              </span>
            </a>

            {/* Shopping Cart Button */}
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-full bg-brand-50 text-brand-600 hover:bg-brand-100 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-brand-600" />
              {itemCount > 0 && (
                <span className="bg-brand-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-gray-700 hover:text-brand-600 hover:bg-brand-50 lg:hidden transition"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-6xl mx-auto rounded-3xl border border-editorial-border bg-white p-5 space-y-2 animate-fadeIn">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-800 hover:bg-brand-50 hover:text-brand-600 transition"
            >
              {cat.name}
            </Link>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <a
              href="https://wa.me/233540572716"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-emerald-600 text-white font-semibold text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              Chat on WhatsApp (0540572716)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
