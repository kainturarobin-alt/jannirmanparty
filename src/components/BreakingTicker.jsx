import React from 'react';
import { Megaphone, Flame } from 'lucide-react';
import { breakingAnnouncements } from '../data/partyData';

export default function BreakingTicker({ lang, setActiveTab }) {
  return (
    <div className="bg-[#002270] text-white flex items-stretch border-y border-blue-900 shadow-inner overflow-hidden select-none">
      {/* Ticker Label / Badge */}
      <div className="bg-[#FF671F] px-3.5 sm:px-5 py-2.5 flex items-center space-x-2 shrink-0 z-10 shadow-md">
        <Flame className="w-4 h-4 text-yellow-200 animate-bounce" />
        <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">
          {lang === 'hi' ? 'ताजा समाचार' : 'Breaking Updates'}
        </span>
      </div>

      {/* Marquee Content */}
      <div className="overflow-hidden relative w-full flex items-center py-2">
        <div className="animate-ticker flex items-center space-x-12 text-xs sm:text-sm font-medium">
          {breakingAnnouncements.concat(breakingAnnouncements).map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center space-x-2 cursor-pointer hover:text-orange-300 transition shrink-0"
              onClick={() => setActiveTab && setActiveTab('media')}
            >
              <span className="text-gray-100">{item[lang]}</span>
              <span className="text-orange-400 font-bold ml-4">★★★</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
