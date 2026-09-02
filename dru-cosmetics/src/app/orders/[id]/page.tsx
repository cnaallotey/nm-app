import React from 'react';
import { getOrderById } from '@/lib/orders/service';
import OrderTrackingClient from './OrderTrackingClient';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function OrderPage({ params, searchParams }: Props) {
  const { id } = await params;
  const resolvedSearchParams = await searchParams;
  const isPaymentSim = Boolean(resolvedSearchParams.payment_sim);

  const order = await getOrderById(id);

  if (!order) {
    return (
      <div className="py-20 max-w-xl mx-auto px-4 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Order Not Found</h1>
        <p className="text-xs text-gray-500 mt-2">
          We could not find an order with identifier &ldquo;{id}&rdquo;.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-brand-600 text-white font-bold text-xs shadow"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <OrderTrackingClient initialOrder={order} isPaymentSim={isPaymentSim} />
    </div>
  );
}
