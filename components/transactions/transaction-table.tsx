'use client';

import { GlassPanel } from '@/components/ui/glass-panel';
import { formatCurrency, formatDate } from '@/lib/utils';
import { TransactionData } from '@/types';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';
import * as Icons from 'lucide-react';

interface TransactionTableProps {
  transactions: TransactionData[];
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter((transaction) =>
    transaction.merchantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getIconComponent = (iconName: string) => {
    const iconKey = iconName.split(':')[1] || 'Circle';
    const formattedKey = iconKey.charAt(0).toUpperCase() + iconKey.slice(1);
    const IconComponent = (Icons as any)[formattedKey] || Icons.Circle;
    return IconComponent;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      electronics: 'bg-blue-500/10 text-blue-400',
      food: 'bg-orange-500/10 text-orange-400',
      software: 'bg-purple-500/10 text-purple-400',
      income: 'bg-green-500/10 text-green-400',
      transfer: 'bg-indigo-500/10 text-indigo-400',
      entertainment: 'bg-pink-500/10 text-pink-400',
      shopping: 'bg-yellow-500/10 text-yellow-400',
      other: 'bg-gray-500/10 text-gray-400',
    };
    return colors[category] || colors.other;
  };

  return (
    <GlassPanel>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h3 className="text-lg font-semibold text-white">All Transactions</h3>
        
        <div className="flex gap-3">
          {/* Search */}
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          
          {/* Filter Button */}
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="hidden md:inline">Filter</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Merchant</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Date</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Category</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => {
              const Icon = getIconComponent(transaction.merchantIcon);
              const isPositive = transaction.type === 'credit';
              
              return (
                <tr
                  key={transaction.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-gray-400" />
                      </div>
                      <span className="text-white font-medium">{transaction.merchantName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-400">{formatDate(transaction.date)}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${getCategoryColor(transaction.category)}`}>
                      {transaction.category}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className={`font-semibold ${isPositive ? 'text-green-500' : 'text-white'}`}>
                      {isPositive ? '+' : '-'}
                      {formatCurrency(Math.abs(transaction.amount))}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredTransactions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No transactions found</p>
        </div>
      )}
    </GlassPanel>
  );
}

