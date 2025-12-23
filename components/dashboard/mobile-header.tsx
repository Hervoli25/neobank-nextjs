'use client';

import { Menu } from 'lucide-react';
import { useState } from 'react';

export function MobileHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="md:hidden flex items-center justify-between p-4 border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
          <span className="text-white font-bold">N</span>
        </div>
        <span className="text-lg font-semibold text-white">NeoBank</span>
      </div>
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
      >
        <Menu className="w-6 h-6 text-white" />
      </button>
    </header>
  );
}

