import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Package, ShieldCheck } from 'lucide-react';
import { ProductListing } from '../types';
import { formatDate, formatINR } from '../lib/format';
import { GIBadge, OrganicBadge } from './Badges';

export function ProductCard({
  listing,
  farmerVerified,
}: {
  listing: ProductListing;
  farmerVerified?: boolean;
}) {
  const availColor =
    listing.availability === 'Available'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : listing.availability === 'Low Stock'
      ? 'bg-amber-50 text-amber-800 border-amber-200'
      : listing.availability === 'Sold Out'
      ? 'bg-gray-100 text-gray-600 border-gray-200'
      : 'bg-red-50 text-red-700 border-red-200';

  return (
    <Link
      to={`/marketplace/${listing.id}`}
      className="card group overflow-hidden flex flex-col hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-brand-creamDark">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {listing.giTagged && <GIBadge />}
          {listing.organic && <OrganicBadge />}
        </div>
        <span className={`badge border absolute top-3 right-3 ${availColor}`}>
          {listing.availability}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
          <span className="font-semibold text-brand-deep uppercase tracking-wide">
            {listing.crop}
          </span>
          <span className="rounded-md bg-brand-cream px-2 py-0.5 font-semibold text-gray-700 border border-brand-border">
            {listing.qualityGrade}
          </span>
        </div>

        <h3 className="mt-1.5 text-base font-bold text-brand-ink line-clamp-2 group-hover:text-brand-deep transition-colors">
          {listing.title}
        </h3>

        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-gray-600">
          <span className="font-semibold text-brand-ink">{listing.farmerName}</span>
          {farmerVerified && <ShieldCheck className="h-3.5 w-3.5 text-brand-leaf" />}
          <span className="text-gray-300">•</span>
          <span className="inline-flex items-center gap-0.5">
            <MapPin className="h-3 w-3 text-gray-400" />
            {listing.location}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600 border-t border-brand-border/70 pt-3">
          <span className="inline-flex items-center gap-1">
            <Package className="h-3.5 w-3.5 text-brand-mid" />
            <strong>{listing.quantityKg}</strong> {listing.unit}
          </span>
          <span className="inline-flex items-center gap-1 justify-end">
            <Calendar className="h-3.5 w-3.5 text-brand-mid" />
            {formatDate(listing.harvestDate)}
          </span>
        </div>

        <div className="mt-auto pt-3 flex items-end justify-between border-t border-brand-border/70">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
              Expected Price
            </p>
            <p className="text-lg font-extrabold text-brand-deep">
              {formatINR(listing.expectedPricePerUnit)}
              <span className="text-xs font-medium text-gray-500"> / {listing.unit}</span>
            </p>
          </div>
          <span className="text-xs font-bold text-brand-deep group-hover:underline underline-offset-2">
            View &amp; Buy →
          </span>
        </div>
      </div>
    </Link>
  );
}
