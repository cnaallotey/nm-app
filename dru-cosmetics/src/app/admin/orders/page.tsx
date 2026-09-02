import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Phone, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import { getAllOrders, updateOrderStatus } from '@/lib/orders/service';

const INITIAL_ADMIN_ORDERS: Order[] = [
  {
    id: 'ord-1000',
    orderNumber: 'DS-2026-1000',
    customer: {
      fullName: 'Abena Serwaa',
      phone: '0540123987',
      email: 'abena.serwaa@gmail.com',
      deliveryAddress: 'Block C, Cantonment Apartments',
      city: 'Accra',
      region: 'Greater Accra',
      deliveryNotes: 'Call me when near the main gate',
      paymentMethod: 'manual_momo',
      momoNetwork: 'MTN',
      momoTransactionId: '109823471829',
    },
    items: [
      {
        productId: 'ds-vitamin-c-serum',
        name: 'Dr. Rashel Vitamin C Radiant Brightening Face Serum',
        price: 95,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1608248597359-54bc0eef06eb?w=800&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 190,
    deliveryFee: 25,
    totalAmount: 215,
    currency: 'GHS',
    status: 'pending',
    paymentStatus: 'unpaid',
    paymentMethod: 'manual_momo',
    momoTransactionId: '109823471829',
    createdAt: new Date(Date.now() - 3600000 * 1).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
  },
  {
    id: 'ord-1001',
    orderNumber: 'DS-2026-1001',
    customer: {
      fullName: 'Nana Ama Poku',
      phone: '0244123456',
      email: 'nana.poku@gmail.com',
      deliveryAddress: 'House No. 14, East Legon Hills',
      city: 'Accra',
      region: 'Greater Accra',
      deliveryNotes: 'Please call when arriving at the security gate',
      paymentMethod: 'manual_momo',
      momoNetwork: 'MTN',
      momoTransactionId: '98214300188',
    },
    items: [
      {
        productId: 'ds-5in1-massager',
        name: '5-in-1 Multifunctional Facial Massager & Cleanser',
        price: 150,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
      },
      {
        productId: 'ds-vitamin-c-serum',
        name: 'Dr. Rashel Vitamin C Radiant Brightening Face Serum',
        price: 95,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608248597359-54bc0eef06eb?w=800&auto=format&fit=crop&q=80',
      },
    ],
    subtotal: 245,
    deliveryFee: 25,
    totalAmount: 270,
    currency: 'GHS',
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'manual_momo',
    momoTransactionId: '98214300188',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
  },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ADMIN_ORDERS);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadOrders() {
      try {
        const fetchedOrders = await getAllOrders();
        if (fetchedOrders && fetchedOrders.length > 0) {
          setOrders(fetchedOrders);
        }
      } catch (err) {
        console.warn('Failed to fetch live orders:', err);
      }
    }
    loadOrders();
  }, []);

  const filteredOrders = orders.filter((o) => {
    const txId = o.customer?.momoTransactionId || o.momoTransactionId || '';
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.phone.includes(searchQuery) ||
      txId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleUpdateStatus = async (id: string, newStatus: OrderStatus, paymentStatus?: 'unpaid' | 'paid') => {
    await updateOrderStatus(id, newStatus, paymentStatus);
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id || o.orderNumber === id
          ? {
              ...o,
              status: newStatus,
              ...(paymentStatus ? { paymentStatus } : {}),
              updatedAt: new Date().toISOString(),
            }
          : o
      )
    );
  };

  const handleApprovePayment = async (order: Order) => {
    await handleUpdateStatus(order.id, 'processing', 'paid');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Orders & Manual MoMo Verification</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Verify submitted Mobile Money Transaction IDs against your MoMo account and approve customer orders.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by order #, name, phone, TxID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-gray-200 focus:border-brand-500 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['all', 'pending', 'paid', 'processing', 'shipped', 'delivered'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize whitespace-nowrap transition ${
                statusFilter === status
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Submitted MoMo TxID</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Status Stepper</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map((order) => {
                const txId = order.customer?.momoTransactionId || order.momoTransactionId;
                const isPaid = order.paymentStatus === 'paid';

                return (
                  <tr key={order.id} className="hover:bg-gray-50/70 transition">
                    <td className="py-3.5 px-4 font-black text-gray-900 whitespace-nowrap">
                      {order.orderNumber}
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 text-[11px] whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-gray-900">{order.customer.fullName}</div>
                      <a
                        href={`https://wa.me/233${order.customer.phone.replace(/^0/, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-emerald-600 hover:underline flex items-center gap-1 font-semibold"
                      >
                        <Phone className="w-3 h-3" /> {order.customer.phone}
                      </a>
                    </td>
                    <td className="py-3.5 px-4">
                      {txId ? (
                        <div className="font-mono font-bold text-brand-700 bg-brand-50/80 border border-brand-200 px-2.5 py-1 rounded-lg inline-block">
                          {txId}
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">None provided</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-black text-gray-900 whitespace-nowrap">
                      GH₵ {order.totalAmount.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {isPaid ? '✓ Paid' : '○ Pending'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={order.status}
                        onChange={(e: any) => handleUpdateStatus(order.id, e.target.value)}
                        className="px-2.5 py-1 text-[11px] font-bold rounded-lg border border-gray-200 bg-white focus:border-brand-500 outline-none capitalize"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      {!isPaid && (
                        <button
                          onClick={() => handleApprovePayment(order)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] transition inline-flex items-center gap-1 shadow-sm"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Approve Payment</span>
                        </button>
                      )}
                      <Link
                        href={`/orders/${order.id}`}
                        target="_blank"
                        className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-600 text-gray-700 font-bold text-[11px] transition inline-flex items-center gap-1"
                      >
                        <span>Receipt</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
