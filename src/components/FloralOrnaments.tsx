import React from 'react';

/** Delicate South Indian jasmine blossom divider */
export function JasmineDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`heritage-divider ${className}`} aria-hidden="true">
      <svg width="42" height="22" viewBox="0 0 42 22" fill="none" className="shrink-0">
        <path d="M2 11 C8 5, 12 5, 16 11 C12 17, 8 17, 2 11 Z" fill="#2E7048" fillOpacity="0.6" />
        <path d="M40 11 C34 5, 30 5, 26 11 C30 17, 34 17, 40 11 Z" fill="#2E7048" fillOpacity="0.6" />
        <circle cx="21" cy="6" r="3.4" fill="#FFFDF8" stroke="#C48A25" strokeWidth="1" />
        <circle cx="26" cy="9.8" r="3.4" fill="#FFFDF8" stroke="#C48A25" strokeWidth="1" />
        <circle cx="24" cy="15.5" r="3.4" fill="#FFFDF8" stroke="#C48A25" strokeWidth="1" />
        <circle cx="18" cy="15.5" r="3.4" fill="#FFFDF8" stroke="#C48A25" strokeWidth="1" />
        <circle cx="16" cy="9.8" r="3.4" fill="#FFFDF8" stroke="#C48A25" strokeWidth="1" />
        <circle cx="21" cy="11.2" r="2.6" fill="#E09F1F" />
      </svg>
    </div>
  );
}

/** Subtle repeating mango-leaf & marigold torana border along top of header */
export function ToranaBorder() {
  return (
    <div
      className="no-print w-full h-3.5 overflow-hidden bg-brand-dark relative"
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="14"
        viewBox="0 0 1200 14"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full block"
      >
        <defs>
          <pattern id="torana" width="48" height="14" patternUnits="userSpaceOnUse">
            {/* Mango leaf */}
            <path d="M12 0 Q6 8 12 13 Q18 8 12 0 Z" fill="#2E7048" />
            <path d="M12 1 L12 11" stroke="#68A36D" strokeWidth="0.8" strokeOpacity="0.65" />
            {/* Second mango leaf */}
            <path d="M36 0 Q30 8 36 13 Q42 8 36 0 Z" fill="#1B5E3A" />
            <path d="M36 1 L36 11" stroke="#68A36D" strokeWidth="0.8" strokeOpacity="0.6" />
            {/* Marigold bead */}
            <circle cx="24" cy="4.5" r="3.2" fill="#E09F1F" />
            <circle cx="24" cy="4.5" r="1.4" fill="#FDF2D4" />
            {/* Floral jasmine dot */}
            <circle cx="0" cy="3" r="2" fill="#FCF8F0" fillOpacity="0.85" />
            <circle cx="48" cy="3" r="2" fill="#FCF8F0" fillOpacity="0.85" />
            {/* Connecting thread */}
            <path d="M0 1 Q12 4 24 1 T48 1" stroke="#ECCB7C" strokeWidth="0.9" fill="none" />
          </pattern>
        </defs>
        <rect width="1200" height="14" fill="url(#torana)" />
      </svg>
    </div>
  );
}

/** Delicate banana-leaf botanical corner sprig */
export function LeafCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path d="M6 6 Q48 10 74 44 Q40 46 6 6 Z" fill="#1B5E3A" fillOpacity="0.14" />
      <path d="M6 6 Q10 48 44 74 Q46 40 6 6 Z" fill="#2E7048" fillOpacity="0.12" />
      <path d="M6 6 L66 40" stroke="#C48A25" strokeOpacity="0.32" strokeWidth="1" />
      <path d="M6 6 L40 66" stroke="#C48A25" strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="14" cy="14" r="3.5" fill="#E09F1F" fillOpacity="0.55" />
      <circle cx="14" cy="14" r="1.4" fill="#FFFDF8" />
    </svg>
  );
}

/** Small 5-petal jasmine flower emblem */
export function JasmineFlowerIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="5.5" r="3.6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="18" cy="10" r="3.6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="15.8" cy="17.2" r="3.6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="8.2" cy="17.2" r="3.6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="6" cy="10" r="3.6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="12" cy="12" r="3" fill="#E09F1F" />
    </svg>
  );
}
