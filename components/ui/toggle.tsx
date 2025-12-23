'use client';

import { cn } from '@/lib/utils';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export function Toggle({ checked, onChange, label, disabled = false }: ToggleProps) {
  return (
    <label className="flex items-center cursor-pointer">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
        />
        <div
          className={cn(
            'block w-14 h-8 rounded-full transition-colors duration-200',
            checked ? 'bg-indigo-600' : 'bg-gray-700'
          )}
        ></div>
        <div
          className={cn(
            'absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform duration-200',
            checked ? 'transform translate-x-6' : ''
          )}
        ></div>
      </div>
      {label && <span className="ml-3 text-sm text-gray-300">{label}</span>}
    </label>
  );
}

