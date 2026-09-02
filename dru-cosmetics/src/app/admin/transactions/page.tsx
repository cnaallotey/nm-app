import React from 'react';
import { getAllTransactions } from '@/lib/orders/service';
import { ShieldCheck, Receipt, ArrowDownRight, Smartphone, CreditCard } from 'lucide-react';

export const revalidate = 0;

export default async function AdminTransactionsPage() {
  const transactions = await getAllTransactions();
  const totalVolume = transactions
    .filter((t) => t.status === 'SUCCESS')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Moolre Transactions Ledger</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Reconciled payments, Mobile Money webhooks, and gateway authorization logs.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase text-gray-400 block">Total Settled Volume</span>
            <span className="text-lg font-black text-gray-900">GH₵ {totalVolume.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="py-3.5 px-4">Transaction ID</th>
                <th className="py-3.5 px-4">Moolre Ref</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Channel / Network</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-gray-900">
                    {tx.moolreTxId}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-500 text-[11px]">
                    {tx.moolreReference}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-gray-800">{tx.customerName}</div>
                    <div className="text-[10px] text-gray-400">{tx.customerPhone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 font-semibold text-gray-700">
                      {tx.channel === 'MOBILE_MONEY' ? (
                        <Smartphone className="w-3.5 h-3.5 text-brand-600" />
                      ) : (
                        <CreditCard className="w-3.5 h-3.5 text-purple-600" />
                      )}
                      <span>{tx.network ? `${tx.network} MoMo` : tx.channel}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-black text-gray-900">
                    GH₵ {tx.amount.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-700">
                      ✓ {tx.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right text-gray-500 text-[11px]">
                    {new Date(tx.createdAt).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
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
