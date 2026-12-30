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
    <span className="badge bg-brand-soft text-brand-deep border border-brand-mid/30">
      <ShieldCheck className="h-3.5 w-3.5 text-brand-mid" />
      {label}
    </span>
  );
}

export function IndicativeBadge({ label = 'Indicative (Demo)' }: { label?: string }) {
  return (
    <span className="badge bg-brand-marigoldSoft text-[#8E560E] border border-brand-marigold/40">
      <AlertTriangle className="h-3.5 w-3.5 text-brand-goldDark" />
      {label}
    </span>
  );
}

export function GIBadge() {
  return (
    <span className="badge bg-brand-deep text-brand-goldLight border border-brand-gold/50">
      <Award className="h-3.5 w-3.5 text-brand-marigold" />
      GI Tagged
    </span>
  );
}

export function OrganicBadge() {
  return (
    <span className="badge bg-[#EEF5E1] text-[#3F6212] border border-[#BFD599]">
      <Sprout className="h-3.5 w-3.5 text-[#4D7C0F]" />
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
    <div className="rounded-xl border border-brand-marigold/45 bg-brand-marigoldSoft/70 px-4 py-3 text-xs sm:text-sm text-[#5C3A08] flex items-start gap-3">
      <AlertTriangle className="h-4 w-4 text-brand-saffron mt-0.5 shrink-0" />
      <div>
        <span className="font-bold">{title}:</span> {text}
      </div>
    </div>
  );
}
