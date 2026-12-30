import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  Package,
  ShieldCheck,
  TrendingUp,
  FileSignature,
  Lock,
  Edit3,
  Trash2,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { formatDate, formatINR, todayISO } from '../lib/format';
import { GIBadge, OrganicBadge, PrototypeNotice, VerifiedBadge } from '../components/Badges';
import { AgreementType } from '../types';
import { EmptyState } from '../components/EmptyState';

export function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, currentUser, placePurchaseRequest, deleteListing } = useApp();

  const listing = state.listings.find((l) => l.id === id);
  const farmer = listing ? state.users.find((u) => u.id === listing.farmerId) : undefined;
  const marketPrice = listing
    ? state.marketPrices.find((p) => p.crop === listing.crop)
    : undefined;

  const [quantity, setQuantity] = useState(listing ? Math.min(10, Math.max(1, listing.quantityKg)) : 10);
  const [agreementType, setAgreementType] = useState<AgreementType>('Fixed-Price');
  const [proposedPrice, setProposedPrice] = useState(listing?.expectedPricePerUnit ?? 0);
  const [deliveryDate, setDeliveryDate] = useState(todayISO(1));
  const [deliveryAddress, setDeliveryAddress] = useState(
    currentUser?.location ? `${currentUser.location} Wholesale Hub` : 'Udupi Collection Centre'
  );
  const [qualityNotes, setQualityNotes] = useState(
    listing ? `${listing.qualityGrade} fresh buds, harvested pre-dawn.` : ''
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  if (!listing) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <EmptyState
          icon={Package}
          title="Listing not found"
          description="This product listing may have been removed or sold out."
          action={
            <Link to="/marketplace" className="btn-primary">
              Back to Marketplace
            </Link>
          }
        />
      </div>
    );
  }

  const isOwner = currentUser?.id === listing.farmerId;
  const isConfirmedBuyer =
    currentUser &&
    state.orders.some(
      (o) =>
        o.listingId === listing.id &&
        o.buyerId === currentUser.id &&
        o.status !== 'Pending' &&
        o.status !== 'Cancelled'
    );

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!currentUser) {
      navigate('/auth');
      return;
    }
    if (currentUser.role !== 'buyer') {
      setFormError('Please sign in as a Buyer / Exporter to submit a purchase request.');
      return;
    }
    if (quantity <= 0 || quantity > listing.quantityKg) {
      setFormError(`Quantity must be between 1 and ${listing.quantityKg} ${listing.unit}.`);
      return;
    }
    if (proposedPrice <= 0) {
      setFormError('Please enter a valid proposed price.');
      return;
    }
    const order = placePurchaseRequest({
      listingId: listing.id,
      quantity,
      agreementType,
      proposedPricePerUnit: proposedPrice,
      deliveryDate,
      deliveryAddress,
      qualityRequirements: qualityNotes,
      notes,
    });
    if (order) {
      navigate('/orders');
    }
  };

  const handleDelete = () => {
    deleteListing(listing.id);
    navigate('/marketplace');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline underline-offset-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Product Image & Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card overflow-hidden">
            <div className="relative aspect-[16/10] bg-brand-creamDark">
              <img
                src={listing.imageUrl}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {listing.giTagged && <GIBadge />}
                {listing.organic && <OrganicBadge />}
              </div>
              <span className="badge bg-white/95 text-brand-deep border border-brand-border absolute top-4 right-4 shadow-sm">
                {listing.availability}
              </span>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
                    {listing.crop} • {listing.qualityGrade}
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
                    {listing.title}
                  </h1>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-gray-500">Expected Price</p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-deep">
                    {formatINR(listing.expectedPricePerUnit)}
                    <span className="text-sm font-medium text-gray-500"> / {listing.unit}</span>
                  </p>
                </div>
              </div>

              {marketPrice && (
                <div className="rounded-xl bg-brand-cream p-3.5 border border-brand-border flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 text-gray-700 font-medium">
                    <TrendingUp className="h-4 w-4 text-brand-deep" />
                    Current indicative mandi rate for {listing.crop}:{' '}
                    <strong className="text-brand-deep">
                      {formatINR(marketPrice.currentPrice)}/{marketPrice.unit}
                    </strong>
                  </span>
                  <Link to="/prices" className="font-bold text-brand-deep hover:underline">
                    View Trend →
                  </Link>
                </div>
              )}

              <p className="text-sm text-gray-700 leading-relaxed">{listing.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-brand-border">
                <div className="rounded-xl bg-brand-cream/70 p-3">
                  <p className="text-[10px] font-bold uppercase text-gray-500">Available</p>
                  <p className="text-sm font-bold text-brand-ink mt-0.5 flex items-center gap-1">
                    <Package className="h-4 w-4 text-brand-deep" />
                    {listing.quantityKg} {listing.unit}
                  </p>
                </div>
                <div className="rounded-xl bg-brand-cream/70 p-3">
                  <p className="text-[10px] font-bold uppercase text-gray-500">Harvest Date</p>
                  <p className="text-sm font-bold text-brand-ink mt-0.5 flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-brand-deep" />
                    {formatDate(listing.harvestDate)}
                  </p>
                </div>
                <div className="rounded-xl bg-brand-cream/70 p-3">
                  <p className="text-[10px] font-bold uppercase text-gray-500">Shelf Life</p>
                  <p className="text-sm font-bold text-brand-ink mt-0.5 flex items-center gap-1">
                    <Clock className="h-4 w-4 text-brand-deep" />
                    ~{listing.shelfLifeHours} hrs
                  </p>
                </div>
                <div className="rounded-xl bg-brand-cream/70 p-3">
                  <p className="text-[10px] font-bold uppercase text-gray-500">Origin</p>
                  <p className="text-sm font-bold text-brand-ink mt-0.5 flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-brand-deep" />
                    {listing.location}
                  </p>
                </div>
              </div>

              {isOwner && (
                <div className="flex flex-wrap gap-3 pt-2 border-t border-brand-border">
                  <Link to={`/listings/${listing.id}/edit`} className="btn-secondary">
                    <Edit3 className="h-4 w-4" />
                    Edit Listing
                  </Link>
                  <button onClick={handleDelete} className="btn-danger">
                    <Trash2 className="h-4 w-4" />
                    Delete Listing
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Farmer Info Card */}
          <div className="card p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-brand-deep text-white font-extrabold text-lg flex items-center justify-center">
                  {listing.farmerName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-brand-ink">{listing.farmerName}</h2>
                    {farmer?.verified && <VerifiedBadge label="Verified Farmer" />}
                  </div>
                  <p className="text-xs text-gray-500">
                    {listing.farmName || `${listing.location} Grower`} • {listing.location}, Udupi
                  </p>
                </div>
              </div>
              {farmer?.experienceYears && (
                <span className="badge bg-brand-cream border border-brand-border text-brand-deep">
                  {farmer.experienceYears} yrs experience
                </span>
              )}
            </div>
            {farmer?.bio && <p className="text-xs sm:text-sm text-gray-600">{farmer.bio}</p>}
            <div className="rounded-xl bg-brand-cream/70 border border-brand-border px-3.5 py-2.5 text-xs flex items-center gap-2 text-gray-700">
              {isConfirmedBuyer || isOwner || currentUser?.role === 'admin' ? (
                <>
                  <ShieldCheck className="h-4 w-4 text-brand-leaf shrink-0" />
                  <span>
                    Contact Phone: <strong>{farmer?.phone || 'Sample phone'}</strong> (unlocked upon confirmed order)
                  </span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4 text-gray-500 shrink-0" />
                  <span>Farmer direct phone &amp; farm-gate pickup pin are revealed after order confirmation.</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Purchase Request / Buyback Form */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-brand-soft text-brand-deep flex items-center justify-center">
                <FileSignature className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-brand-ink">Place Purchase Request</h2>
                <p className="text-xs text-gray-500">
                  Creates a simulated buyback proposal for {listing.farmerName}.
                </p>
              </div>
            </div>

            {!currentUser ? (
              <div className="rounded-xl bg-brand-cream p-5 text-center space-y-3 border border-brand-border">
                <p className="text-sm font-medium text-brand-ink">
                  Sign in as a <strong>Buyer / Exporter</strong> to place a purchase request on this listing.
                </p>
                <Link to="/auth" className="btn-primary w-full">
                  Sign In / Switch Demo Role
                </Link>
              </div>
            ) : currentUser.role !== 'buyer' ? (
              <div className="rounded-xl bg-brand-cream p-4 text-sm text-gray-700 border border-brand-border space-y-2">
                <p>
                  You are signed in as <strong>{currentUser.name}</strong> ({currentUser.role}).
                </p>
                <p className="text-xs text-gray-500">
                  Switch to a Buyer / Exporter demo account (e.g., Mangalore Flower Traders) to submit a purchase request.
                </p>
                <Link to="/auth" className="btn-secondary w-full !text-xs">
                  Switch Account
                </Link>
              </div>
            ) : listing.quantityKg <= 0 || listing.availability === 'Sold Out' ? (
              <div className="rounded-xl bg-gray-100 p-4 text-sm text-gray-600 text-center">
                This listing is currently sold out.
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                {formError && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label-field">Quantity ({listing.unit})</label>
                    <input
                      type="number"
                      min={1}
                      max={listing.quantityKg}
                      className="input-field"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="label-field">Proposed Price (₹/{listing.unit})</label>
                    <input
                      type="number"
                      min={1}
                      className="input-field"
                      value={proposedPrice}
                      onChange={(e) => setProposedPrice(Number(e.target.value))}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="label-field">Agreement Type</label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Fixed-Price', 'Minimum-Price'] as AgreementType[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setAgreementType(t)}
                        className={`rounded-xl border py-2.5 px-3 text-xs font-bold transition-all ${
                          agreementType === t
                            ? 'border-brand-deep bg-brand-soft text-brand-deep'
                            : 'border-brand-border bg-white text-gray-600'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label-field">Expected Delivery Date</label>
                  <input
                    type="date"
                    className="input-field"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="label-field">Delivery / Pickup Hub</label>
                  <input
                    type="text"
                    className="input-field"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="label-field">Quality Requirements</label>
                  <textarea
                    rows={2}
                    className="input-field"
                    value={qualityNotes}
                    onChange={(e) => setQualityNotes(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="label-field">Notes (Optional)</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Packaging, cold-chain timing, etc."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                {/* Summary Box */}
                <div className="rounded-xl bg-brand-cream p-3.5 border border-brand-border flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-600">
                    Estimated Agreement Value
                  </span>
                  <span className="text-lg font-extrabold text-brand-deep">
                    {formatINR(Math.max(0, quantity * proposedPrice))}
                  </span>
                </div>

                <button type="submit" className="btn-primary w-full !py-3">
                  Send Purchase Request
                </button>
              </form>
            )}
          </div>

          <PrototypeNotice text="Submitting creates a simulated purchase request visible instantly in both Farmer and Buyer dashboards. No real payments are processed." />
        </div>
      </div>
    </div>
  );
}
