'use client';

import { GlassPanel } from '@/components/ui/glass-panel';
import { formatCurrency, formatDate } from '@/lib/utils';
import { TransactionData } from '@/types';
import * as Icons from 'lucide-react';

interface RecentTransactionsProps {
  transactions: TransactionData[];
  limit?: number;
}

export function RecentTransactions({ transactions, limit = 5 }: RecentTransactionsProps) {
  const displayTransactions = transactions.slice(0, limit);

  const getIconComponent = (iconName: string) => {
    // Convert icon name like "lucide:apple" to "Apple"
    const iconKey = iconName.split(':')[1] || 'Circle';
    const formattedKey = iconKey.charAt(0).toUpperCase() + iconKey.slice(1);
    const IconComponent = (Icons as any)[formattedKey] || Icons.Circle;
    return IconComponent;
  };

  return (
    <GlassPanel>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Transactions</h3>
        <button className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {displayTransactions.map((transaction) => {
          const Icon = getIconComponent(transaction.merchantIcon);
          const isPositive = transaction.type === 'credit';
          
          return (
            <div
              key={transaction.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-gray-400" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">
                  {transaction.merchantName}
                </p>
                <p className="text-sm text-gray-400">
                  {formatDate(transaction.date)}
                </p>
              </div>

              {/* Amount */}
              <div className="text-right">
                <p
                  className={`font-semibold ${
                    isPositive ? 'text-green-500' : 'text-white'
                  }`}
                >
                  {isPositive ? '+' : '-'}
                  {formatCurrency(Math.abs(transaction.amount))}
                </p>
                <span className="inline-block px-2 py-0.5 rounded text-xs bg-white/5 text-gray-400 capitalize">
                  {transaction.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassPanel>
  );
}

