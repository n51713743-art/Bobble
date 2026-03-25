import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.slice(0, length) + '...' : str;
}

export function generateId(): string {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function calculateCommission(price: number, rate = 0.1): number {
  return Math.round(price * rate);
}

export function calculateSellerEarning(price: number, rate = 0.1): number {
  return Math.round(price * (1 - rate));
}
