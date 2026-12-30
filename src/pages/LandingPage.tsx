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
import { JasmineDivider, JasmineFlowerIcon, LeafCorner } from '../components/FloralOrnaments';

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

  // Featured Hoovina Angadi showcase (jasmine, roses & marigolds)
  const flowerShowcase = [
    {
      name: 'Udupi Mallige',
      note: 'GI-tagged Shankarapura buds',
      img: '/images/crop-udupi-mallige.jpg',
      accent: 'border-brand-mid/40 bg-brand-soft/60',
    },
    {
      name: 'Rose',
      note: 'Crimson & coastal garden blooms',
      img: '/images/crop-rose.jpg',
      accent: 'border-brand-lotus/40 bg-brand-lotusSoft/70',
    },
    {
      name: 'Marigold',
      note: 'Vibrant festival & garland flowers',
      img: '/images/crop-marigold.jpg',
      accent: 'border-brand-marigold/45 bg-brand-marigoldSoft/70',
    },
  ];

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
      {/* Warm Hoovina Angadi Hero Section */}
      <section className="relative overflow-hidden banana-leaf-wash border-b border-brand-border">
        <LeafCorner className="absolute top-0 left-0 opacity-80" />
        <LeafCorner className="absolute bottom-0 right-0 rotate-180 opacity-80" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-ivory border border-brand-gold/45 px-4 py-1.5 text-xs font-bold text-brand-wood shadow-sm">
              <span className="text-brand-deep">
                <JasmineFlowerIcon size={15} />
              </span>
              Hoovina Angadi • Udupi &amp; Shankarapura
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight text-brand-dark">
              From Our Gardens to Your Doorsteps
            </h1>

            <p className="text-base sm:text-lg text-brand-muted max-w-xl leading-relaxed">
              Connecting traditional flower growers with markets through trust, transparency and technology.
            </p>

            {/* Prominent Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/marketplace" className="btn-primary !py-3 !px-6 !text-sm sm:!text-base">
                Explore Flowers
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/auth?mode=register&role=farmer"
                className="btn-leaf !py-3 !px-6 !text-sm sm:!text-base"
              >
                <Sprout className="h-4 w-4" />
                Join as Farmer
              </Link>
              <Link
                to="/auth?mode=register&role=buyer"
                className="btn-secondary !py-3 !px-6 !text-sm sm:!text-base"
              >
                <ShoppingBag className="h-4 w-4 text-brand-saffron" />
                Become a Buyer
              </Link>
            </div>

            {/* Freshness / Trust cue */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-brand-wood">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-deep" />
                Shankarapura, Shirva, Innanje &amp; Katapady
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-marigold" />
                Fresh Morning Harvests
              </span>
            </div>
          </div>

          {/* Right visual collage: Udupi Mallige hero frame + mini jasmine/rose/marigold display */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-[28px] p-2.5 bg-gradient-to-br from-brand-goldLight via-brand-border to-brand-ivory border border-brand-gold/50 shadow-elevated">
              <div className="relative rounded-2xl overflow-hidden border border-brand-gold/30 bg-brand-creamDark">
                <img
                  src="/images/crop-udupi-mallige.jpg"
                  alt="Fresh hand-strung Udupi Mallige jasmine garland"
                  className="w-full h-[290px] sm:h-[340px] object-cover hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-3.5 left-3.5 rounded-full bg-brand-ivory/95 px-3 py-1 text-[11px] font-bold text-brand-deep border border-brand-gold/40 shadow-sm">
                  Fresh GI-Tagged Udupi Mallige
                </div>
                {malligePrice && (
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl bg-brand-ivory/95 backdrop-blur px-4 py-3 text-brand-ink shadow-card border border-brand-gold/40 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-brand-saffron">
                        Udupi Mallige • Sample Mandi Rate
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-bold text-brand-deep">
                        {formatINR(malligePrice.currentPrice)}
                        <span className="font-sans text-xs font-medium text-brand-muted">
                          {' '}/ {malligePrice.unit}
                        </span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="badge bg-brand-soft text-brand-deep border border-brand-mid/30">
                        <TrendingUp className="h-3.5 w-3.5 text-brand-mid" />
                        +{pctChange(malligePrice.currentPrice, malligePrice.previousPrice)}%
                      </span>
                      <p className="text-[10px] text-brand-muted mt-0.5">
                        {malligePrice.verifiedByAdmin ? 'Association Verified' : 'Indicative'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Traditional 3-flower shop basket preview */}
            <div className="grid grid-cols-3 gap-3">
              {flowerShowcase.map((f) => (
                <Link
                  key={f.name}
                  to="/marketplace"
                  className={`group rounded-2xl border p-1.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card ${f.accent}`}
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/60">
                    <img
                      src={f.img}
                      alt={f.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-1 pt-1.5 pb-0.5 text-center">
                    <p className="font-display text-xs sm:text-sm font-bold text-brand-ink leading-tight">
                      {f.name}
                    </p>
                    <p className="hidden sm:block text-[10px] text-brand-muted truncate mt-0.5">
                      {f.note}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Available Products', value: availableListings.length, sub: 'Fresh farm lots listed', accent: 'border-t-2 border-t-brand-deep' },
            {
              label: "Today's Mallige Price",
              value: malligePrice ? formatINR(malligePrice.currentPrice) : '—',
              sub: 'Per kg (Sample indicative)',
              accent: 'border-t-2 border-t-brand-marigold',
            },
            { label: 'Active Farmers', value: activeFarmers, sub: 'Across Udupi belt', accent: 'border-t-2 border-t-brand-saffron' },
            { label: 'Confirmed Orders', value: confirmedOrders, sub: 'Digital buyback agreements', accent: 'border-t-2 border-t-brand-lotus' },
          ].map((m) => (
            <div key={m.label} className={`card p-5 text-center sm:text-left ${m.accent}`}>
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-wood">{m.label}</p>
              <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-brand-deep">{m.value}</p>
              <p className="mt-0.5 text-xs text-brand-muted">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Flower Marketplace Preview (Jasmine, Roses, Marigolds & more) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
        <JasmineDivider className="mb-6" />
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-saffron">
              Direct From Local Growers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-ink mt-1">
              Traditional Flower Market Preview
            </h2>
          </div>
          <Link to="/marketplace" className="btn-primary !py-2 !px-4 !text-xs sm:!text-sm">
            Explore Flowers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableListings.slice(0, 6).map((item) => {
            const farmer = state.users.find((u) => u.id === item.farmerId);
            return <ProductCard key={item.id} listing={item} farmerVerified={farmer?.verified} />;
          })}
        </div>
      </section>

      {/* Today's Market Prices Snapshot */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <JasmineDivider className="mb-6" />
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-saffron">
              Daily Floriculture Ticker
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-ink mt-1">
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
              <div key={p.id} className="card p-4 flex items-center justify-between gap-3 hover:border-brand-gold transition-colors">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-bold text-brand-ink truncate">{p.crop}</h3>
                    {p.verifiedByAdmin ? <VerifiedBadge label="Verified" /> : <IndicativeBadge label="Indicative" />}
                  </div>
                  <p className="text-xs text-brand-muted mt-1">{p.marketLocation}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-lg font-bold text-brand-deep">
                    {formatINR(p.currentPrice)}
                    <span className="font-sans text-[11px] font-normal text-brand-muted">/{p.unit}</span>
                  </p>
                  <p
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      up ? 'text-brand-mid' : 'text-brand-kumkum'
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

      {/* Cooperative Aggregation Spotlight (Woven Basket + Banana Leaf Theme) */}
      {pool && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-3xl woven-surface border-2 border-brand-gold/50 text-brand-cream p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-elevated">
            <div className="lg:col-span-7 space-y-4">
              <span className="badge bg-brand-marigold/20 text-brand-goldLight border border-brand-gold/40">
                Cooperative Bulk Aggregation
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-ivory">
                Small Farms. Collective Bargaining Power.
              </h2>
              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                Individual growers with 15–30 kg lots can pool their fresh Udupi Mallige together to fulfill large wholesale and export-grade orders at higher guaranteed rates.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <Link to="/aggregation" className="btn-leaf">
                  View Cooperative Pools
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/buyback"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-goldLight/50 px-5 py-2.5 text-sm font-semibold text-brand-ivory hover:bg-white/10 transition-colors"
                >
                  Open Buyback Requirements
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-brand-ivory text-brand-ink p-5 shadow-card border border-brand-gold/40 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-saffron">
                      Active Sample Pool
                    </p>
                    <h3 className="font-display text-base font-bold text-brand-ink mt-0.5">{pool.title}</h3>
                    <p className="text-xs text-brand-muted">{pool.buyerCompany}</p>
                  </div>
                  <span className="badge bg-brand-marigoldSoft text-[#8E560E] border border-brand-marigold/40">
                    {formatINR(pool.agreedPricePerKg)}/kg
                  </span>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-brand-deep">{poolCollected} kg collected</span>
                    <span className="text-brand-muted">{pool.targetQuantityKg} kg goal ({poolPct}%)</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-brand-creamDark overflow-hidden border border-brand-border">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-deep to-brand-marigold transition-all duration-500"
                      style={{ width: `${poolPct}%` }}
                    />
                  </div>
                </div>
                <p className="text-xs text-brand-muted flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-mid shrink-0" />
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
        <JasmineDivider className="mb-6" />
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-saffron">
            Why BloomMarket
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-ink mt-1">
            Built Around Real Udupi Grower Challenges
          </h2>
          <p className="text-sm text-brand-muted mt-2">
            Replacing opaque intermediary pricing and perishable waste with direct, reliable, transparent trade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ icon: Icon, title, desc }, i) => {
            const tint =
              i % 3 === 0
                ? 'bg-brand-soft text-brand-deep'
                : i % 3 === 1
                ? 'bg-brand-marigoldSoft text-[#8E560E]'
                : 'bg-brand-lotusSoft text-[#8E3247]';
            return (
              <div key={title} className="card p-6 hover:shadow-card hover:border-brand-gold transition-all">
                <div className={`h-11 w-11 rounded-full flex items-center justify-center mb-4 border border-brand-border/60 ${tint}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-brand-ink">{title}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
