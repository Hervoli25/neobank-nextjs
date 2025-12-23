'use client';

import { GlassPanel } from '@/components/ui/glass-panel';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useState } from 'react';

interface ChartDataPoint {
  month: string;
  amount: number;
}

interface AnalyticsChartProps {
  data: ChartDataPoint[];
}

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  const [timeframe, setTimeframe] = useState<'year' | 'month'>('year');

  return (
    <GlassPanel>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Spending Analytics</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setTimeframe('month')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
              timeframe === 'month'
                ? 'bg-indigo-600 text-white'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setTimeframe('year')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
              timeframe === 'year'
                ? 'bg-indigo-600 text-white'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            Year
          </button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="month" 
              stroke="#666" 
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#666" 
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ fill: '#6366f1', r: 4 }}
              activeDot={{ r: 6 }}
              fill="url(#colorAmount)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassPanel>
  );
}

