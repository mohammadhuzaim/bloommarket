import React from 'react';
import { X, CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { useApp } from '../store/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;

  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0">
      {toasts.map((t) => {
        const icon =
          t.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 text-brand-leaf shrink-0" />
          ) : t.type === 'error' ? (
            <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
          ) : (
            <Info className="h-5 w-5 text-blue-500 shrink-0" />
          );
        return (
          <div
            key={t.id}
            className="flex items-start gap-3 rounded-xl border border-brand-border bg-white px-4 py-3 shadow-elevated text-sm text-brand-ink"
          >
            {icon}
            <p className="flex-1 leading-snug font-medium">{t.text}</p>
            <button
              onClick={() => dismissToast(t.id)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
