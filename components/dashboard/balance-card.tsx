'use client';

import { GlassPanel } from '@/components/ui/glass-panel';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp } from 'lucide-react';

interface BalanceCardProps {
  balance: number;
  percentageChange: number;
  progressPercentage: number;
  currency?: string;
}

export function BalanceCard({ 
  balance, 
  percentageChange, 
  progressPercentage,
  currency = 'USD' 
}: BalanceCardProps) {
  return (
    <GlassPanel className="relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl"></div>
      
      <div className="relative">
        <p className="text-sm text-gray-400 mb-2">Total Balance</p>
        <h2 className="text-4xl font-semibold text-white mb-4">
          {formatCurrency(balance, currency)}
        </h2>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/10">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm text-green-500 font-medium">
              +{percentageChange}%
            </span>
          </div>
          <span className="text-sm text-gray-400">vs last month</span>
        </div>
        
        {/* Progress bar */}
        <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </GlassPanel>
  );
}

