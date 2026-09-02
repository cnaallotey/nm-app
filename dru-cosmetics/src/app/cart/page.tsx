'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '@/lib/store/cart-context';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();

  const FREE_SHIPPING_THRESHOLD = 350;
  const deliveryEstimate = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 25;
  const total = subtotal + deliveryEstimate;

  if (items.length === 0) {
    return (
      <div className="py-20 max-w-4xl mx-auto px-4 text-center">
        <div className="w-24 h-24 rounded-full bg-editorial-sand text-brand-500 mx-auto flex items-center justify-center mb-6 border border-editorial-border">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900">Your Beauty Bag is Empty</h1>
        <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto font-light">
          Explore our collection of authentic beauty tools, massagers, retinol serums, and purifying masks.
        </p>
        <div className="mt-8">
          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Discover Skincare</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900">Shopping Cart</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 font-light">Review your selected skincare items before checkout.</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-semibold text-rose-500 hover:underline"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="p-5 rounded-3xl bg-white border border-editorial-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-editorial-sand/30 flex-shrink-0 border border-editorial-border">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">
                    {product.category}
                  </span>
                  <Link
                    href={`/products/${product.id}`}
                    className="font-serif font-bold text-base text-gray-900 hover:text-brand-600 block truncate transition"
                  >
                    {product.name}
                  </Link>
                  <span className="text-xs font-bold text-gray-500 block mt-0.5">
                    GH₵ {product.price.toFixed(2)} each
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                {/* Quantity */}
                <div className="flex items-center border border-editorial-border rounded-full overflow-hidden bg-editorial-sand/30">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="p-2 px-2.5 hover:bg-gray-200 transition text-gray-600"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-2 text-xs font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="p-2 px-2.5 hover:bg-gray-200 transition text-gray-600"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Line total */}
                <div className="text-right min-w-[80px]">
                  <span className="font-serif font-black text-base text-gray-900">
                    GH₵ {(product.price * quantity).toFixed(2)}
                  </span>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-gray-400 hover:text-rose-500 p-1.5 transition"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-editorial-border space-y-5">
            <h2 className="font-serif text-xl font-bold text-gray-900 border-b border-editorial-border pb-3">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-serif font-bold text-gray-900">GH₵ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Delivery</span>
                <span className="font-bold text-gray-900">
                  {deliveryEstimate === 0 ? (
                    <span className="text-emerald-600 font-extrabold">FREE</span>
                  ) : (
                    `GH₵ ${deliveryEstimate.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="pt-3 border-t border-editorial-border flex justify-between text-base font-extrabold text-gray-900">
                <span>Estimated Total</span>
                <span className="font-serif text-brand-600 text-2xl">GH₵ {total.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full py-4 px-6 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="pt-2 flex items-center justify-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Instant Ghana MoMo Checkout via Moolre</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
