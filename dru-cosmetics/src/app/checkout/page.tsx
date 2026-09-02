'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Truck, CreditCard, Smartphone, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import { useCart } from '@/lib/store/cart-context';
import { CustomerInfo, Order } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<CustomerInfo>({
    fullName: '',
    phone: '',
    email: '',
    deliveryAddress: '',
    city: 'Accra',
    region: 'Greater Accra',
    deliveryNotes: '',
    paymentMethod: 'manual_momo',
    momoNetwork: 'MTN',
    momoTransactionId: '',
  });

  const FREE_SHIPPING_THRESHOLD = 350;
  const isAccra = formData.region === 'Greater Accra';
  const deliveryFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (isAccra ? 25 : 40);
  const totalAmount = subtotal + deliveryFee;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.deliveryAddress.trim()) {
      setError('Please fill in your name, phone number, and delivery address.');
      return;
    }

    if (formData.paymentMethod === 'manual_momo' && !formData.momoTransactionId?.trim()) {
      setError('Please enter the MoMo Transaction ID from your payment receipt.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const orderNumber = `DS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const orderPayload: Order = {
        id: `ord_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        orderNumber,
        customer: formData,
        items: items.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
          image: i.product.images[0],
        })),
        subtotal,
        deliveryFee,
        totalAmount,
        currency: 'GHS',
        status: 'pending',
        paymentStatus: 'unpaid',
        paymentMethod: formData.paymentMethod,
        momoTransactionId: formData.momoTransactionId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const createRes = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const orderData = await createRes.json();

      if (!createRes.ok || !orderData.success) {
        throw new Error(orderData.message || 'Failed to create order. Please try again.');
      }

      clearCart();
      router.push(`/orders/${orderPayload.id}`);
    } catch (err: any) {
      console.error('Checkout error:', err);
      setError(err.message || 'An error occurred during checkout.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-20 max-w-2xl mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl font-normal text-gray-900">Your bag is empty</h2>
        <p className="text-sm text-gray-500 mt-2 font-light">Add items to your cart before proceeding to checkout.</p>
        <Link
          href="/#catalog"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-600 text-white font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/cart" className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:underline mb-2">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
        </Link>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900">Checkout & Payment</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 font-light">
          Complete your delivery details and pay securely via Moolre Mobile Money or Card.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Customer & Delivery Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Customer Contact Info */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-editorial-border space-y-4">
              <h2 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                Contact & Delivery Info
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Drucilla Allotey"
                    className="w-full px-4 py-2.5 rounded-full border border-editorial-border text-sm focus:border-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number (MoMo / WhatsApp) *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0540572716"
                    className="w-full px-4 py-2.5 rounded-full border border-editorial-border text-sm focus:border-brand-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email Address (for receipt)</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com (optional)"
                  className="w-full px-4 py-2.5 rounded-full border border-editorial-border text-sm focus:border-brand-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Region in Ghana *</label>
                  <select
                    name="region"
                    value={formData.region}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-full border border-editorial-border text-sm focus:border-brand-500 outline-none bg-white font-medium"
                  >
                    <option value="Greater Accra">Greater Accra (GH₵ 25 / Free over 350)</option>
                    <option value="Ashanti Region">Ashanti Region (GH₵ 40)</option>
                    <option value="Western Region">Western Region (GH₵ 40)</option>
                    <option value="Central Region">Central Region (GH₵ 40)</option>
                    <option value="Eastern Region">Eastern Region (GH₵ 40)</option>
                    <option value="Volta Region">Volta Region (GH₵ 40)</option>
                    <option value="Northern Region">Northern Region (GH₵ 45)</option>
                    <option value="Other Region">Other Region in Ghana (GH₵ 45)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">City / Town *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. East Legon, Osu, Tema, Kumasi"
                    className="w-full px-4 py-2.5 rounded-full border border-editorial-border text-sm focus:border-brand-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Delivery Address & Landmark *</label>
                <textarea
                  name="deliveryAddress"
                  required
                  rows={2}
                  value={formData.deliveryAddress}
                  onChange={handleChange}
                  placeholder="Street name, house/apartment number, closest popular landmark..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-editorial-border text-sm focus:border-brand-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Delivery Instructions (Optional)</label>
                <input
                  type="text"
                  name="deliveryNotes"
                  value={formData.deliveryNotes}
                  onChange={handleChange}
                  placeholder="e.g. Leave with security, call before arrival"
                  className="w-full px-4 py-2.5 rounded-full border border-editorial-border text-sm focus:border-brand-500 outline-none"
                />
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-editorial-border space-y-4">
              <h2 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                Payment Method & Verification
              </h2>

              <div className="space-y-4">
                {/* Mobile Money Direct Transfer */}
                <div
                  className={`p-5 rounded-2xl border-2 transition ${
                    formData.paymentMethod === 'manual_momo'
                      ? 'border-brand-600 bg-brand-50/30'
                      : 'border-editorial-border hover:border-gray-300 bg-white'
                  }`}
                >
                  <label className="flex items-start gap-3.5 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="manual_momo"
                      checked={formData.paymentMethod === 'manual_momo'}
                      onChange={handleChange}
                      className="mt-1 text-brand-600 focus:ring-brand-500"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-gray-900 flex items-center gap-2">
                          <Smartphone className="w-4 h-4 text-brand-600" />
                          Mobile Money Direct Transfer (MTN, Telecel, AT)
                        </span>
                        <span className="text-[11px] font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          Recommended
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 font-light">
                        Send payment directly to our store Mobile Money account and submit your Transaction ID below.
                      </p>
                    </div>
                  </label>

                  {formData.paymentMethod === 'manual_momo' && (
                    <div className="mt-4 pt-4 border-t border-brand-200/60 space-y-4">
                      {/* MoMo Tutorial / Instructions */}
                      <div className="p-4 rounded-xl bg-white border border-brand-200 space-y-3">
                        <h4 className="text-xs font-bold text-brand-900 flex items-center gap-1.5 uppercase tracking-wide">
                          📱 Payment Transfer Instructions
                        </h4>
                        <ol className="text-xs space-y-2 text-gray-700 font-medium">
                          <li className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-brand-600 text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">1</span>
                            <span>
                              Send total payment of <strong className="text-brand-600 font-extrabold">GH₵ {totalAmount.toFixed(2)}</strong> to Mobile Money Number: <strong className="text-gray-900 font-bold underline">0540572716</strong> (DS Beauty Care / Drucilla Allotey).
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-brand-600 text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">2</span>
                            <span>
                              Locate the <strong className="text-gray-900 font-bold">Transaction ID / Reference Number</strong> from your MoMo SMS receipt (e.g. 109823471829).
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-brand-600 text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">3</span>
                            <span>
                              Paste or type the Transaction ID in the box below before placing your order.
                            </span>
                          </li>
                        </ol>
                      </div>

                      {/* Transaction ID Input */}
                      <div>
                        <label className="block text-xs font-bold text-gray-800 mb-1">
                          MoMo Transaction ID / SMS Reference *
                        </label>
                        <input
                          type="text"
                          name="momoTransactionId"
                          required={formData.paymentMethod === 'manual_momo'}
                          value={formData.momoTransactionId || ''}
                          onChange={handleChange}
                          placeholder="e.g. 109823471829 or 98214300188"
                          className="w-full px-4 py-3 rounded-xl border border-brand-300 text-sm focus:border-brand-600 outline-none font-mono font-bold text-gray-900 bg-white"
                        />
                        <p className="text-[11px] text-gray-500 mt-1">
                          Our admin will verify this ID against our Mobile Money account to approve your order.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cash on Delivery (Accra Only) */}
                {isAccra && (
                  <label
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 cursor-pointer transition ${
                      formData.paymentMethod === 'cash_on_delivery'
                        ? 'border-brand-600 bg-brand-50/40'
                        : 'border-editorial-border hover:border-gray-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash_on_delivery"
                      checked={formData.paymentMethod === 'cash_on_delivery'}
                      onChange={handleChange}
                      className="mt-1 text-brand-600 focus:ring-brand-500"
                    />
                    <div className="flex-1">
                      <span className="font-bold text-sm text-gray-900 flex items-center gap-2">
                        <Truck className="w-4 h-4 text-brand-600" />
                        Pay on Delivery (Accra Only)
                      </span>
                      <p className="text-xs text-gray-500 mt-1 font-light">
                        Pay with cash or MoMo when your package arrives at your location.
                      </p>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Pay Button */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-editorial-border space-y-5 sticky top-24">
              <h2 className="font-serif text-xl font-bold text-gray-900 border-b border-editorial-border pb-3">
                Your Order ({items.length} items)
              </h2>

              <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center justify-between text-xs gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-editorial-sand/30 flex-shrink-0 border border-editorial-border">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                      </div>
                      <div className="truncate">
                        <p className="font-serif font-bold text-gray-800 truncate">{product.name}</p>
                        <p className="text-gray-400 font-light">Qty: {quantity}</p>
                      </div>
                    </div>
                    <span className="font-serif font-bold text-gray-900 whitespace-nowrap">
                      GH₵ {(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 pt-3 border-t border-editorial-border text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-serif font-bold text-gray-900">GH₵ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery ({formData.region})</span>
                  <span className="font-bold text-gray-900">
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-600 font-extrabold">FREE</span>
                    ) : (
                      `GH₵ ${deliveryFee.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="pt-3 border-t border-editorial-border flex justify-between text-base font-extrabold text-gray-900">
                  <span>Total Amount</span>
                  <span className="font-serif text-brand-600 text-2xl">GH₵ {totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Order...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Submit Order (GH₵ {totalAmount.toFixed(2)})</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-center space-y-1">
                <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5 font-light">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Manual MoMo Verification by DS Beauty Care</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
