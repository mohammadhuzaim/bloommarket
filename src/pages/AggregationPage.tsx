import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, PlusCircle, CheckCircle2, MapPin, Calendar, X } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CROP_CATEGORIES, formatDate, formatINR, todayISO } from '../lib/format';
import { CollectivePool, CropCategory, QualityGrade } from '../types';
import { PrototypeNotice } from '../components/Badges';

export function AggregationPage() {
  const { state, currentUser, contributeToPool, createPool } = useApp();
  const [contributingPool, setContributingPool] = useState<CollectivePool | null>(null);
  const [qty, setQty] = useState(15);
  const [err, setErr] = useState('');

  // Create pool modal (buyer)
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [crop, setCrop] = useState<CropCategory>('Udupi Mallige');
  const [targetKg, setTargetKg] = useState(100);
  const [pricePerKg, setPricePerKg] = useState(860);
  const [grade, setGrade] = useState<QualityGrade>('Export Grade');
  const [hub, setHub] = useState('Shankarapura Growers Association Hub');
  const [deliveryDate, setDeliveryDate] = useState(todayISO(5));

  const handleContribute = (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (!contributingPool) return;
    const res = contributeToPool(contributingPool.id, qty);
    if (!res.ok) {
      setErr(res.error || 'Could not pledge quantity.');
      return;
    }
    setContributingPool(null);
    setQty(15);
  };

  const handleCreatePool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || targetKg <= 0 || pricePerKg <= 0) return;
    createPool({
      title: title.trim(),
      crop,
      targetQuantityKg: targetKg,
      agreedPricePerKg: pricePerKg,
      qualityGrade: grade,
      collectionHub: hub,
      deliveryDate,
    });
    setShowCreate(false);
    setTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            Farmer Cooperative Aggregation
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Collective Bulk Order Pools
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Multiple small-scale Udupi farmers combine harvests to meet large wholesale and export requirements together.
          </p>
        </div>
        {currentUser?.role === 'buyer' && (
          <button onClick={() => setShowCreate(true)} className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Create Bulk Pool
          </button>
        )}
      </div>

      <PrototypeNotice text="Sample aggregation pools demonstrate cooperative volume consolidation (e.g. 100 kg jasmine = 25 kg + 30 kg + 20 kg + 25 kg). Farmer pledges update completion percentages live." />

      <div className="space-y-6">
        {state.collectivePools.map((pool) => {
          const collected = pool.contributions.reduce((s, c) => s + c.quantityKg, 0);
          const remaining = Math.max(0, pool.targetQuantityKg - collected);
          const pct = Math.min(100, Math.round((collected / pool.targetQuantityKg) * 100));

          return (
            <div key={pool.id} className="card p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge bg-brand-soft text-brand-deep border border-brand-leaf/40">
                      {pool.crop}
                    </span>
                    <span className="badge bg-white border border-brand-border text-gray-700">
                      {pool.qualityGrade}
                    </span>
                    <span
                      className={`badge ${
                        pool.status === 'Completed'
                          ? 'bg-brand-deep text-white'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {pool.status === 'Completed' ? '100% Pool Complete' : 'Open for Contributions'}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-brand-ink">{pool.title}</h2>
                  <p className="text-xs text-gray-500">
                    Buyer: <strong className="text-brand-ink">{pool.buyerCompany}</strong> •{' '}
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      {pool.collectionHub}
                    </span>{' '}
                    •{' '}
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      Delivery {formatDate(pool.deliveryDate)}
                    </span>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs text-gray-500">Collective Rate</p>
                  <p className="text-2xl font-extrabold text-brand-deep">
                    {formatINR(pool.agreedPricePerKg)}
                    <span className="text-xs font-medium text-gray-500"> / kg</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Pool value: <strong>{formatINR(pool.targetQuantityKg * pool.agreedPricePerKg)}</strong>
                  </p>
                </div>
              </div>

              {/* Progress metrics */}
              <div className="rounded-2xl bg-brand-cream p-4 border border-brand-border space-y-3">
                <div className="grid grid-cols-3 gap-4 text-center sm:text-left">
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-500">Total Collected</p>
                    <p className="text-lg sm:text-xl font-extrabold text-brand-deep">{collected} kg</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-500">Remaining</p>
                    <p className="text-lg sm:text-xl font-extrabold text-amber-700">{remaining} kg</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase text-gray-500">Order Completion</p>
                    <p className="text-lg sm:text-xl font-extrabold text-brand-ink">{pct}%</p>
                  </div>
                </div>
                <div className="h-3.5 w-full rounded-full bg-brand-ivory border border-brand-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-deep via-brand-mid to-brand-marigold transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Contributors table */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-brand-deep" />
                  Contributing Farmers ({pool.contributions.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {pool.contributions.map((c) => {
                    const share = Math.round((c.quantityKg / pool.targetQuantityKg) * 100);
                    return (
                      <div
                        key={c.id}
                        className="rounded-xl border border-brand-border bg-white p-3 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-sm font-bold text-brand-ink">{c.farmerName}</p>
                          <p className="text-xs text-gray-500">{c.village}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-extrabold text-brand-deep">{c.quantityKg} kg</p>
                          <p className="text-[11px] text-gray-500">{share}% share</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-border/70">
                <span className="text-xs font-mono text-gray-400">{pool.id}</span>
                {remaining === 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-deep">
                    <CheckCircle2 className="h-4 w-4 text-brand-leaf" />
                    Bulk goal achieved — ready for dispatch!
                  </span>
                ) : currentUser?.role === 'farmer' ? (
                  <button
                    onClick={() => {
                      setErr('');
                      setContributingPool(pool);
                      setQty(Math.min(20, remaining));
                    }}
                    className="btn-primary !py-2 !px-4 !text-xs"
                  >
                    Contribute My Produce
                  </button>
                ) : !currentUser ? (
                  <Link to="/auth" className="btn-secondary !py-2 !px-4 !text-xs">
                    Sign In as Farmer to Contribute
                  </Link>
                ) : (
                  <span className="text-xs text-gray-500">Waiting for farmer pledges</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Contribute Modal */}
      {contributingPool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-elevated border border-brand-border overflow-hidden">
            <div className="flex items-center justify-between bg-brand-deep px-5 py-4 text-white">
              <h3 className="font-bold text-white">Contribute to Bulk Pool</h3>
              <button onClick={() => setContributingPool(null)} className="text-white/80 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleContribute} className="p-5 space-y-4">
              <p className="text-sm font-bold text-brand-ink">{contributingPool.title}</p>
              <p className="text-xs text-gray-500">
                Contributing as <strong>{currentUser?.name}</strong> ({currentUser?.location}) at{' '}
                <strong>{formatINR(contributingPool.agreedPricePerKg)}/kg</strong>.
              </p>
              {err && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs text-red-700 font-semibold">
                  {err}
                </div>
              )}
              <div>
                <label className="label-field">Quantity to Pledge (kg)</label>
                <input
                  type="number"
                  min={1}
                  max={
                    contributingPool.targetQuantityKg -
                    contributingPool.contributions.reduce((s, c) => s + c.quantityKg, 0)
                  }
                  className="input-field"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  required
                />
              </div>
              <div className="rounded-xl bg-brand-soft/60 p-3 flex justify-between text-sm font-bold text-brand-deep">
                <span>Estimated Payout</span>
                <span>{formatINR(qty * contributingPool.agreedPricePerKg)}</span>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setContributingPool(null)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Confirm Pledge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Pool Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-elevated border border-brand-border overflow-hidden">
            <div className="flex items-center justify-between bg-brand-deep px-5 py-4 text-white">
              <h3 className="font-bold text-white">Create Collective Bulk Pool</h3>
              <button onClick={() => setShowCreate(false)} className="text-white/80 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreatePool} className="p-5 space-y-4">
              <div>
                <label className="label-field">Pool Title *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. 120 kg Festival Udupi Mallige Bulk Order"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Crop</label>
                  <select className="input-field" value={crop} onChange={(e) => setCrop(e.target.value as CropCategory)}>
                    {CROP_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-field">Quality Grade</label>
                  <select className="input-field" value={grade} onChange={(e) => setGrade(e.target.value as QualityGrade)}>
                    <option value="Export Grade">Export Grade</option>
                    <option value="Grade A">Grade A</option>
                    <option value="Grade B">Grade B</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="label-field">Target (kg)</label>
                  <input type="number" min={10} className="input-field" value={targetKg} onChange={(e) => setTargetKg(Number(e.target.value))} required />
                </div>
                <div>
                  <label className="label-field">Price (₹/kg)</label>
                  <input type="number" min={10} className="input-field" value={pricePerKg} onChange={(e) => setPricePerKg(Number(e.target.value))} required />
                </div>
                <div>
                  <label className="label-field">Delivery Date</label>
                  <input type="date" className="input-field" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label-field">Collection Hub</label>
                <input type="text" className="input-field" value={hub} onChange={(e) => setHub(e.target.value)} required />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowCreate(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Create Pool</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
