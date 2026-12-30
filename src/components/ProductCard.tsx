import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Package, ShieldCheck } from 'lucide-react';
import { ProductListing } from '../types';
import { formatDate, formatINR } from '../lib/format';
import { GIBadge, OrganicBadge } from './Badges';

const CROP_TAG_COLORS: Record<string, string> = {
  'Udupi Mallige': 'bg-brand-soft text-brand-deep border-brand-deep/20',
  'Other Jasmine Varieties': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Rose: 'bg-brand-lotusSoft text-[#8E3247] border-brand-lotus/30',
  Marigold: 'bg-brand-marigoldSoft text-[#8E560E] border-brand-marigold/40',
  Orchids: 'bg-purple-50 text-purple-800 border-purple-200',
  'Medicinal & Aromatic Plants': 'bg-lime-50 text-lime-800 border-lime-200',
};

export function ProductCard({
  listing,
  farmerVerified,
}: {
  listing: ProductListing;
  farmerVerified?: boolean;
}) {
  const availColor =
    listing.availability === 'Available'
      ? 'bg-brand-ivory/95 text-brand-deep border-brand-gold/40'
      : listing.availability === 'Low Stock'
      ? 'bg-brand-marigoldSoft text-[#8E560E] border-brand-marigold/40'
      : listing.availability === 'Sold Out'
      ? 'bg-gray-100 text-gray-600 border-gray-200'
      : 'bg-red-50 text-red-700 border-red-200';

  const cropPill =
    CROP_TAG_COLORS[listing.crop] ?? 'bg-brand-cream text-brand-deep border-brand-border';

  return (
    <Link
      to={`/marketplace/${listing.id}`}
      className="card group overflow-hidden flex flex-col hover:shadow-elevated hover:border-brand-gold hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-brand-creamDark p-2 pb-0">
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-brand-gold/25">
          <img
            src={listing.imageUrl}
            alt={listing.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            {listing.giTagged && <GIBadge />}
            {listing.organic && <OrganicBadge />}
          </div>
          <span className={`badge border shadow-sm absolute top-2.5 right-2.5 ${availColor}`}>
            {listing.availability}
          </span>
        </div>
      </div>

      <div className="p-4 pt-3.5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className={`badge border ${cropPill} !py-0.5 !px-2 !text-[10px] font-bold`}>
            {listing.crop}
          </span>
          <span className="rounded-md bg-brand-cream px-2 py-0.5 font-semibold text-brand-wood border border-brand-border">
            {listing.qualityGrade}
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold text-brand-ink leading-snug line-clamp-2 group-hover:text-brand-deep transition-colors">
          {listing.title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-brand-muted">
          <span className="font-semibold text-brand-woodDark">{listing.farmerName}</span>
          {farmerVerified && <ShieldCheck className="h-3.5 w-3.5 text-brand-mid" />}
          <span className="text-brand-border">•</span>
          <span className="inline-flex items-center gap-0.5">
            <MapPin className="h-3 w-3 text-brand-saffron" />
            {listing.location}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-brand-muted border-t border-dashed border-brand-border pt-3">
          <span className="inline-flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5 text-brand-mid" />
            <strong className="text-brand-ink">{listing.quantityKg}</strong> {listing.unit}
          </span>
          <span className="inline-flex items-center gap-1 justify-end">
            <Calendar className="h-3.5 w-3.5 text-brand-saffron" />
            {formatDate(listing.harvestDate)}
          </span>
        </div>

        <div className="mt-auto pt-3 flex items-end justify-between border-t border-brand-border/70">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
              Expected Price
            </p>
            <p className="font-display text-xl font-bold text-brand-deep">
              {formatINR(listing.expectedPricePerUnit)}
              <span className="font-sans text-xs font-medium text-brand-muted"> / {listing.unit}</span>
            </p>
          </div>
          <span className="text-xs font-bold text-brand-saffron group-hover:text-brand-deep group-hover:translate-x-0.5 transition-all">
            View &amp; Buy →
          </span>
        </div>
      </div>
    </Link>
  );
}
