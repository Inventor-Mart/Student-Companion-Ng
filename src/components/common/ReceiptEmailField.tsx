import React from 'react';
import { Mail } from 'lucide-react';

const GUEST_RECEIPT_EMAIL_KEY = 'sc_guest_receipt_email_v1';

export function getSavedGuestReceiptEmail(): string {
  try {
    if (typeof window === 'undefined') return '';
    return window.localStorage.getItem(GUEST_RECEIPT_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

export function saveGuestReceiptEmail(email: string): void {
  try {
    if (typeof window === 'undefined') return;
    const clean = email.trim();
    if (clean) {
      window.localStorage.setItem(GUEST_RECEIPT_EMAIL_KEY, clean);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function isValidReceiptEmail(email: string): boolean {
  const clean = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
}

interface ReceiptEmailFieldProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  id?: string;
  className?: string;
}

/**
 * Inline receipt email input shown inside Paystack checkout modals
 * when a visitor is paying during a 7-day trial without a signed-in account email.
 */
export const ReceiptEmailField: React.FC<ReceiptEmailFieldProps> = ({
  value,
  onChange,
  label = 'Receipt email for Paystack',
  id = 'paystack-receipt-email',
  className = '',
}) => {
  return (
    <div className={`rounded-xl border border-slate-700/80 bg-slate-900/80 p-3 space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-100"
      >
        <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>{label}</span>
      </label>
      <input
        id={id}
        type="email"
        inputMode="email"
        autoComplete="email"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          if (isValidReceiptEmail(e.target.value)) {
            saveGuestReceiptEmail(e.target.value);
          }
        }}
        placeholder="you@example.com"
        className="w-full rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-500/40"
      />
      <p className="text-[11px] text-slate-400 leading-snug">
        Paystack sends your official payment receipt to this email. No sign-in required to pay now.
      </p>
    </div>
  );
};
