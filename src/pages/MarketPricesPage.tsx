import React, { useState } from 'react';
import { TrendingUp, TrendingDown, MapPin, Clock } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../store/AppContext';
import { formatDateTime, formatINR, pctChange } from '../lib/format';
import { IndicativeBadge, PrototypeNotice, VerifiedBadge } from '../components/Badges';

export function MarketPricesPage() {
  const { state } = useApp();
  const [selectedId, setSelectedId] = useState(state.marketPrices[0]?.id ?? '');
  const selected = state.marketPrices.find((p) => p.id === selectedId) ?? state.marketPrices[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
          Live Market Price Dashboard
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
          Daily Floriculture Prices — Udupi Ecosystem
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Track current vs. previous mandi prices, percentage shifts, and 7-day trendlines across key flower categories.
        </p>
      </div>

      <PrototypeNotice
        title="Indicative Prototype Prices"
        text="All prices below are illustrative sample figures for SIP demonstration. Rows marked Verified have been confirmed by the demo Udupi Mallige Growers Association admin inside this app; all others are indicative."
      />

      {/* Price Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {state.marketPrices.map((p) => {
          const chg = pctChange(p.currentPrice, p.previousPrice);
          const up = chg >= 0;
          const active = selected?.id === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              className={`card p-5 text-left transition-all ${
                active ? 'border-brand-deep ring-2 ring-brand-leaf/40 shadow-card' : 'hover:border-brand-deep/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-brand-ink">{p.crop}</h2>
                  <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-gray-400" />
                    {p.marketLocation}
                  </p>
                </div>
                {p.verifiedByAdmin ? <VerifiedBadge label="Verified" /> : <IndicativeBadge label="Indicative" />}
              </div>

              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] text-gray-400 font-semibold uppercase">Current Price</p>
                  <p className="text-2xl font-extrabold text-brand-deep">
                    {formatINR(p.currentPrice)}
                    <span className="text-xs font-medium text-gray-500"> / {p.unit}</span>
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`badge ${
                      up ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                    {up ? '+' : ''}
                    {chg}%
                  </span>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Prev: {formatINR(p.previousPrice)}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-brand-border/70 flex items-center justify-between text-[11px] text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDateTime(p.lastUpdated)}
                </span>
                <span className="font-semibold text-brand-deep">Demand: {p.demandLevel}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Crop 7-Day Trend Chart */}
      {selected && (
        <div className="card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
                7-Day Indicative Price Trend
              </p>
              <h2 className="text-xl font-extrabold text-brand-ink">
                {selected.crop} (₹ per {selected.unit})
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {selected.verifiedByAdmin ? (
                <VerifiedBadge label={`Verified by ${selected.verifiedBy || 'Admin'}`} />
              ) : (
                <IndicativeBadge label="Indicative Prototype Estimate" />
              )}
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={selected.history} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#14532D" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E1D4" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#4B5563' }} />
                <YAxis tick={{ fontSize: 12, fill: '#4B5563' }} domain={['auto', 'auto']} />
                <Tooltip formatter={(val: number) => [formatINR(val), `Price / ${selected.unit}`]} />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#14532D"
                  strokeWidth={3}
                  fill="url(#priceFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Full Comparison Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-brand-border">
          <h2 className="text-base font-extrabold text-brand-ink">All Crops Price Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-cream text-xs uppercase text-gray-500 border-b border-brand-border">
              <tr>
                <th className="px-4 py-3 font-bold">Crop</th>
                <th className="px-4 py-3 font-bold">Current</th>
                <th className="px-4 py-3 font-bold">Previous</th>
                <th className="px-4 py-3 font-bold">Change</th>
                <th className="px-4 py-3 font-bold">Market</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/70">
              {state.marketPrices.map((p) => {
                const chg = pctChange(p.currentPrice, p.previousPrice);
                return (
                  <tr key={p.id} className="hover:bg-brand-cream/40">
                    <td className="px-4 py-3 font-bold text-brand-ink">{p.crop}</td>
                    <td className="px-4 py-3 font-bold text-brand-deep">
                      {formatINR(p.currentPrice)}/{p.unit}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{formatINR(p.previousPrice)}/{p.unit}</td>
                    <td className={`px-4 py-3 font-bold ${chg >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      {chg >= 0 ? '+' : ''}
                      {chg}%
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-600">{p.marketLocation}</td>
                    <td className="px-4 py-3">
                      {p.verifiedByAdmin ? <VerifiedBadge label="Verified" /> : <IndicativeBadge label="Indicative" />}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{formatDateTime(p.lastUpdated)}</td>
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
