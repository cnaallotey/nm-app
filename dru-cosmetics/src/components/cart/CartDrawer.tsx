'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/lib/store/cart-context';

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem, subtotal, itemCount } = useCart();

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 350;
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const diffToFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-editorial-border flex flex-col transform transition-transform duration-300 ease-in-out animate-slideLeft">
          {/* Header */}
          <div className="p-5 border-b border-editorial-border flex items-center justify-between bg-editorial-sand/40">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-600" />
              <h2 className="font-serif text-lg font-bold text-gray-900">Your Beauty Bag ({itemCount})</h2>
            </div>
            <button
              onClick={closeCart}
              className="p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-brand-50/40 border-b border-brand-100/60 text-xs">
            <div className="flex justify-between font-semibold text-gray-700 mb-1.5">
              <span>
                {diffToFree === 0
                  ? '🎉 You qualified for FREE Accra Delivery!'
                  : `Add GH₵ ${diffToFree.toFixed(0)} more for FREE Delivery`}
              </span>
              <span className="text-brand-600 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-600 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-editorial-sand flex items-center justify-center mb-4 text-brand-500 border border-editorial-border">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-800">Your bag is empty</h3>
                <p className="text-xs text-gray-500 mt-1.5 max-w-xs font-light">
                  Discover our glowing serums, facial massagers, and skincare essentials.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 px-6 py-2.5 rounded-full bg-brand-600 text-white font-semibold text-xs hover:bg-brand-700 transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 rounded-2xl border border-editorial-border bg-white"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-editorial-sand/30 flex-shrink-0 border border-editorial-border">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <Link
                          href={`/products/${product.id}`}
                          onClick={closeCart}
                          className="font-serif font-bold text-sm text-gray-900 hover:text-brand-600 truncate block transition"
                        >
                          {product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-gray-400 hover:text-rose-500 p-1 transition"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-[10px] text-brand-600 font-bold uppercase tracking-wider block mt-0.5">
                        {product.category}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-editorial-border rounded-full overflow-hidden bg-editorial-sand/40">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-1.5 px-2 hover:bg-gray-200 transition text-gray-600"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-gray-800">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-1.5 px-2 hover:bg-gray-200 transition text-gray-600"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-serif font-black text-sm text-gray-900">
                          GH₵ {(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Action */}
          {items.length > 0 && (
            <div className="p-5 border-t border-editorial-border bg-editorial-sand/30 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-serif font-bold text-gray-900">GH₵ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-light">
                  <span>Delivery Fee</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-gray-500 justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Encrypted Moolre Checkout (Mobile Money & Card)</span>
              </div>

              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full py-3.5 px-6 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm active:scale-[0.99] transition flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
