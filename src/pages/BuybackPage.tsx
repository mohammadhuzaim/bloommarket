import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FileSignature,
  PlusCircle,
  CheckCircle2,
  Calendar,
  MapPin,
  TrendingUp,
  Eye,
  X,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CROP_CATEGORIES, formatDate, formatINR, todayISO } from '../lib/format';
import { AgreementType, BuybackOrder, BuybackRequirement, CropCategory } from '../types';
import { OrderStatusBadge, PaymentStatusBadge, PrototypeNotice } from '../components/Badges';
import { AgreementModal } from '../components/AgreementModal';
import { EmptyState } from '../components/EmptyState';

export function BuybackPage() {
  const { state, currentUser, addRequirement, acceptRequirement } = useApp();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'requirements' | 'agreements' | 'create'>('requirements');
  const [selectedOrder, setSelectedOrder] = useState<BuybackOrder | null>(null);
  const [acceptingReq, setAcceptingReq] = useState<BuybackRequirement | null>(null);
  const [acceptQty, setAcceptQty] = useState(20);
  const [acceptNote, setAcceptNote] = useState('');

  // Create requirement form
  const [crop, setCrop] = useState<CropCategory>('Udupi Mallige');
  const [title, setTitle] = useState('');
  const [qtyNeeded, setQtyNeeded] = useState(50);
  const [unit, setUnit] = useState<BuybackRequirement['unit']>('kg');
  const [agreementType, setAgreementType] = useState<AgreementType>('Fixed-Price');
  const [proposedPrice, setProposedPrice] = useState(850);
  const [deliveryDate, setDeliveryDate] = useState(todayISO(3));
  const [deliveryLocation, setDeliveryLocation] = useState('Udupi Cooperative Collection Hub');
  const [qualityRequirements, setQualityRequirements] = useState(
    'Grade A / Export Grade fresh buds harvested pre-dawn.'
  );
  const [formErr, setFormErr] = useState('');

  const myAgreements = currentUser
    ? currentUser.role === 'admin'
      ? state.orders
      : currentUser.role === 'farmer'
      ? state.orders.filter((o) => o.farmerId === currentUser.id)
      : state.orders.filter((o) => o.buyerId === currentUser.id)
    : state.orders;

  const handleCreateRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr('');
    if (!title.trim() || !deliveryLocation.trim() || !qualityRequirements.trim()) {
      setFormErr('Please complete all required fields.');
      return;
    }
    if (qtyNeeded <= 0 || proposedPrice <= 0) {
      setFormErr('Quantity and proposed price must be positive.');
      return;
    }
    const created = addRequirement({
      crop,
      title,
      quantityNeededKg: qtyNeeded,
      unit,
      agreementType,
      proposedPricePerUnit: proposedPrice,
      deliveryDate,
      deliveryLocation,
      qualityRequirements,
    });
    if (created) {
      setTitle('');
      setTab('requirements');
    }
  };

  const handleAcceptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptingReq) return;
    const order = acceptRequirement(acceptingReq.id, acceptQty, acceptNote);
    if (order) {
      setAcceptingReq(null);
      setAcceptNote('');
      setSelectedOrder(order);
      setTab('agreements');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            Core Assured Buyback System
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Digital Buyback Agreements
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Lock fixed-price or minimum-price purchase commitments before harvest to protect farmers from volatile mandi drops.
          </p>
        </div>
        {currentUser?.role === 'buyer' && (
          <button onClick={() => setTab('create')} className="btn-primary">
            <PlusCircle className="h-4 w-4" />
            Publish Buyback Requirement
          </button>
        )}
      </div>

      <PrototypeNotice
        title="Simulated Digital Agreements"
        text="These digital agreement summaries demonstrate the end-to-end buyback workflow for the SIP prototype. They are not legally enforceable contracts and do not perform real payment settlement."
      />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-brand-border pb-3">
        {[
          { key: 'requirements', label: `Open Requirements (${state.requirements.length})` },
          { key: 'agreements', label: `Agreements Summary (${myAgreements.length})` },
          ...(currentUser?.role === 'buyer'
            ? [{ key: 'create', label: '+ Publish New Requirement' }]
            : []),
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

      {/* Tab 1: Open Buyer Requirements */}
      {tab === 'requirements' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {state.requirements.map((req) => {
            const remaining = Math.max(0, req.quantityNeededKg - req.quantityCommittedKg);
            const pct = Math.min(100, Math.round((req.quantityCommittedKg / req.quantityNeededKg) * 100));
            const marketPrice = state.marketPrices.find((p) => p.crop === req.crop)?.currentPrice ?? 0;
            const spread = req.proposedPricePerUnit - marketPrice;

            return (
              <div key={req.id} className="card p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="badge bg-brand-soft text-brand-deep border border-brand-leaf/40">
                        {req.crop}
                      </span>
                      <span className="badge bg-white border border-brand-border text-gray-700">
                        {req.agreementType}
                      </span>
                    </div>
                    <span
                      className={`badge ${
                        req.status === 'Fulfilled'
                          ? 'bg-brand-deep text-white'
                          : req.status === 'Partially Filled'
                          ? 'bg-blue-50 text-blue-800 border border-blue-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-extrabold text-brand-ink">{req.title}</h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Published by <strong className="text-brand-ink">{req.buyerCompany}</strong> ({req.buyerName})
                    </p>
                  </div>

                  <div className="rounded-xl bg-brand-cream p-3.5 border border-brand-border grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-500">Proposed Buyback Rate</p>
                      <p className="text-xl font-extrabold text-brand-deep">
                        {formatINR(req.proposedPricePerUnit)}
                        <span className="text-xs font-medium text-gray-500">/{req.unit}</span>
                      </p>
                      {marketPrice > 0 && (
                        <p className={`text-[11px] font-semibold flex items-center gap-1 mt-0.5 ${spread >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                          <TrendingUp className="h-3 w-3" />
                          {spread >= 0 ? `+${formatINR(spread)}` : formatINR(spread)} vs indicative mandi
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-500">Delivery</p>
                      <p className="text-xs font-bold text-brand-ink mt-1 flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-brand-deep" />
                        {formatDate(req.deliveryDate)}
                      </p>
                      <p className="text-[11px] text-gray-600 mt-0.5 flex items-start gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
                        {req.deliveryLocation}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    <strong className="text-brand-ink">Quality Spec:</strong> {req.qualityRequirements}
                  </p>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-brand-deep">
                        {req.quantityCommittedKg} / {req.quantityNeededKg} {req.unit} committed ({pct}%)
                      </span>
                      <span className="text-gray-500">{remaining} {req.unit} remaining</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-brand-creamDark overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-leaf transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-brand-border/70 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-gray-400 font-mono">{req.id}</span>
                  {remaining === 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-deep">
                      <CheckCircle2 className="h-4 w-4 text-brand-leaf" />
                      Fully Committed
                    </span>
                  ) : currentUser?.role === 'farmer' ? (
                    <button
                      onClick={() => {
                        setAcceptingReq(req);
                        setAcceptQty(Math.min(20, remaining));
                      }}
                      className="btn-primary !py-2 !px-4 !text-xs"
                    >
                      Accept &amp; Generate Agreement
                    </button>
                  ) : !currentUser ? (
                    <button
                      onClick={() => navigate('/auth')}
                      className="btn-secondary !py-2 !px-4 !text-xs"
                    >
                      Sign In as Farmer to Accept
                    </button>
                  ) : (
                    <span className="text-xs text-gray-500">Open for farmers</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: Digital Agreements Summary */}
      {tab === 'agreements' && (
        myAgreements.length === 0 ? (
          <EmptyState
            icon={FileSignature}
            title="No agreements yet"
            description="Accept an open buyer requirement or approve a marketplace purchase request to generate a digital agreement summary."
          />
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-brand-cream border-b border-brand-border text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-4 py-3 font-bold">Agreement ID</th>
                    <th className="px-4 py-3 font-bold">Crop / Type</th>
                    <th className="px-4 py-3 font-bold">Farmer</th>
                    <th className="px-4 py-3 font-bold">Buyer</th>
                    <th className="px-4 py-3 font-bold">Qty &amp; Rate</th>
                    <th className="px-4 py-3 font-bold">Total</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                    <th className="px-4 py-3 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border/70">
                  {myAgreements.map((o) => (
                    <tr key={o.id} className="hover:bg-brand-cream/40 transition-colors">
                      <td className="px-4 py-3.5 font-mono text-xs font-bold text-brand-deep">
                        {o.agreementId}
                        <p className="text-[10px] font-sans font-normal text-gray-400">{o.id}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-brand-ink">{o.crop}</p>
                        <p className="text-xs text-gray-500">{o.agreementType}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-brand-ink">{o.farmerName}</p>
                        <p className="text-gray-500">{o.farmerLocation}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-brand-ink">{o.buyerCompany}</p>
                        <p className="text-gray-500">{o.buyerLocation}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-bold text-brand-ink">
                          {o.quantity} {o.unit}
                        </p>
                        <p className="text-gray-500">
                          {formatINR(o.agreedPricePerUnit)}/{o.unit}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-brand-deep">
                        {formatINR(o.totalValue)}
                      </td>
                      <td className="px-4 py-3.5 space-y-1">
                        <OrderStatusBadge status={o.status} />
                        <div>
                          <PaymentStatusBadge status={o.paymentStatus} />
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => setSelectedOrder(o)}
                          className="btn-secondary !py-1.5 !px-3 !text-xs"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* Tab 3: Create Requirement (Buyer) */}
      {tab === 'create' && currentUser?.role === 'buyer' && (
        <div className="max-w-3xl card p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-brand-ink mb-1">
            Publish Bulk Buyback Requirement
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-6">
            Farmers across Udupi can view and accept this requirement to lock an advance agreement.
          </p>
          {formErr && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {formErr}
            </div>
          )}
          <form onSubmit={handleCreateRequirement} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label-field">Crop *</label>
                <select
                  className="input-field"
                  value={crop}
                  onChange={(e) => setCrop(e.target.value as CropCategory)}
                >
                  {CROP_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-field">Agreement Type</label>
                <select
                  className="input-field"
                  value={agreementType}
                  onChange={(e) => setAgreementType(e.target.value as AgreementType)}
                >
                  <option value="Fixed-Price">Fixed-Price Agreement</option>
                  <option value="Minimum-Price">Minimum-Price Guarantee</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label-field">Requirement Title *</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Weekend Export Udupi Mallige Procurement"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="label-field">Quantity Needed *</label>
                <input
                  type="number"
                  min={1}
                  className="input-field"
                  value={qtyNeeded}
                  onChange={(e) => setQtyNeeded(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="label-field">Unit</label>
                <select
                  className="input-field"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as BuybackRequirement['unit'])}
                >
                  <option value="kg">kg</option>
                  <option value="atte">atte</option>
                  <option value="bunches">bunches</option>
                  <option value="stems">stems</option>
                </select>
              </div>
              <div>
                <label className="label-field">Proposed Price (₹) *</label>
                <input
                  type="number"
                  min={1}
                  className="input-field"
                  value={proposedPrice}
                  onChange={(e) => setProposedPrice(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="label-field">Delivery Date *</label>
                <input
                  type="date"
                  className="input-field"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="label-field">Delivery / Collection Hub *</label>
              <input
                type="text"
                className="input-field"
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label-field">Quality &amp; Packing Requirements *</label>
              <textarea
                rows={3}
                className="input-field"
                value={qualityRequirements}
                onChange={(e) => setQualityRequirements(e.target.value)}
                required
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button type="button" onClick={() => setTab('requirements')} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Publish Buyback Requirement
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Accept Requirement Modal */}
      {acceptingReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-elevated border border-brand-border overflow-hidden">
            <div className="flex items-center justify-between bg-brand-deep px-5 py-4 text-white">
              <h3 className="font-bold text-white">Accept Buyback Requirement</h3>
              <button onClick={() => setAcceptingReq(null)} className="text-white/80 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAcceptSubmit} className="p-5 space-y-4">
              <div className="rounded-xl bg-brand-cream p-3 border border-brand-border text-xs space-y-1">
                <p className="font-bold text-brand-ink text-sm">{acceptingReq.title}</p>
                <p className="text-gray-600">
                  {acceptingReq.buyerCompany} • <strong>{formatINR(acceptingReq.proposedPricePerUnit)}/{acceptingReq.unit}</strong> ({acceptingReq.agreementType})
                </p>
                <p className="text-gray-500">
                  Remaining needed: {acceptingReq.quantityNeededKg - acceptingReq.quantityCommittedKg} {acceptingReq.unit}
                </p>
              </div>
              <div>
                <label className="label-field">Quantity you commit ({acceptingReq.unit})</label>
                <input
                  type="number"
                  min={1}
                  max={acceptingReq.quantityNeededKg - acceptingReq.quantityCommittedKg}
                  className="input-field"
                  value={acceptQty}
                  onChange={(e) => setAcceptQty(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <label className="label-field">Farmer Note (Optional)</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Harvest time or pickup instructions"
                  value={acceptNote}
                  onChange={(e) => setAcceptNote(e.target.value)}
                />
              </div>
              <div className="rounded-xl bg-brand-soft/60 p-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-brand-deep">Total Estimated Value</span>
                <span className="font-extrabold text-brand-deep text-base">
                  {formatINR(acceptQty * acceptingReq.proposedPricePerUnit)}
                </span>
              </div>
              <div className="flex justify-end gap-2.5 pt-1">
                <button type="button" onClick={() => setAcceptingReq(null)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Confirm Agreement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedOrder && (
        <AgreementModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}
