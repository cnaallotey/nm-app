'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CheckCircle2, 
  Clock, 
  Package, 
  Truck, 
  CheckCheck, 
  Phone, 
  ArrowLeft, 
  Sparkles
} from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import confetti from 'canvas-confetti';

interface OrderTrackingClientProps {
  initialOrder: Order;
  isPaymentSim?: boolean;
}

export default function OrderTrackingClient({ initialOrder, isPaymentSim }: OrderTrackingClientProps) {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    if (order.paymentStatus === 'paid') {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E5007D', '#FF4DAB', '#D4AF37', '#10B981'],
        });
      } catch (e) {
        // ignore
      }
    }
  }, [order.paymentStatus]);

  const handleSimulatePayment = async () => {
    setSimulating(true);
    try {
      const res = await fetch('/api/payments/moolre/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'payment.success',
          order_id: order.id,
          order_number: order.orderNumber,
          reference: order.moolreReference || `DS-SIM-${Date.now().toString().slice(-4)}`,
          transaction_id: `tx_sim_${Date.now()}`,
          amount: order.totalAmount,
          currency: 'GHS',
          customer_phone: order.customer.phone,
          customer_name: order.customer.fullName,
          status: 'SUCCESS',
          payment_type: 'MOMO',
          network: order.customer.momoNetwork || 'MTN',
        }),
      });

      if (res.ok) {
        setOrder((prev) => ({
          ...prev,
          status: 'processing',
          paymentStatus: 'paid',
        }));
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#E5007D', '#10B981', '#F59E0B'],
        });
      }
    } catch (e) {
      console.error('Simulation error:', e);
    } finally {
      setSimulating(false);
    }
  };

  const steps: { label: string; status: OrderStatus; icon: any }[] = [
    { label: 'Order Placed', status: 'pending', icon: Clock },
    { label: 'Payment Confirmed', status: 'paid', icon: CheckCircle2 },
    { label: 'Processing & Packing', status: 'processing', icon: Package },
    { label: 'Dispatched / In Transit', status: 'shipped', icon: Truck },
    { label: 'Delivered', status: 'delivered', icon: CheckCheck },
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 0;
      case 'paid': return 1;
      case 'processing': return 2;
      case 'shipped': return 3;
      case 'delivered': return 4;
      default: return 0;
    }
  };

  const currentStep = getStepIndex(order.status);

  const txId = order.customer?.momoTransactionId || order.momoTransactionId;

  return (
    <div className="space-y-8">
      {/* Top Banner Status */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-editorial-border space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-editorial-border pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                Order Receipt
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase ${
                order.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {order.paymentStatus === 'paid' ? '✓ Payment Verified & Approved' : '○ Payment Pending Verification'}
              </span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-gray-900 mt-1">
              Order #{order.orderNumber}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5 font-light">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`https://wa.me/233540572716?text=${encodeURIComponent(
                `Hello DS Beauty Care, I'm inquiring about Order #${order.orderNumber}${txId ? ` (MoMo TxID: ${txId})` : ''}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200 transition flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp Store</span>
            </a>
          </div>
        </div>

        {/* MoMo Verification Notice Box */}
        {txId && (
          <div className={`p-4 rounded-2xl border ${
            order.paymentStatus === 'paid' ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900' : 'bg-amber-50/70 border-amber-200 text-amber-900'
          }`}>
            <div className="flex items-start gap-3">
              <Sparkles className={`w-5 h-5 flex-shrink-0 mt-0.5 ${order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'}`} />
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wide">
                  {order.paymentStatus === 'paid' ? 'Payment Confirmed by Merchant' : 'Payment Verification in Progress'}
                </h4>
                <p className="text-xs font-medium leading-relaxed">
                  {order.paymentStatus === 'paid' ? (
                    <>Your Mobile Money transfer (TxID: <strong className="font-mono font-bold">{txId}</strong>) has been verified and approved. Your order is being packed and dispatched.</>
                  ) : (
                    <>Our admin is verifying your submitted MoMo Transaction ID (<strong className="font-mono font-bold underline">{txId}</strong>) against our account statement. Once confirmed, your order status will be updated to Processing.</>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Status Stepper */}
        <div className="py-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isPassed = idx <= currentStep;
              const isCurrent = idx === currentStep;

              return (
                <div
                  key={step.label}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 transition ${
                    isCurrent
                      ? 'border-brand-500 bg-brand-50/50'
                      : isPassed
                      ? 'border-emerald-200 bg-emerald-50/40 text-emerald-800'
                      : 'border-editorial-border bg-editorial-sand/40 text-gray-400 opacity-60'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      isPassed ? 'bg-brand-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold leading-tight">{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Ordered Items Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-editorial-border space-y-4">
          <h3 className="font-serif text-lg font-bold text-gray-900 border-b border-editorial-border pb-3">
            Items in this Order
          </h3>

          <div className="divide-y divide-editorial-border/60">
            {order.items.map((item, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-editorial-sand/30 flex-shrink-0 border border-editorial-border">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-gray-900">{item.name}</h4>
                    <p className="text-gray-500 text-xs font-light">
                      GH₵ {item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-serif font-black text-gray-900">
                  GH₵ {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-editorial-border space-y-1.5 text-xs sm:text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-serif font-bold text-gray-900">GH₵ {order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee ({order.customer.region})</span>
              <span className="font-bold text-gray-900">
                {order.deliveryFee === 0 ? 'FREE' : `GH₵ ${order.deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="pt-2 border-t border-editorial-border flex justify-between text-base font-extrabold text-gray-900">
              <span>Total Paid / Due</span>
              <span className="font-serif text-brand-600 text-xl">GH₵ {order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Customer & Delivery Address info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-editorial-border space-y-4">
            <h3 className="font-serif text-lg font-bold text-gray-900 border-b border-editorial-border pb-3">
              Delivery Details
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Recipient:</span>
                <span className="font-bold text-gray-900">{order.customer.fullName}</span>
              </div>

              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Contact Phone:</span>
                <span className="font-bold text-gray-900">{order.customer.phone}</span>
              </div>

              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Delivery Address:</span>
                <span className="font-medium text-gray-800">{order.customer.deliveryAddress}, {order.customer.city}</span>
                <span className="block text-gray-500 font-medium">({order.customer.region})</span>
              </div>

              {order.customer.deliveryNotes && (
                <div className="p-2.5 rounded-xl bg-editorial-sand/40 border border-editorial-border">
                  <span className="text-[10px] font-bold text-gray-500 block">Notes:</span>
                  <span className="text-xs text-gray-700 italic">{order.customer.deliveryNotes}</span>
                </div>
              )}
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
