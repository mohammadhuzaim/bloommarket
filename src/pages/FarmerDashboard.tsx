import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  IndianRupee,
  CheckCircle2,
  Clock,
  FileSignature,
  TrendingUp,
  Edit3,
  Trash2,
  Truck,
  Sprout,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { useApp } from '../store/AppContext';
import { formatDate, formatINR } from '../lib/format';
import { BuybackOrder } from '../types';
import { StatCard } from '../components/StatCard';
import { OrderStatusBadge, PaymentStatusBadge, VerifiedBadge } from '../components/Badges';
import { AgreementModal } from '../components/AgreementModal';
import { EmptyState } from '../components/EmptyState';

export function FarmerDashboard() {
  const { state, currentUser, updateOrderStatus, deleteListing } = useApp();
  const [selectedOrder, setSelectedOrder] = useState<BuybackOrder | null>(null);

  const myListings = useMemo(
    () => (currentUser ? state.listings.filter((l) => l.farmerId === currentUser.id) : []),
    [state.listings, currentUser]
  );

  const myOrders = useMemo(
    () => (currentUser ? state.orders.filter((o) => o.farmerId === currentUser.id) : []),
    [state.orders, currentUser]
  );

  const pendingOrders = myOrders.filter((o) => o.status === 'Pending');
  const confirmedOrders = myOrders.filter(
    (o) => o.status === 'Accepted' || o.status === 'Confirmed' || o.status === 'Ready for Pickup' || o.status === 'Delivered'
  );
  const completedOrders = myOrders.filter((o) => o.status === 'Payment Completed');
  const totalSales = myOrders
    .filter((o) => o.status !== 'Cancelled' && o.status !== 'Pending')
    .reduce((sum, o) => sum + o.totalValue, 0);

  const priceComparisonData = useMemo(() => {
    return myOrders
      .filter((o) => o.status !== 'Cancelled')
      .slice(0, 6)
      .map((o) => ({
        name: o.crop.replace(' Varieties', '').replace('Medicinal & ', ''),
        Market: o.marketPriceAtAgreement,
        Buyback: o.agreedPricePerUnit,
      }));
  }, [myOrders]);

  const openReqs = state.requirements.filter((r) => r.status !== 'Fulfilled' && r.status !== 'Closed');

  if (!currentUser || currentUser.role !== 'farmer') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          icon={Sprout}
          title="Farmer Dashboard"
          description="Sign in with a Farmer demo account (e.g., Ravi Kumar – Shankarapura or Lakshmi – Shirva) to manage listings, requests and earnings."
          action={
            <Link to="/auth" className="btn-primary">
              Sign In as Farmer
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-mid">
              Farmer Dashboard
            </span>
            {currentUser.verified && <VerifiedBadge label="Association Verified" />}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Welcome, {currentUser.name}
          </h1>
          <p className="text-sm text-gray-600">
            {currentUser.farmName || `${currentUser.location} Farm`} • {currentUser.location}, Udupi
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/aggregation" className="btn-secondary">
            Join Cooperative Pool
          </Link>
          <Link to="/listings/new" className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Add Product Listing
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Confirmed Sales"
          value={formatINR(totalSales)}
          subtext="Sample demo earnings"
          icon={IndianRupee}
          tone="deep"
        />
        <StatCard
          label="Confirmed / Active"
          value={confirmedOrders.length}
          subtext="Buyback orders in progress"
          icon={FileSignature}
          tone="leaf"
        />
        <StatCard
          label="Pending Requests"
          value={pendingOrders.length}
          subtext="Awaiting your response"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="Completed Transactions"
          value={completedOrders.length}
          subtext="Payment completed (demo)"
          icon={CheckCircle2}
          tone="neutral"
        />
      </div>

      {/* Pending Buyer Requests Alert */}
      {pendingOrders.length > 0 && (
        <div className="card p-6 border-amber-200 bg-amber-50/40 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-extrabold text-brand-ink">
              Incoming Purchase Requests ({pendingOrders.length})
            </h2>
            <span className="badge bg-amber-100 text-amber-800">Action Needed</span>
          </div>
          <div className="space-y-3">
            {pendingOrders.map((o) => (
              <div
                key={o.id}
                className="rounded-xl bg-white border border-brand-border p-4 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="font-bold text-brand-ink">{o.productTitle}</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Buyer: <strong>{o.buyerCompany}</strong> • {o.quantity} {o.unit} @{' '}
                    <strong>{formatINR(o.agreedPricePerUnit)}/{o.unit}</strong> ({o.agreementType}) •
                    Total: <strong className="text-brand-deep">{formatINR(o.totalValue)}</strong>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateOrderStatus(o.id, 'Accepted')}
                    className="btn-primary !py-2 !px-3.5 !text-xs"
                  >
                    Accept &amp; Confirm
                  </button>
                  <button
                    onClick={() => updateOrderStatus(o.id, 'Cancelled', 'Declined by farmer.')}
                    className="btn-danger !py-2 !px-3.5 !text-xs"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Earnings & Price Comparison Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-brand-ink flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-brand-deep" />
                Market Rate vs. Buyback Price
              </h2>
              <p className="text-xs text-gray-500">
                Illustrative comparison (₹ per unit) showing protection above indicative mandi rates.
              </p>
            </div>
            <span className="badge bg-brand-cream border border-brand-border text-gray-600">
              Demo Data
            </span>
          </div>
          {priceComparisonData.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-sm text-gray-500">
              Confirm orders to view buyback vs. market price comparisons.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priceComparisonData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E1D4" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#4B5563' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#4B5563' }} />
                  <Tooltip formatter={(v: number) => formatINR(v)} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Market" fill="#CBD5E1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Buyback" fill="#14532D" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Open Buyback Opportunities */}
        <div className="lg:col-span-5 card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-brand-ink">Open Buyback Demands</h2>
            <Link to="/buyback" className="text-xs font-bold text-brand-deep hover:underline">
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {openReqs.slice(0, 3).map((r) => (
              <div key={r.id} className="rounded-xl bg-brand-cream/80 border border-brand-border p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge bg-white border border-brand-border text-brand-deep text-[10px]">
                    {r.crop}
                  </span>
                  <span className="text-sm font-extrabold text-brand-deep">
                    {formatINR(r.proposedPricePerUnit)}/{r.unit}
                  </span>
                </div>
                <p className="text-sm font-bold text-brand-ink mt-1">{r.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {r.buyerCompany} • Needs {r.quantityNeededKg - r.quantityCommittedKg} {r.unit} more
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* My Active Orders */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-brand-border flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-brand-ink">My Orders &amp; Agreements</h2>
          <Link to="/orders" className="text-xs font-bold text-brand-deep hover:underline">
            Full Tracking →
          </Link>
        </div>
        {myOrders.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">No orders yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-cream text-xs uppercase text-gray-500 border-b border-brand-border">
                <tr>
                  <th className="px-4 py-3 font-bold">Order</th>
                  <th className="px-4 py-3 font-bold">Buyer</th>
                  <th className="px-4 py-3 font-bold">Qty &amp; Value</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {myOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-brand-cream/40">
                    <td className="px-4 py-3">
                      <p className="font-bold text-brand-ink">{o.crop}</p>
                      <p className="text-[11px] font-mono text-gray-500">{o.agreementId}</p>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <p className="font-semibold text-brand-ink">{o.buyerCompany}</p>
                      <p className="text-gray-500">Due {formatDate(o.deliveryDate)}</p>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <p className="font-bold text-brand-deep">{formatINR(o.totalValue)}</p>
                      <p className="text-gray-500">{o.quantity} {o.unit}</p>
                    </td>
                    <td className="px-4 py-3 space-y-1">
                      <OrderStatusBadge status={o.status} />
                      <div><PaymentStatusBadge status={o.paymentStatus} /></div>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="btn-secondary !py-1.5 !px-3 !text-xs"
                      >
                        Agreement
                      </button>
                      {(o.status === 'Accepted' || o.status === 'Confirmed') && (
                        <button
                          onClick={() => updateOrderStatus(o.id, 'Ready for Pickup')}
                          className="btn-primary !py-1.5 !px-3 !text-xs"
                        >
                          <Truck className="h-3.5 w-3.5" />
                          Ready for Pickup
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

      {/* My Listings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-brand-ink">
            My Product Listings ({myListings.length})
          </h2>
          <Link to="/listings/new" className="text-xs font-bold text-brand-deep hover:underline">
            + Add Listing
          </Link>
        </div>
        {myListings.length === 0 ? (
          <EmptyState
            icon={Sprout}
            title="No listings yet"
            description="Publish your first flower batch to receive direct offers from wholesalers and exporters."
            action={
              <Link to="/listings/new" className="btn-primary">
                Add Product Listing
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myListings.map((l) => (
              <div key={l.id} className="card overflow-hidden flex flex-col">
                <div className="flex gap-3 p-4">
                  <img
                    src={l.imageUrl}
                    alt={l.title}
                    className="h-16 w-20 rounded-xl object-cover border border-brand-border shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase text-brand-mid">{l.crop}</p>
                    <h3 className="text-sm font-bold text-brand-ink truncate">{l.title}</h3>
                    <p className="text-xs text-gray-600 mt-0.5">
                      <strong>{l.quantityKg}</strong> {l.unit} •{' '}
                      <strong className="text-brand-deep">{formatINR(l.expectedPricePerUnit)}/{l.unit}</strong>
                    </p>
                    <span className="badge bg-brand-cream border border-brand-border text-[10px] mt-1">
                      {l.availability}
                    </span>
                  </div>
                </div>
                <div className="px-4 py-2.5 bg-brand-cream/60 border-t border-brand-border flex items-center justify-between text-xs">
                  <Link to={`/marketplace/${l.id}`} className="font-bold text-brand-deep hover:underline">
                    View
                  </Link>
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/listings/${l.id}/edit`}
                      className="inline-flex items-center gap-1 font-semibold text-gray-600 hover:text-brand-deep"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteListing(l.id)}
                      className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedOrder && (
        <AgreementModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}
