import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Store,
  TrendingUp,
  IndianRupee,
  CheckCircle2,
  XCircle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../store/AppContext';
import { CROP_CATEGORIES, formatDateTime, formatINR } from '../lib/format';
import { CropCategory, DemandAlert } from '../types';
import { StatCard } from '../components/StatCard';
import { IndicativeBadge, OrderStatusBadge, VerifiedBadge } from '../components/Badges';
import { EmptyState } from '../components/EmptyState';

export function AdminDashboard() {
  const {
    state,
    currentUser,
    toggleUserVerified,
    toggleUserActive,
    approveListing,
    updateMarketPrice,
    addDemandAlert,
    deleteDemandAlert,
  } = useApp();

  const [tab, setTab] = useState<'overview' | 'users' | 'listings' | 'prices' | 'demand' | 'orders'>('overview');
  const [priceDrafts, setPriceDrafts] = useState<Record<string, number>>({});

  // Demand alert form
  const [alertTitle, setAlertTitle] = useState('');
  const [alertCrop, setAlertCrop] = useState<CropCategory>('Udupi Mallige');
  const [alertEvent, setAlertEvent] = useState('');
  const [alertPeriod, setAlertPeriod] = useState('Next 14 days');
  const [alertSpike, setAlertSpike] = useState(30);
  const [alertPriority, setAlertPriority] = useState<DemandAlert['priority']>('High');
  const [alertRec, setAlertRec] = useState('');

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          icon={ShieldCheck}
          title="Admin / Farmer Association Access"
          description="Sign in as Udupi Mallige Growers Association (Demo Admin) to verify farmers, approve listings, publish daily prices, and view analytics."
          action={
            <Link to="/auth" className="btn-primary">
              Sign In as Admin
            </Link>
          }
        />
      </div>
    );
  }

  const farmers = state.users.filter((u) => u.role === 'farmer');
  const verifiedFarmers = farmers.filter((u) => u.verified).length;
  const gmv = state.orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((s, o) => s + o.totalValue, 0);

  const supplyByCrop = CROP_CATEGORIES.map((crop) => ({
    crop: crop.replace(' Varieties', '').replace('Medicinal & ', ''),
    Supply: state.listings.filter((l) => l.crop === crop).reduce((s, l) => s + l.quantityKg, 0),
    Demand: state.requirements
      .filter((r) => r.crop === crop)
      .reduce((s, r) => s + r.quantityNeededKg, 0),
  }));

  const handlePublishAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertTitle.trim() || !alertEvent.trim() || !alertRec.trim()) return;
    addDemandAlert({
      title: alertTitle.trim(),
      crop: alertCrop,
      event: alertEvent.trim(),
      period: alertPeriod,
      expectedSpikePct: alertSpike,
      priority: alertPriority,
      recommendation: alertRec.trim(),
    });
    setAlertTitle('');
    setAlertEvent('');
    setAlertRec('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-mid">
          Admin &amp; Farmer Association Portal
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
          {currentUser.name}
        </h1>
        <p className="text-sm text-gray-600">
          Governance, verification, daily mandi price publishing, and supply/demand monitoring (Demo Mode).
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Registered Farmers" value={farmers.length} subtext={`${verifiedFarmers} verified`} icon={Users} tone="deep" />
        <StatCard label="Active Listings" value={state.listings.length} subtext="Across Udupi villages" icon={Store} tone="leaf" />
        <StatCard label="Platform GMV (Demo)" value={formatINR(gmv)} subtext={`${state.orders.length} total orders`} icon={IndianRupee} tone="amber" />
        <StatCard label="Verified Prices" value={`${state.marketPrices.filter((p) => p.verifiedByAdmin).length}/${state.marketPrices.length}`} subtext="Admin-verified crops" icon={TrendingUp} tone="neutral" />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-brand-border pb-3">
        {[
          { key: 'overview', label: 'Analytics' },
          { key: 'users', label: `Users (${state.users.length - 1})` },
          { key: 'listings', label: `Listings (${state.listings.length})` },
          { key: 'prices', label: 'Daily Prices' },
          { key: 'demand', label: 'Demand Alerts' },
          { key: 'orders', label: `Orders (${state.orders.length})` },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              tab === t.key
                ? 'bg-brand-deep text-white shadow-soft'
                : 'bg-white border border-brand-border text-gray-600 hover:text-brand-deep'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview Analytics */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 card p-6 space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-brand-ink">Supply vs. Open Buyback Demand</h2>
              <p className="text-xs text-gray-500">Illustrative units listed vs. buyer requirement volumes.</p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={supplyByCrop}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E1D4" />
                  <XAxis dataKey="crop" tick={{ fontSize: 11, fill: '#4B5563' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#4B5563' }} />
                  <Tooltip />
                  <Bar dataKey="Supply" fill="#22C55E" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="Demand" fill="#14532D" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 card p-6 space-y-3">
            <h2 className="text-lg font-extrabold text-brand-ink">Contact Inquiries (Demo Inbox)</h2>
            {state.inquiries.length === 0 ? (
              <p className="text-xs text-gray-500 py-8 text-center">
                No contact inquiries submitted yet. Submit the form on About &amp; Contact to test.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-64 overflow-y-auto">
                {state.inquiries.map((inq) => (
                  <div key={inq.id} className="rounded-xl bg-brand-cream p-3 border border-brand-border text-xs">
                    <p className="font-bold text-brand-ink">{inq.name} <span className="font-normal text-gray-500">({inq.role})</span></p>
                    <p className="text-gray-600 mt-0.5">{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* User Management */}
      {tab === 'users' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-cream text-xs uppercase text-gray-500 border-b border-brand-border">
                <tr>
                  <th className="px-4 py-3 font-bold">User</th>
                  <th className="px-4 py-3 font-bold">Role &amp; Location</th>
                  <th className="px-4 py-3 font-bold">Verification</th>
                  <th className="px-4 py-3 font-bold">Account Status</th>
                  <th className="px-4 py-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {state.users
                  .filter((u) => u.role !== 'admin')
                  .map((u) => (
                    <tr key={u.id} className="hover:bg-brand-cream/40">
                      <td className="px-4 py-3">
                        <p className="font-bold text-brand-ink">{u.companyName || u.name}</p>
                        <p className="text-xs text-gray-500">{u.email}</p>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <span className="uppercase font-bold text-brand-deep">{u.role}</span>
                        <p className="text-gray-500">{u.location}</p>
                      </td>
                      <td className="px-4 py-3">
                        {u.verified ? <VerifiedBadge label="Verified" /> : <IndicativeBadge label="Unverified" />}
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        <span className={u.active ? 'text-emerald-700' : 'text-red-600'}>
                          {u.active ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => toggleUserVerified(u.id)}
                          className="btn-secondary !py-1.5 !px-3 !text-xs"
                        >
                          {u.verified ? 'Revoke Verify' : 'Verify Account'}
                        </button>
                        <button
                          onClick={() => toggleUserActive(u.id)}
                          className="btn-danger !py-1.5 !px-3 !text-xs"
                        >
                          {u.active ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Listing Approvals */}
      {tab === 'listings' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-cream text-xs uppercase text-gray-500 border-b border-brand-border">
                <tr>
                  <th className="px-4 py-3 font-bold">Listing</th>
                  <th className="px-4 py-3 font-bold">Farmer</th>
                  <th className="px-4 py-3 font-bold">Qty &amp; Price</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {state.listings.map((l) => (
                  <tr key={l.id} className="hover:bg-brand-cream/40">
                    <td className="px-4 py-3">
                      <p className="font-bold text-brand-ink">{l.title}</p>
                      <p className="text-xs text-gray-500">{l.crop} • {l.qualityGrade}</p>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <p className="font-semibold text-brand-ink">{l.farmerName}</p>
                      <p className="text-gray-500">{l.location}</p>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <strong>{l.quantityKg} {l.unit}</strong> @ {formatINR(l.expectedPricePerUnit)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge bg-brand-cream border border-brand-border text-brand-ink">
                        {l.availability}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => approveListing(l.id, true)}
                        className="btn-primary !py-1.5 !px-3 !text-xs"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => approveListing(l.id, false, 'Flagged by association admin.')}
                        className="btn-danger !py-1.5 !px-3 !text-xs"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Daily Market Prices Editor */}
      {tab === 'prices' && (
        <div className="card p-6 space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-brand-ink">Manage Daily Market Prices</h2>
            <p className="text-xs text-gray-500">
              Updates immediately reflect across the Landing Page, Live Market Prices dashboard, and trend charts.
            </p>
          </div>
          <div className="divide-y divide-brand-border">
            {state.marketPrices.map((p) => {
              const draftVal = priceDrafts[p.id] ?? p.currentPrice;
              return (
                <div
                  key={p.id}
                  className="py-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-brand-ink">{p.crop}</h3>
                      {p.verifiedByAdmin ? <VerifiedBadge label="Verified" /> : <IndicativeBadge label="Indicative" />}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {p.marketLocation} • Prev: {formatINR(p.previousPrice)}/{p.unit} • Updated {formatDateTime(p.lastUpdated)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      className="input-field !w-28 !py-1.5"
                      value={draftVal}
                      onChange={(e) =>
                        setPriceDrafts((prev) => ({ ...prev, [p.id]: Number(e.target.value) }))
                      }
                    />
                    <button
                      onClick={() => updateMarketPrice(p.id, draftVal, true)}
                      className="btn-primary !py-1.5 !px-3.5 !text-xs"
                    >
                      Save &amp; Verify
                    </button>
                    <button
                      onClick={() => updateMarketPrice(p.id, draftVal, false)}
                      className="btn-secondary !py-1.5 !px-3.5 !text-xs"
                    >
                      Save Indicative
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Demand Alerts Publisher */}
      {tab === 'demand' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handlePublishAlert} className="lg:col-span-5 card p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-brand-ink flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-deep" />
              Publish Demand Alert
            </h2>
            <div>
              <label className="label-field">Alert Title *</label>
              <input type="text" className="input-field" value={alertTitle} onChange={(e) => setAlertTitle(e.target.value)} placeholder="e.g. Varalakshmi Festival Rush" required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-field">Crop</label>
                <select className="input-field" value={alertCrop} onChange={(e) => setAlertCrop(e.target.value as CropCategory)}>
                  {CROP_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label-field">Priority</label>
                <select className="input-field" value={alertPriority} onChange={(e) => setAlertPriority(e.target.value as DemandAlert['priority'])}>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-field">Festival / Driver *</label>
                <input type="text" className="input-field" value={alertEvent} onChange={(e) => setAlertEvent(e.target.value)} placeholder="Wedding / Puja" required />
              </div>
              <div>
                <label className="label-field">Expected Spike (%)</label>
                <input type="number" min={5} max={200} className="input-field" value={alertSpike} onChange={(e) => setAlertSpike(Number(e.target.value))} required />
              </div>
            </div>
            <div>
              <label className="label-field">Period</label>
              <input type="text" className="input-field" value={alertPeriod} onChange={(e) => setAlertPeriod(e.target.value)} />
            </div>
            <div>
              <label className="label-field">Farmer Recommendation *</label>
              <textarea rows={2} className="input-field" value={alertRec} onChange={(e) => setAlertRec(e.target.value)} placeholder="Actionable advice for growers..." required />
            </div>
            <button type="submit" className="btn-primary w-full">Publish to Demand Insights</button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {state.demandAlerts.map((a) => (
              <div key={a.id} className="card p-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="badge bg-brand-soft text-brand-deep">{a.crop}</span>
                    <span className="badge bg-amber-50 text-amber-800 border border-amber-200">
                      +{a.expectedSpikePct}% expected
                    </span>
                    <span className="text-xs font-semibold text-gray-500">{a.priority}</span>
                  </div>
                  <h3 className="font-bold text-brand-ink mt-1">{a.title}</h3>
                  <p className="text-xs text-gray-500">{a.event} • {a.period}</p>
                  <p className="text-xs text-gray-700 mt-2">{a.recommendation}</p>
                </div>
                <button
                  onClick={() => deleteDemandAlert(a.id)}
                  className="text-gray-400 hover:text-red-600 p-1"
                  aria-label="Delete alert"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Monitor */}
      {tab === 'orders' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-cream text-xs uppercase text-gray-500 border-b border-brand-border">
                <tr>
                  <th className="px-4 py-3 font-bold">Order ID</th>
                  <th className="px-4 py-3 font-bold">Crop</th>
                  <th className="px-4 py-3 font-bold">Farmer</th>
                  <th className="px-4 py-3 font-bold">Buyer</th>
                  <th className="px-4 py-3 font-bold">Total</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {state.orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-brand-deep">{o.id}</td>
                    <td className="px-4 py-3 text-xs font-semibold">{o.crop}</td>
                    <td className="px-4 py-3 text-xs">{o.farmerName} ({o.farmerLocation})</td>
                    <td className="px-4 py-3 text-xs">{o.buyerCompany}</td>
                    <td className="px-4 py-3 text-xs font-bold text-brand-deep">{formatINR(o.totalValue)}</td>
                    <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
