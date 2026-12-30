import React from 'react';
import { X, Printer, FileSignature, CheckCircle2, AlertTriangle, MapPin, Phone, Calendar } from 'lucide-react';
import { BuybackOrder } from '../types';
import { formatDate, formatDateTime, formatINR, ORDER_WORKFLOW_STEPS } from '../lib/format';
import { OrderStatusBadge, PaymentStatusBadge } from './Badges';

export function AgreementModal({
  order,
  onClose,
}: {
  order: BuybackOrder;
  onClose: () => void;
}) {
  const activeStepIdx = ORDER_WORKFLOW_STEPS.indexOf(order.status);
  const priceDiff = order.agreedPricePerUnit - order.marketPriceAtAgreement;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-elevated border border-brand-border">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-brand-border bg-brand-deep px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center">
              <FileSignature className="h-5 w-5 text-brand-leaf" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-200 font-semibold">
                Digital Buyback Agreement Summary
              </p>
              <h2 className="text-lg font-bold text-white">{order.agreementId}</h2>
            </div>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
              aria-label="Close agreement"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Disclaimer */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <span className="font-semibold">Simulated Prototype Agreement:</span> Generated for SIP demonstration purposes only. This is not a legally enforceable contract and does not execute real financial settlement.
            </p>
          </div>

          {/* Status & Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-cream p-4 border border-brand-border">
            <div className="flex flex-wrap items-center gap-2.5">
              <OrderStatusBadge status={order.status} />
              <PaymentStatusBadge status={order.paymentStatus} />
              <span className="badge bg-white border border-brand-border text-brand-deep">
                {order.agreementType} Agreement
              </span>
            </div>
            <div className="text-xs text-gray-600">
              Order ID: <span className="font-semibold text-brand-ink">{order.id}</span> • Issued{' '}
              {formatDateTime(order.orderDate)}
            </div>
          </div>

          {/* Parties */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-brand-border p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-deep mb-2">
                Seller / Farmer
              </p>
              <p className="text-base font-bold text-brand-ink">{order.farmerName}</p>
              <p className="mt-1.5 text-sm text-gray-600 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gray-400" />
                {order.farmerLocation}, Udupi District
              </p>
              <p className="mt-1 text-sm text-gray-600 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gray-400" />
                {order.status === 'Pending' ? 'Shared after order confirmation' : order.farmerPhone}
              </p>
            </div>
            <div className="rounded-xl border border-brand-border p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-deep mb-2">
                Buyer / Exporter
              </p>
              <p className="text-base font-bold text-brand-ink">{order.buyerCompany}</p>
              <p className="text-xs text-gray-500">Contact: {order.buyerName}</p>
              <p className="mt-1.5 text-sm text-gray-600 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gray-400" />
                {order.buyerLocation}
              </p>
              <p className="mt-1 text-sm text-gray-600 flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-gray-400" />
                {order.status === 'Pending' ? 'Shared after order confirmation' : order.buyerPhone}
              </p>
            </div>
          </div>

          {/* Commercial Terms */}
          <div className="rounded-xl border border-brand-border overflow-hidden">
            <div className="bg-brand-creamDark/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-ink">
              Agreed Produce &amp; Pricing Terms
            </div>
            <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500">Crop</p>
                <p className="font-bold text-sm text-brand-ink mt-0.5">{order.crop}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Quantity</p>
                <p className="font-bold text-sm text-brand-ink mt-0.5">
                  {order.quantity} {order.unit}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Agreed Price</p>
                <p className="font-bold text-sm text-brand-deep mt-0.5">
                  {formatINR(order.agreedPricePerUnit)} / {order.unit}
                </p>
                {order.marketPriceAtAgreement > 0 && (
                  <p className={`text-[11px] font-medium ${priceDiff >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {priceDiff >= 0 ? `+${formatINR(priceDiff)}` : formatINR(priceDiff)} vs indicative mandi
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Estimated Value</p>
                <p className="font-extrabold text-base text-brand-deep mt-0.5">
                  {formatINR(order.totalValue)}
                </p>
              </div>
            </div>
            <div className="border-t border-brand-border px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-brand-deep mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Delivery Date &amp; Hub</p>
                  <p className="font-medium text-brand-ink">{formatDate(order.deliveryDate)}</p>
                  <p className="text-xs text-gray-600">{order.deliveryAddress}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Quality Requirements</p>
                <p className="text-xs text-gray-700 mt-0.5 leading-relaxed">
                  {order.qualityRequirements}
                </p>
              </div>
            </div>
          </div>

          {/* Workflow Progress */}
          {order.status !== 'Cancelled' && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                Agreement Lifecycle Progress
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                {ORDER_WORKFLOW_STEPS.map((step, idx) => {
                  const done = idx <= activeStepIdx;
                  return (
                    <div
                      key={step}
                      className={`rounded-lg p-2 text-center border text-[11px] font-semibold ${
                        done
                          ? 'bg-brand-soft border-brand-leaf/50 text-brand-deep'
                          : 'bg-gray-50 border-gray-200 text-gray-400'
                      }`}
                    >
                      <div className="flex justify-center mb-1">
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${done ? 'text-brand-deep' : 'text-gray-300'}`}
                        />
                      </div>
                      {step}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
              Activity Audit Log (Demo)
            </p>
            <div className="space-y-2.5 border-l-2 border-brand-border pl-4">
              {order.timeline.map((ev, i) => (
                <div key={i} className="text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-brand-ink">{ev.status}</span>
                    <span className="text-gray-400">•</span>
                    <span className="font-medium text-brand-deep">{ev.actor}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{formatDateTime(ev.timestamp)}</span>
                  </div>
                  <p className="text-gray-600 mt-0.5">{ev.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-end no-print">
            <button onClick={onClose} className="btn-primary">
              Close Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
