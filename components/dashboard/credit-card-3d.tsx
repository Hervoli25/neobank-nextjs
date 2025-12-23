'use client';

import { useRef } from 'react';
import { useCardTilt } from '@/hooks/use-card-tilt';
import { formatCardNumber } from '@/lib/utils';
import { Wifi } from 'lucide-react';

interface CreditCard3DProps {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
}

export function CreditCard3D({ cardNumber, cardholderName, expiryDate }: CreditCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const transform = useCardTilt(cardRef);

  return (
    <div className="perspective-1000">
      <div
        ref={cardRef}
        className="preserve-3d transition-transform duration-200 ease-out"
        style={{ transform }}
      >
        <div className="relative w-full aspect-[1.586/1] rounded-2xl overflow-hidden card-shine">
          {/* Card background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
          
          {/* Noise texture */}
          <div className="absolute inset-0 noise-texture"></div>
          
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-br from-indigo-600 to-purple-600 opacity-50 blur-xl"></div>
          
          {/* Card content */}
          <div className="relative h-full p-6 flex flex-col justify-between">
            {/* Top section */}
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500"></div>
              </div>
              <Wifi className="w-8 h-8 text-white/80 rotate-90" />
            </div>
            
            {/* Card number */}
            <div className="space-y-4">
              <p className="text-white text-xl font-mono tracking-wider">
                {formatCardNumber(cardNumber)}
              </p>
              
              {/* Bottom info */}
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white/60 text-xs mb-1">Card Holder</p>
                  <p className="text-white font-medium">{cardholderName}</p>
                </div>
                <div>
                  <p className="text-white/60 text-xs mb-1">Expires</p>
                  <p className="text-white font-medium">{expiryDate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

