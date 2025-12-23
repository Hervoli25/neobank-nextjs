'use client';

import { GlassPanel } from '@/components/ui/glass-panel';
import { Toggle } from '@/components/ui/toggle';
import { useState } from 'react';
import { CardData } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface CardControlsProps {
  card: CardData;
  onUpdate?: (updates: Partial<CardData>) => void;
}

export function CardControls({ card, onUpdate }: CardControlsProps) {
  const [onlinePayments, setOnlinePayments] = useState(card.onlinePaymentsEnabled);
  const [contactless, setContactless] = useState(card.contactlessEnabled);
  const [monthlyLimit, setMonthlyLimit] = useState(card.monthlyLimit);

  const handleOnlinePaymentsChange = (checked: boolean) => {
    setOnlinePayments(checked);
    onUpdate?.({ onlinePaymentsEnabled: checked });
  };

  const handleContactlessChange = (checked: boolean) => {
    setContactless(checked);
    onUpdate?.({ contactlessEnabled: checked });
  };

  const handleLimitChange = (value: number) => {
    setMonthlyLimit(value);
    onUpdate?.({ monthlyLimit: value });
  };

  const spendingPercentage = (card.currentMonthSpending / card.monthlyLimit) * 100;

  return (
    <GlassPanel>
      <h3 className="text-lg font-semibold text-white mb-6">Card Controls</h3>

      <div className="space-y-6">
        {/* Spending Limit */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Monthly Spending Limit</span>
            <span className="text-sm font-medium text-white">
              {formatCurrency(monthlyLimit)}
            </span>
          </div>
          <input
            type="range"
            min="1000"
            max="50000"
            step="1000"
            value={monthlyLimit}
            onChange={(e) => handleLimitChange(Number(e.target.value))}
            className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${(monthlyLimit / 50000) * 100}%, rgba(255,255,255,0.1) ${(monthlyLimit / 50000) * 100}%, rgba(255,255,255,0.1) 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>$1,000</span>
            <span>$50,000</span>
          </div>
        </div>

        {/* Current Spending */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Current Month Spending</span>
            <span className="text-sm font-medium text-white">
              {formatCurrency(card.currentMonthSpending)} / {formatCurrency(card.monthlyLimit)}
            </span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300"
              style={{ width: `${Math.min(spendingPercentage, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10"></div>

        {/* Toggle Controls */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
            <div>
              <p className="text-white font-medium">Online Payments</p>
              <p className="text-sm text-gray-400">Enable online transactions</p>
            </div>
            <Toggle
              checked={onlinePayments}
              onChange={handleOnlinePaymentsChange}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
            <div>
              <p className="text-white font-medium">Contactless Payments</p>
              <p className="text-sm text-gray-400">Enable tap to pay</p>
            </div>
            <Toggle
              checked={contactless}
              onChange={handleContactlessChange}
            />
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}

