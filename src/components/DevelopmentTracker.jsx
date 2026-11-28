import React, { useEffect, useState } from 'react';
import { Users, CheckCircle, Building2, MapPin, TrendingUp } from 'lucide-react';
import { impactMetrics } from '../data/partyData';
import { translations } from '../data/translations';

const iconMap = {
  Users: Users,
  CheckCircle: CheckCircle,
  Building2: Building2,
  MapPin: MapPin
};

export default function DevelopmentTracker({ lang, setActiveTab }) {
  const t = translations[lang];

  return (
    <section className="py-16 bg-gradient-to-br from-[#002270] via-[#0033A0] to-[#046A38] text-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none"></div>
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-300 border border-white/20">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'जमीनी प्रभाव' : 'Verified On-Ground Progress'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black font-devanagari tracking-tight text-white">
            {t.impactTitle}
          </h2>
          <p className="text-sm sm:text-base text-blue-100">
            {t.impactSubtitle}
          </p>
        </div>

        {/* 4 Animated Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactMetrics.map((item) => {
            const Icon = iconMap[item.icon] || Users;
            return (
              <div 
                key={item.id} 
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center shadow-lg hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-tr from-[#FF671F] to-amber-400 flex items-center justify-center text-white mb-4 shadow-md group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <div className="text-3xl sm:text-4xl font-black tracking-tight text-white font-sans">
                  {item.count.toLocaleString('en-IN')}{item.suffix}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-orange-200 mt-2 font-devanagari">
                  {item.label[lang]}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner with Quick CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setActiveTab('work')}
            className="inline-flex items-center space-x-2 bg-[#FF671F] hover:bg-[#e0530a] text-white px-8 py-3 rounded-full font-bold text-sm shadow-xl hover:shadow-orange-500/40 transition"
          >
            <span>{lang === 'hi' ? 'खानपुर व उत्तराखंड विकास कार्यों का संपूर्ण ब्यौरा देखें' : 'Explore Detailed Work & Relief Report'}</span>
            <span>›</span>
          </button>
        </div>

      </div>
    </section>
  );
}
