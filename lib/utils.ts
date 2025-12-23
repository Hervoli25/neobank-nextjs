import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number | string, currency: string = 'USD'): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(numAmount);
}

export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(dateObj);
}

export function formatCardNumber(cardNumber: string): string {
  // Format: **** **** **** 1234
  const last4 = cardNumber.slice(-4);
  return `**** **** **** ${last4}`;
}

export function maskCardNumber(cardNumber: string): string {
  // Show only last 4 digits
  return cardNumber.replace(/\d(?=\d{4})/g, '*');
}

