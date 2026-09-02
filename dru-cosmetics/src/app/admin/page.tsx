import React from 'react';
import Link from 'next/link';
import { getStoreStats, getAllOrders, getAllTransactions } from '@/lib/orders/service';
import { getAllProducts } from '@/lib/products/service';
import { 
  DollarSign, 
  ShoppingBag, 
  Clock, 
  Package, 
  TrendingUp, 
  ArrowRight, 
  Plus,
  ShieldCheck
} from 'lucide-react';

export const revalidate = 0; // dynamic

export default async function AdminDashboardPage() {
  const stats = await getStoreStats();
  const orders = await getAllOrders();
  const recentOrders = orders.slice(0, 5);
  const products = await getAllProducts();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Store Overview</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Real-time analytics, order fulfillment, and product catalog metrics for DS Beauty Care.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Products</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Revenue */}
        <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
            <span>Total Revenue</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-gray-900">
            GH₵ {stats.totalRevenue.toFixed(2)}
          </p>
          <span className="text-[11px] font-semibold text-emerald-600 block">
            Via Moolre MoMo & Card
          </span>
        </div>

        {/* Total Orders */}
        <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
            <span>Total Orders</span>
            <div className="p-2 rounded-xl bg-brand-50 text-brand-600">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-gray-900">
            {stats.totalOrders}
          </p>
          <span className="text-[11px] font-semibold text-brand-600 block">
            {stats.paidOrders} successfully paid
          </span>
        </div>

        {/* Pending Orders */}
        <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
            <span>Pending Orders</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-gray-900">
            {stats.pendingOrders}
          </p>
          <span className="text-[11px] font-semibold text-amber-600 block">
            Needs review / payment
          </span>
        </div>

        {/* Active Products */}
        <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
            <span>Catalog Items</span>
            <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-gray-900">
            {products.length}
          </p>
          <span className="text-[11px] font-semibold text-purple-600 block">
            Active in storefront
          </span>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-gray-900">Recent Customer Orders</h2>
            <p className="text-xs text-gray-500">Live order stream and fulfillment statuses.</p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-y border-gray-100">
              <tr>
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Region</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Payment</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/80 transition">
                  <td className="py-3.5 px-4 font-extrabold text-gray-900">
                    {order.orderNumber}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-gray-800">
                    <div>{order.customer.fullName}</div>
                    <div className="text-[10px] text-gray-400">{order.customer.phone}</div>
                  </td>
                  <td className="py-3.5 px-4 text-gray-600">
                    {order.customer.region}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-gray-900">
                    GH₵ {order.totalAmount.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      order.paymentStatus === 'paid'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-brand-50 text-brand-700">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      href={`/orders/${order.id}`}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-brand-50 hover:text-brand-600 text-gray-700 font-bold transition inline-block"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
