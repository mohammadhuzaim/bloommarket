import React from 'react';
import { LucideIcon } from 'lucide-react';
import { LeafCorner } from './FloralOrnaments';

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
      ? 'bg-brand-soft text-brand-deep border border-brand-mid/20'
      : tone === 'amber'
      ? 'bg-brand-marigoldSoft text-[#8E560E] border border-brand-marigold/35'
      : tone === 'neutral'
      ? 'bg-brand-lotusSoft text-[#8E3247] border border-brand-lotus/25'
      : 'bg-brand-deep text-brand-goldLight border border-brand-gold/40';

  return (
    <div className="card relative overflow-hidden p-5 flex items-start justify-between gap-4 hover:shadow-card hover:-translate-y-0.5 transition-all duration-200">
      <LeafCorner className="absolute -bottom-6 -right-6 opacity-50 rotate-180 scale-75" />
      <div className="min-w-0 relative z-10">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brand-wood">{label}</p>
        <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-brand-ink truncate">
          {value}
        </p>
        {subtext && <p className="mt-1 text-xs text-brand-muted leading-snug">{subtext}</p>}
      </div>
      <div className={`relative z-10 h-11 w-11 rounded-full flex items-center justify-center shrink-0 shadow-sm ${iconStyles}`}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
}
