import React from 'react';
import { 
  Scale, 
  Briefcase, 
  HeartPulse, 
  Tractor, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react';
import { coreIdeologyPillars } from '../data/partyData';
import { translations } from '../data/translations';

const iconMap = {
  Scale: Scale,
  Briefcase: Briefcase,
  HeartPulse: HeartPulse,
  Tractor: Tractor,
  ShieldCheck: ShieldCheck,
  CheckCircle2: CheckCircle2
};

export default function IdeologyPillars({ lang, setActiveTab }) {
  const t = translations[lang];

  const getBorderColor = (theme) => {
    switch (theme) {
      case 'blue': return 'border-t-4 border-[#0033A0] hover:shadow-blue-500/10';
      case 'saffron': return 'border-t-4 border-[#FF671F] hover:shadow-orange-500/10';
      case 'green': return 'border-t-4 border-[#046A38] hover:shadow-emerald-500/10';
      default: return 'border-t-4 border-[#0033A0]';
    }
  };

  const getIconColor = (theme) => {
    switch (theme) {
      case 'blue': return 'text-[#0033A0] bg-blue-50';
      case 'saffron': return 'text-[#FF671F] bg-orange-50';
      case 'green': return 'text-[#046A38] bg-green-50';
      default: return 'text-[#0033A0] bg-blue-50';
    }
  };

  return (
    <section className="py-16 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0033A0] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>{lang === 'hi' ? 'मूल सिद्धांत' : 'Core Principles'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-gray-900 font-devanagari tracking-tight">
            {t.ideologyTitle}
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            {t.ideologySubtitle}
          </p>
          <div className="w-24 h-1.5 mx-auto flex rounded-full overflow-hidden mt-3">
            <div className="flex-1 bg-[#0033A0]"></div>
            <div className="flex-1 bg-[#FF671F]"></div>
            <div className="flex-1 bg-[#046A38]"></div>
          </div>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreIdeologyPillars.map((pillar) => {
            const IconComponent = iconMap[pillar.icon] || Scale;
            return (
              <div 
                key={pillar.id}
                className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 ${getBorderColor(pillar.theme)} flex flex-col justify-between group`}
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${getIconColor(pillar.theme)}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#0033A0] transition-colors">
                    {pillar.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {pillar.desc[lang]}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                  <button 
                    onClick={() => setActiveTab('manifesto')}
                    className="text-xs font-bold text-[#FF671F] group-hover:translate-x-1 transition-transform flex items-center gap-1"
                  >
                    <span>{lang === 'hi' ? 'घोषणा पत्र में देखें' : 'Read in Manifesto'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] uppercase font-bold text-gray-400">JNP PLEDGE</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
