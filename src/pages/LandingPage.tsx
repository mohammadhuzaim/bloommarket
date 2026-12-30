import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sprout,
  ShoppingBag,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Users,
  FileSignature,
  Clock,
  Sparkles,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { formatINR, pctChange } from '../lib/format';
import { ProductCard } from '../components/ProductCard';
import { IndicativeBadge, VerifiedBadge } from '../components/Badges';

export function LandingPage() {
  const { state } = useApp();

  const availableListings = state.listings.filter(
    (l) => l.availability === 'Available' || l.availability === 'Low Stock'
  );
  const activeFarmers = state.users.filter((u) => u.role === 'farmer' && u.active).length;
  const confirmedOrders = state.orders.filter(
    (o) =>
      o.status === 'Confirmed' ||
      o.status === 'Ready for Pickup' ||
      o.status === 'Delivered' ||
      o.status === 'Payment Completed'
  ).length;
  const malligePrice = state.marketPrices.find((p) => p.crop === 'Udupi Mallige');
  const pool = state.collectivePools.find((p) => p.status === 'Open') || state.collectivePools[0];
  const poolCollected = pool ? pool.contributions.reduce((s, c) => s + c.quantityKg, 0) : 0;
  const poolPct = pool ? Math.min(100, Math.round((poolCollected / pool.targetQuantityKg) * 100)) : 0;

  const benefits = [
    {
      icon: FileSignature,
      title: 'Assured Buyback Agreements',
      desc: 'Lock fixed-price or minimum-price agreements directly with verified wholesalers and exporters before harvest.',
    },
    {
      icon: TrendingUp,
      title: 'Transparent Daily Prices',
      desc: 'Track indicative mandi trends for Udupi Mallige, jasmine, rose, marigold, orchids, and aromatic plants.',
    },
    {
      icon: Users,
      title: 'Cooperative Aggregation',
      desc: 'Pool small farm lots across Shankarapura, Shirva, Innanje and Katapady to fulfill 100+ kg bulk export orders.',
    },
    {
      icon: Clock,
      title: 'Perishable-First Dispatch',
      desc: 'Match morning harvests with pre-committed buyers within hours to minimize spoilage and unsold losses.',
    },
    {
      icon: Sparkles,
      title: 'Festival Demand Forecasting',
      desc: 'Plan harvests around coastal weddings, temple festivals, and weekend Gulf air-freight surges.',
    },
    {
      icon: BarChart3,
      title: 'Farmer Earnings Visibility',
      desc: 'Compare accepted buyback prices against open-market rates with clean transaction tracking.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand-deep to-[#1A6338] text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#22C55E_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold text-emerald-100">
              <Sprout className="h-4 w-4 text-brand-leaf" />
              Udupi GI-Tagged Floriculture Platform • Sample Demo
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.1] tracking-tight text-white">
              Empowering Farmers. Connecting Markets. Securing Futures.
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl leading-relaxed">
              BloomMarket is a digital floriculture marketplace connecting Udupi's traditional flower growers directly with domestic and international buyers through transparent pricing, assured buyback opportunities and smarter market access.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/marketplace" className="btn-leaf !py-3 !px-6 !text-sm sm:!text-base">
                Explore Marketplace
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/auth?mode=register&role=farmer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm sm:text-base font-bold text-brand-deep shadow-soft hover:bg-brand-cream transition-all"
              >
                <Sprout className="h-4 w-4" />
                Register as Farmer
              </Link>
              <Link
                to="/auth?mode=register&role=buyer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-all"
              >
                <ShoppingBag className="h-4 w-4" />
                Register as Buyer
              </Link>
            </div>
            <p className="text-xs text-emerald-200/80 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand-leaf" />
              Serving Shankarapura, Shirva, Innanje &amp; Katapady growers • Demo accounts ready on Sign In
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-white/15 bg-brand-dark">
              <img
                src="/images/hero-mallige.jpg"
                alt="Fresh GI-tagged Udupi Mallige jasmine garlands at market"
                className="w-full h-[380px] sm:h-[420px] object-cover"
              />
              {malligePrice && (
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 backdrop-blur p-4 text-brand-ink shadow-card flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Udupi Mallige • Sample Mandi Rate
                    </p>
                    <p className="text-xl font-extrabold text-brand-deep">
                      {formatINR(malligePrice.currentPrice)}
                      <span className="text-xs font-medium text-gray-500"> / {malligePrice.unit}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="badge bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <TrendingUp className="h-3.5 w-3.5 text-brand-leaf" />
                      +{pctChange(malligePrice.currentPrice, malligePrice.previousPrice)}%
                    </span>
                    <p className="text-[10px] text-gray-500 mt-1">
                      {malligePrice.verifiedByAdmin ? 'Association Verified (Demo)' : 'Indicative'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Available Products', value: availableListings.length, sub: 'Fresh farm lots listed' },
            {
              label: "Today's Mallige Price",
              value: malligePrice ? formatINR(malligePrice.currentPrice) : '—',
              sub: 'Per kg (Sample indicative)',
            },
            { label: 'Active Farmers', value: activeFarmers, sub: 'Across Udupi belt' },
            { label: 'Confirmed Orders', value: confirmedOrders, sub: 'Digital buyback agreements' },
          ].map((m) => (
            <div key={m.label} className="card p-5 text-center sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">{m.label}</p>
              <p className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-brand-deep">{m.value}</p>
              <p className="mt-0.5 text-xs text-gray-500">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Today's Market Prices Snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
              Daily Floriculture Ticker
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              Today's Indicative Market Prices
            </h2>
          </div>
          <Link to="/prices" className="btn-secondary !py-2 !px-4 !text-xs sm:!text-sm">
            View Full Price Charts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.marketPrices.map((p) => {
            const chg = pctChange(p.currentPrice, p.previousPrice);
            const up = chg >= 0;
            return (
              <div key={p.id} className="card p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-brand-ink truncate">{p.crop}</h3>
                    {p.verifiedByAdmin ? <VerifiedBadge label="Verified" /> : <IndicativeBadge label="Indicative" />}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{p.marketLocation}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-extrabold text-brand-deep">
                    {formatINR(p.currentPrice)}
                    <span className="text-[11px] font-normal text-gray-500">/{p.unit}</span>
                  </p>
                  <p
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      up ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                    {up ? '+' : ''}
                    {chg}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Marketplace Lots */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
              Direct From Growers
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
              Featured Marketplace Produce
            </h2>
          </div>
          <Link to="/marketplace" className="btn-primary !py-2 !px-4 !text-xs sm:!text-sm">
            Browse All Listings
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableListings.slice(0, 3).map((item) => {
            const farmer = state.users.find((u) => u.id === item.farmerId);
            return <ProductCard key={item.id} listing={item} farmerVerified={farmer?.verified} />;
          })}
        </div>
      </section>

      {/* Cooperative Aggregation Spotlight */}
      {pool && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-3xl bg-brand-deep text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-elevated">
            <div className="lg:col-span-7 space-y-4">
              <span className="badge bg-brand-leaf/20 text-brand-leaf border border-brand-leaf/30">
                Cooperative Bulk Aggregation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Small Farms. Collective Bargaining Power.
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
                Individual growers with 15–30 kg lots can pool their fresh Udupi Mallige together to fulfill large wholesale and export-grade orders at higher guaranteed rates.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <Link to="/aggregation" className="btn-leaf">
                  View Cooperative Pools
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/buyback"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Open Buyback Requirements
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white text-brand-ink p-5 shadow-card space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
                      Active Sample Pool
                    </p>
                    <h3 className="text-base font-bold text-brand-ink mt-0.5">{pool.title}</h3>
                    <p className="text-xs text-gray-500">{pool.buyerCompany}</p>
                  </div>
                  <span className="badge bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {formatINR(pool.agreedPricePerKg)}/kg
                  </span>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-brand-deep">{poolCollected} kg collected</span>
                    <span className="text-gray-500">{pool.targetQuantityKg} kg goal ({poolPct}%)</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-brand-creamDark overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-leaf transition-all"
                      style={{ width: `${poolPct}%` }}
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-600 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-leaf shrink-0" />
                  {pool.contributions.length} farmers contributing •{' '}
                  {Math.max(0, pool.targetQuantityKg - poolCollected)} kg remaining
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Platform Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            Why BloomMarket
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Built Around Real Udupi Grower Challenges
          </h2>
          <p className="text-sm text-gray-600 mt-2">
            Replacing opaque intermediary pricing and perishable waste with direct, reliable, transparent trade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6 hover:shadow-card transition-shadow">
              <div className="h-11 w-11 rounded-xl bg-brand-soft text-brand-deep flex items-center justify-center mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-brand-ink">{title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
