import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, PlusCircle, Save } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CROP_CATEGORIES, CROP_IMAGES, UDUPI_LOCATIONS, todayISO } from '../lib/format';
import { AvailabilityStatus, CropCategory, ProductListing, QualityGrade } from '../types';
import { EmptyState } from '../components/EmptyState';

export function ListingFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, currentUser, addListing, updateListing } = useApp();

  const existing = id ? state.listings.find((l) => l.id === id) : undefined;
  const isEditing = Boolean(existing);

  const [crop, setCrop] = useState<CropCategory>(existing?.crop ?? 'Udupi Mallige');
  const [title, setTitle] = useState(existing?.title ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [quantityKg, setQuantityKg] = useState(existing?.quantityKg ?? 25);
  const [unit, setUnit] = useState<ProductListing['unit']>(existing?.unit ?? 'kg');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>(existing?.qualityGrade ?? 'Export Grade');
  const [harvestDate, setHarvestDate] = useState(existing?.harvestDate ?? todayISO(0));
  const [expectedPricePerUnit, setExpectedPricePerUnit] = useState(existing?.expectedPricePerUnit ?? 820);
  const [shelfLifeHours, setShelfLifeHours] = useState(existing?.shelfLifeHours ?? 14);
  const [location, setLocation] = useState(existing?.location ?? currentUser?.location ?? 'Shankarapura');
  const [giTagged, setGiTagged] = useState(existing?.giTagged ?? true);
  const [organic, setOrganic] = useState(existing?.organic ?? false);
  const [availability, setAvailability] = useState<AvailabilityStatus>(existing?.availability ?? 'Available');
  const [error, setError] = useState('');

  if (!currentUser || currentUser.role !== 'farmer') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          icon={PlusCircle}
          title="Farmer account required"
          description="Sign in with a Farmer demo account (e.g. Ravi Kumar – Shankarapura) to add or edit product listings."
          action={
            <Link to="/auth" className="btn-primary">
              Go to Sign In
            </Link>
          }
        />
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !description.trim()) {
      setError('Please enter both a listing title and product description.');
      return;
    }
    if (quantityKg <= 0 || expectedPricePerUnit <= 0) {
      setError('Quantity and expected price must be greater than zero.');
      return;
    }

    if (isEditing && existing) {
      updateListing(existing.id, {
        crop,
        title: title.trim(),
        description: description.trim(),
        quantityKg,
        unit,
        qualityGrade,
        harvestDate,
        expectedPricePerUnit,
        shelfLifeHours,
        location,
        giTagged,
        organic,
        availability,
        imageUrl: CROP_IMAGES[crop],
      });
      navigate(`/marketplace/${existing.id}`);
      return;
    }

    const created = addListing({
      crop,
      title,
      description,
      quantityKg,
      unit,
      qualityGrade,
      harvestDate,
      expectedPricePerUnit,
      shelfLifeHours,
      location,
      giTagged,
      organic,
      availability: 'Available',
      imageUrl: CROP_IMAGES[crop],
    });
    if (created) {
      navigate('/marketplace');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        to="/farmer"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Farmer Dashboard
      </Link>

      <div className="card p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            {isEditing ? 'Update Listing' : 'New Harvest Listing'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            {isEditing ? 'Edit Product Listing' : 'List Your Flowers on BloomMarket'}
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            New listings publish immediately in Demo Mode so buyers can discover and request them right away.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Preview Banner */}
          <div className="rounded-2xl border border-brand-border bg-brand-cream p-3 flex items-center gap-4">
            <img
              src={CROP_IMAGES[crop]}
              alt={crop}
              className="h-16 w-24 rounded-xl object-cover shrink-0 border border-brand-border"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-deep">
                Selected Crop Imagery
              </p>
              <p className="text-sm font-semibold text-brand-ink">{crop}</p>
              <p className="text-xs text-gray-500">Automatically matched to verified botanical card artwork.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Crop Category *</label>
              <select
                className="input-field"
                value={crop}
                onChange={(e) => {
                  const c = e.target.value as CropCategory;
                  setCrop(c);
                  if (c === 'Udupi Mallige') setGiTagged(true);
                }}
              >
                {CROP_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-field">Farm Location *</label>
              <select
                className="input-field"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                {UDUPI_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="label-field">Listing Title *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Early Morning GI-Tagged Udupi Mallige Buds"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="label-field">Quantity *</label>
              <input
                type="number"
                min={1}
                className="input-field"
                value={quantityKg}
                onChange={(e) => setQuantityKg(Number(e.target.value))}
                required
              />
            </div>
            <div>
              <label className="label-field">Unit</label>
              <select
                className="input-field"
                value={unit}
                onChange={(e) => setUnit(e.target.value as ProductListing['unit'])}
              >
                <option value="kg">kg</option>
                <option value="atte">atte</option>
                <option value="bunches">bunches</option>
                <option value="stems">stems</option>
              </select>
            </div>
            <div>
              <label className="label-field">Expected Price (₹) *</label>
              <input
                type="number"
                min={1}
                className="input-field"
                value={expectedPricePerUnit}
                onChange={(e) => setExpectedPricePerUnit(Number(e.target.value))}
                required
              />
            </div>
            <div>
              <label className="label-field">Shelf Life (hrs)</label>
              <input
                type="number"
                min={4}
                className="input-field"
                value={shelfLifeHours}
                onChange={(e) => setShelfLifeHours(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label-field">Quality Grade</label>
              <select
                className="input-field"
                value={qualityGrade}
                onChange={(e) => setQualityGrade(e.target.value as QualityGrade)}
              >
                <option value="Export Grade">Export Grade</option>
                <option value="Grade A">Grade A</option>
                <option value="Grade B">Grade B</option>
              </select>
            </div>
            <div>
              <label className="label-field">Harvest Date *</label>
              <input
                type="date"
                className="input-field"
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                required
              />
            </div>
            {isEditing && (
              <div>
                <label className="label-field">Availability</label>
                <select
                  className="input-field"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                >
                  <option value="Available">Available</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Sold Out">Sold Out</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="label-field">Description &amp; Packaging Details *</label>
            <textarea
              rows={3}
              className="input-field"
              placeholder="Describe bud tightness, harvest time, banana leaf packing, cold-chain readiness..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-brand-ink cursor-pointer">
              <input
                type="checkbox"
                checked={giTagged}
                onChange={(e) => setGiTagged(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-brand-deep focus:ring-brand-leaf"
              />
              GI-Tagged Produce (e.g. Udupi Mallige)
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-brand-ink cursor-pointer">
              <input
                type="checkbox"
                checked={organic}
                onChange={(e) => setOrganic(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-brand-deep focus:ring-brand-leaf"
              />
              Organic / Pesticide-Free Cultivation
            </label>
          </div>

          <div className="pt-4 border-t border-brand-border flex flex-wrap justify-end gap-3">
            <Link to="/farmer" className="btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn-primary !px-6">
              <Save className="h-4 w-4" />
              {isEditing ? 'Save Changes' : 'Publish Listing to Marketplace'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
