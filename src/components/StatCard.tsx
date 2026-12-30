import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: LucideIcon;
  tone?: 'deep' | 'leaf' | 'amber' | 'neutral';
}

export function StatCard({ label, value, subtext, icon: Icon, tone = 'deep' }: StatCardProps) {
  const iconStyles =
    tone === 'leaf'
      ? 'bg-emerald-50 text-brand-mid'
      : tone === 'amber'
      ? 'bg-amber-50 text-amber-700'
      : tone === 'neutral'
      ? 'bg-gray-100 text-gray-700'
      : 'bg-brand-deep text-white';

  return (
    <div className="card p-5 flex items-start justify-between gap-4 hover:shadow-card transition-shadow">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</p>
        <p className="mt-2 text-2xl sm:text-3xl font-bold text-brand-ink truncate">{value}</p>
        {subtext && <p className="mt-1 text-xs text-gray-500 leading-snug">{subtext}</p>}
      </div>
      <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${iconStyles}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}
