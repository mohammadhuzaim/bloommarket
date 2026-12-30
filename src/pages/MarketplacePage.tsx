import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, PlusCircle, Store, RotateCcw } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CROP_CATEGORIES, UDUPI_LOCATIONS } from '../lib/format';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';

export function MarketplacePage() {
  const { state, currentUser } = useApp();
  const [search, setSearch] = useState('');
  const [crop, setCrop] = useState('All');
  const [location, setLocation] = useState('All');
  const [grade, setGrade] = useState('All');
  const [minQty, setMinQty] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'qty-desc'>('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.listings
      .filter((l) => l.availability !== 'Rejected')
      .filter((l) => {
        if (q) {
          const hay = `${l.title} ${l.crop} ${l.farmerName} ${l.location} ${l.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (crop !== 'All' && l.crop !== crop) return false;
        if (location !== 'All' && l.location !== location) return false;
        if (grade !== 'All' && l.qualityGrade !== grade) return false;
        if (minQty && l.quantityKg < Number(minQty)) return false;
        if (maxPrice && l.expectedPricePerUnit > Number(maxPrice)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.expectedPricePerUnit - b.expectedPricePerUnit;
        if (sortBy === 'price-desc') return b.expectedPricePerUnit - a.expectedPricePerUnit;
        if (sortBy === 'qty-desc') return b.quantityKg - a.quantityKg;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [state.listings, search, crop, location, grade, minQty, maxPrice, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setCrop('All');
    setLocation('All');
    setGrade('All');
    setMinQty('');
    setMaxPrice('');
    setSortBy('newest');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            Digital Floriculture Marketplace
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Browse Fresh Udupi Produce
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Showing {filtered.length} sample farm listing{filtered.length === 1 ? '' : 's'} directly from local growers.
          </p>
        </div>
        {currentUser?.role === 'farmer' ? (
          <Link to="/listings/new" className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Add Product Listing
          </Link>
        ) : (
          <Link to="/buyback" className="btn-secondary">
            Post Bulk Buyback Requirement
          </Link>
        )}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="card p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              className="input-field !pl-10"
              placeholder="Search Udupi Mallige, farmer name, village (e.g. Shankarapura)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="input-field sm:w-48"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          >
            <option value="newest">Sort: Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="qty-desc">Quantity: Largest First</option>
          </select>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="btn-secondary sm:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        <div className={`${showFilters ? 'grid' : 'hidden sm:grid'} grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-1 border-t border-brand-border/60`}>
          <div>
            <label className="label-field">Crop</label>
            <select className="input-field" value={crop} onChange={(e) => setCrop(e.target.value)}>
              <option value="All">All Crops</option>
              {CROP_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-field">Location</label>
            <select className="input-field" value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="All">All Villages</option>
              {UDUPI_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-field">Quality Grade</label>
            <select className="input-field" value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option value="All">All Grades</option>
              <option value="Export Grade">Export Grade</option>
              <option value="Grade A">Grade A</option>
              <option value="Grade B">Grade B</option>
            </select>
          </div>
          <div>
            <label className="label-field">Min Qty</label>
            <input
              type="number"
              min={0}
              className="input-field"
              placeholder="e.g. 20"
              value={minQty}
              onChange={(e) => setMinQty(e.target.value)}
            />
          </div>
          <div>
            <label className="label-field">Max Price (₹)</label>
            <input
              type="number"
              min={0}
              className="input-field"
              placeholder="e.g. 900"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <button type="button" onClick={clearFilters} className="btn-secondary w-full">
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No matching produce found"
          description="Try broadening your search, removing price/quantity limits, or switching crop filters."
          action={
            <button onClick={clearFilters} className="btn-primary">
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const farmer = state.users.find((u) => u.id === item.farmerId);
            return <ProductCard key={item.id} listing={item} farmerVerified={farmer?.verified} />;
          })}
        </div>
      )}
    </div>
  );
}
