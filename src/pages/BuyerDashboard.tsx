import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  FileSignature,
  CheckCircle2,
  IndianRupee,
  PlusCircle,
  Store,
  Truck,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { formatDate, formatINR } from '../lib/format';
import { BuybackOrder } from '../types';
import { StatCard } from '../components/StatCard';
import { OrderStatusBadge, PaymentStatusBadge, VerifiedBadge } from '../components/Badges';
import { AgreementModal } from '../components/AgreementModal';
import { EmptyState } from '../components/EmptyState';

export function BuyerDashboard() {
  const { state, currentUser, updateOrderStatus, updatePaymentStatus } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<BuybackOrder | null>(null);

  const myOrders = useMemo(
    () => (currentUser ? state.orders.filter((o) => o.buyerId === currentUser.id) : []),
    [state.orders, currentUser]
  );

  const myRequirements = useMemo(
    () => (currentUser ? state.requirements.filter((r) => r.buyerId === currentUser.id) : []),
    [state.requirements, currentUser]
  );

  const activeCount = myOrders.filter(
    (o) => o.status !== 'Payment Completed' && o.status !== 'Cancelled'
  ).length;
  const completedCount = myOrders.filter((o) => o.status === 'Payment Completed').length;
  const totalSpend = myOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((s, o) => s + o.totalValue, 0);

  if (!currentUser || currentUser.role !== 'buyer') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Buyer / Exporter Dashboard"
          description="Sign in with a Buyer demo account (e.g., Mangalore Flower Traders or Gulf Floral Exports) to manage orders and buyback contracts."
          action={
            <Link to="/auth" className="btn-primary">
              Sign In as Buyer
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-mid">
              Buyer / Exporter Dashboard
            </span>
            {currentUser.verified && <VerifiedBadge label={currentUser.buyerType || 'Verified Buyer'} />}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            {currentUser.companyName || currentUser.name}
          </h1>
          <p className="text-sm text-gray-600">
            Contact: {currentUser.name} • {currentUser.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/marketplace" className="btn-secondary">
            <Store className="h-4 w-4" />
            Browse Marketplace
          </Link>
          <Link to="/buyback" className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Publish Buyback Requirement
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Committed Procurement"
          value={formatINR(totalSpend)}
          subtext="Sample order value"
          icon={IndianRupee}
          tone="deep"
        />
        <StatCard
          label="Active Orders"
          value={activeCount}
          subtext="Pending to delivery"
          icon={Truck}
          tone="amber"
        />
        <StatCard
          label="Published Requirements"
          value={myRequirements.length}
          subtext="Open buyback contracts"
          icon={FileSignature}
          tone="leaf"
        />
        <StatCard
          label="Completed Deals"
          value={completedCount}
          subtext="Settled (demo)"
          icon={CheckCircle2}
          tone="neutral"
        />
      </div>

      {/* Orders Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-brand-border flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-brand-ink">Purchase Orders &amp; Buyback Agreements</h2>
          <Link to="/orders" className="text-xs font-bold text-brand-deep hover:underline">
            Full Tracking →
          </Link>
        </div>
        {myOrders.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-gray-500">You have not placed any purchase orders yet.</p>
            <Link to="/marketplace" className="btn-primary">
              Explore Fresh Produce
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-cream text-xs uppercase text-gray-500 border-b border-brand-border">
                <tr>
                  <th className="px-4 py-3 font-bold">Order / Agreement</th>
                  <th className="px-4 py-3 font-bold">Farmer &amp; Origin</th>
                  <th className="px-4 py-3 font-bold">Qty &amp; Value</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {myOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-brand-cream/40">
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-brand-ink">{o.productTitle}</p>
                      <p className="text-[11px] font-mono text-gray-500">{o.agreementId}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-semibold text-brand-ink">{o.farmerName}</p>
                      <p className="text-gray-500">{o.farmerLocation}</p>
                      {o.status !== 'Pending' && o.status !== 'Cancelled' && (
                        <p className="text-brand-deep font-medium">{o.farmerPhone}</p>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-bold text-brand-deep">{formatINR(o.totalValue)}</p>
                      <p className="text-gray-500">
                        {o.quantity} {o.unit} @ {formatINR(o.agreedPricePerUnit)}
                      </p>
                      <p className="text-gray-400">Due {formatDate(o.deliveryDate)}</p>
                    </td>
                    <td className="px-4 py-3.5 space-y-1">
                      <OrderStatusBadge status={o.status} />
                      <div><PaymentStatusBadge status={o.paymentStatus} /></div>
                    </td>
                    <td className="px-4 py-3.5 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="btn-secondary !py-1.5 !px-3 !text-xs"
                      >
                        Agreement
                      </button>
                      {o.status === 'Ready for Pickup' && (
                        <button
                          onClick={() => updateOrderStatus(o.id, 'Delivered')}
                          className="btn-leaf !py-1.5 !px-3 !text-xs"
                        >
                          Confirm Delivery
                        </button>
                      )}
                      {o.status === 'Delivered' && o.paymentStatus !== 'Paid (Demo)' && (
                        <button
                          onClick={() => updatePaymentStatus(o.id, 'Paid (Demo)')}
                          className="btn-primary !py-1.5 !px-3 !text-xs"
                        >
                          Complete Payment
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* My Published Bulk Requirements */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-brand-ink">
            My Bulk Buyback Requirements ({myRequirements.length})
          </h2>
          <Link to="/buyback" className="text-xs font-bold text-brand-deep hover:underline">
            Manage in Buyback Hub →
          </Link>
        </div>
        {myRequirements.length === 0 ? (
          <div className="card p-6 text-sm text-gray-500">
            No bulk requirements posted yet. Use "Publish Buyback Requirement" to invite farmers across Udupi.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myRequirements.map((r) => {
              const pct = Math.min(100, Math.round((r.quantityCommittedKg / r.quantityNeededKg) * 100));
              return (
                <div key={r.id} className="card p-5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge bg-brand-soft text-brand-deep">{r.crop}</span>
                    <span className="text-sm font-extrabold text-brand-deep">
                      {formatINR(r.proposedPricePerUnit)}/{r.unit}
                    </span>
                  </div>
                  <h3 className="font-bold text-brand-ink">{r.title}</h3>
                  <div className="h-2 rounded-full bg-brand-creamDark overflow-hidden">
                    <div className="h-full bg-brand-leaf" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-xs text-gray-600">
                    {r.quantityCommittedKg} / {r.quantityNeededKg} {r.unit} committed ({pct}%) • Delivery{' '}
                    {formatDate(r.deliveryDate)}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedOrder && (
        <AgreementModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}
