import { CropCategory, OrderStatus, PaymentStatus } from '../types';

export const CROP_CATEGORIES: CropCategory[] = [
  'Udupi Mallige',
  'Other Jasmine Varieties',
  'Rose',
  'Marigold',
  'Orchids',
  'Medicinal & Aromatic Plants',
];

export const UDUPI_LOCATIONS: string[] = [
  'Shankarapura',
  'Shirva',
  'Innanje',
  'Katapady',
  'Kaup',
  'Udupi Town',
  'Kundapura',
  'Brahmavar',
];

export const CROP_IMAGES: Record<CropCategory, string> = {
  'Udupi Mallige': '/images/crop-udupi-mallige.jpg',
  'Other Jasmine Varieties': '/images/crop-jasmine.jpg',
  Rose: '/images/crop-rose.jpg',
  Marigold: '/images/crop-marigold.jpg',
  Orchids: '/images/crop-orchids.jpg',
  'Medicinal & Aromatic Plants': '/images/crop-aromatic.jpg',
};

export function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function pctChange(current: number, previous: number): number {
  if (!previous) return 0;
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

export function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`.toUpperCase();
}

export function orderStatusStyle(status: OrderStatus): string {
  switch (status) {
    case 'Pending':
      return 'bg-amber-50 text-amber-800 border border-amber-200';
    case 'Accepted':
      return 'bg-blue-50 text-blue-800 border border-blue-200';
    case 'Confirmed':
      return 'bg-emerald-50 text-emerald-800 border border-emerald-200';
    case 'Ready for Pickup':
      return 'bg-purple-50 text-purple-800 border border-purple-200';
    case 'Delivered':
      return 'bg-teal-50 text-teal-800 border border-teal-200';
    case 'Payment Completed':
      return 'bg-brand-deep text-white border border-brand-deep';
    case 'Cancelled':
      return 'bg-red-50 text-red-700 border border-red-200';
    default:
      return 'bg-gray-100 text-gray-700 border border-gray-200';
  }
}

export function paymentStatusStyle(status: PaymentStatus): string {
  switch (status) {
    case 'Paid (Demo)':
      return 'bg-green-100 text-green-800';
    case 'Escrow Initiated (Demo)':
      return 'bg-blue-100 text-blue-800';
    case 'Refunded (Demo)':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-amber-100 text-amber-800';
  }
}

export const ORDER_WORKFLOW_STEPS: OrderStatus[] = [
  'Pending',
  'Accepted',
  'Confirmed',
  'Ready for Pickup',
  'Delivered',
  'Payment Completed',
];

export function todayISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}
