import React from 'react';
import { ShieldCheck, AlertTriangle, Award, Sprout } from 'lucide-react';
import { orderStatusStyle, paymentStatusStyle } from '../lib/format';
import { OrderStatus, PaymentStatus } from '../types';

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`badge ${orderStatusStyle(status)}`}>{status}</span>;
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return <span className={`badge ${paymentStatusStyle(status)}`}>{status}</span>;
}

export function VerifiedBadge({ label = 'Verified' }: { label?: string }) {
  return (
    <span className="badge bg-emerald-50 text-emerald-800 border border-emerald-200">
      <ShieldCheck className="h-3.5 w-3.5 text-brand-leaf" />
      {label}
    </span>
  );
}

export function IndicativeBadge({ label = 'Indicative (Demo)' }: { label?: string }) {
  return (
    <span className="badge bg-amber-50 text-amber-800 border border-amber-200">
      <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
      {label}
    </span>
  );
}

export function GIBadge() {
  return (
    <span className="badge bg-brand-deep text-white">
      <Award className="h-3.5 w-3.5 text-brand-leaf" />
      GI Tagged
    </span>
  );
}

export function OrganicBadge() {
  return (
    <span className="badge bg-lime-50 text-lime-800 border border-lime-200">
      <Sprout className="h-3.5 w-3.5 text-lime-600" />
      Organic
    </span>
  );
}

export function PrototypeNotice({
  title = 'Prototype Demonstration Mode',
  text,
}: {
  title?: string;
  text: string;
}) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
      <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
      <div>
        <span className="font-semibold">{title}:</span> {text}
      </div>
    </div>
  );
}
