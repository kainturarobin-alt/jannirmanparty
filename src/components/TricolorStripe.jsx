import React from 'react';

export default function TricolorStripe({ className = "h-1.5" }) {
  return (
    <div className={`w-full flex ${className}`}>
      {/* Top/Left: Ambedkar Blue (#0033A0) */}
      <div className="flex-1 bg-[#0033A0]"></div>
      {/* Middle: Saffron / Kesariya (#FF671F) */}
      <div className="flex-1 bg-[#FF671F]"></div>
      {/* Bottom/Right: Emerald Green (#046A38) */}
      <div className="flex-1 bg-[#046A38]"></div>
    </div>
  );
}
