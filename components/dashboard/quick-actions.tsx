'use client';

import { Send, Download, CreditCard, Plus } from 'lucide-react';

const actions = [
  { icon: Send, label: 'Send', color: 'from-blue-500 to-cyan-500' },
  { icon: Download, label: 'Request', color: 'from-purple-500 to-pink-500' },
  { icon: CreditCard, label: 'Cards', color: 'from-orange-500 to-red-500' },
  { icon: Plus, label: 'More', color: 'from-green-500 to-emerald-500' },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <button
            key={action.label}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all duration-200 hover:scale-105"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm text-gray-300 font-medium">{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}

