'use client';

import { GlassPanel } from '@/components/ui/glass-panel';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Snowflake } from 'lucide-react';
import { useState } from 'react';
import { CardData } from '@/types';
import { formatCardNumber } from '@/lib/utils';

interface CardVisualProps {
  card: CardData;
}

export function CardVisual({ card }: CardVisualProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <GlassPanel className="relative overflow-hidden">
      {/* Large Card Display */}
      <div className="relative w-full max-w-md mx-auto aspect-[1.586/1] rounded-2xl overflow-hidden">
        {/* Card background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
        
        {/* Noise texture */}
        <div className="absolute inset-0 noise-texture"></div>
        
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-br from-indigo-600 to-purple-600 opacity-50 blur-2xl"></div>
        
        {/* Card content */}
        <div className="relative h-full p-8 flex flex-col justify-between">
          {/* Top section */}
          <div className="flex justify-between items-start">
            <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500"></div>
            </div>
            <div className="text-right">
              <p className="text-white/60 text-sm mb-1">{card.cardType}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                card.cardStatus === 'active' ? 'bg-green-500/20 text-green-300' :
                card.cardStatus === 'frozen' ? 'bg-blue-500/20 text-blue-300' :
                'bg-red-500/20 text-red-300'
              }`}>
                {card.cardStatus}
              </span>
            </div>
          </div>
          
          {/* Card number */}
          <div className="space-y-6">
            <p className="text-white text-2xl font-mono tracking-wider">
              {showDetails ? card.cardNumber : formatCardNumber(card.cardNumber)}
            </p>
            
            {/* Bottom info */}
            <div className="flex justify-between items-end">
              <div>
                <p className="text-white/60 text-xs mb-1">Card Holder</p>
                <p className="text-white font-medium text-lg">{card.cardholderName}</p>
              </div>
              <div>
                <p className="text-white/60 text-xs mb-1">Expires</p>
                <p className="text-white font-medium text-lg">
                  {String(card.expiryMonth).padStart(2, '0')}/{String(card.expiryYear).slice(-2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <Button
          variant="secondary"
          className="flex-1"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
          {showDetails ? 'Hide' : 'Show'} Details
        </Button>
        <Button variant="secondary" className="flex-1">
          <Snowflake className="w-4 h-4 mr-2" />
          Freeze Card
        </Button>
      </div>
    </GlassPanel>
  );
}

