import React from 'react';
import { leadership } from '../data/partyData';
import { translations } from '../data/translations';
import { ArrowRight, Award, Shield, CheckCircle } from 'lucide-react';
import LeaderAvatar from './LeaderAvatar';

export default function LeadershipShowcase({ lang, setActiveTab }) {
  const t = translations[lang];
  const primaryLeaders = leadership.filter(l => l.isPrimary);
  const otherLeaders = leadership.filter(l => !l.isPrimary).slice(0, 4);

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-[#FF671F] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>{lang === 'hi' ? 'मार्गदर्शक एवं नेतृत्व' : 'Guiding Force'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 font-devanagari tracking-tight">
              {t.leadershipTitle}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xl">
              {t.leadershipSubtitle}
            </p>
          </div>

          <button
            onClick={() => setActiveTab('leadership')}
            className="self-start md:self-end flex items-center space-x-1.5 text-sm font-bold text-[#0033A0] hover:text-[#FF671F] transition-colors group"
          >
            <span>{lang === 'hi' ? 'समस्त 70 विधानसभा व जिला प्रभारी देखें' : 'View All 70 Constituencies & Office Bearers'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Primary Leadership Duo Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {primaryLeaders.map((leader) => (
            <div 
              key={leader.id} 
              className="bg-gradient-to-br from-white via-blue-50/20 to-orange-50/20 border-2 border-gray-100 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row group"
            >
              <div className="w-full sm:w-2/5 relative h-64 sm:h-auto overflow-hidden bg-gray-100 flex items-center justify-center">
                <LeaderAvatar 
                  src={leader.image} 
                  name={leader.name[lang]} 
                  role={leader.role[lang]} 
                  isPrimary={true}
                  gender={leader.gender}
                  className="w-full h-full"
                />
                <div className="absolute top-3 left-3 bg-[#0033A0] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow z-10">
                  JNP LEADER
                </div>
              </div>

              <div className="w-full sm:w-3/5 p-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="inline-block bg-[#FF671F]/10 text-[#FF671F] font-bold text-xs px-2.5 py-0.5 rounded">
                    {leader.role[lang]}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0033A0] font-devanagari">
                    {leader.name[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {leader.bio[lang]}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={() => setActiveTab('leadership')}
                    className="text-xs font-bold text-[#0033A0] hover:text-[#FF671F] flex items-center gap-1"
                  >
                    <span>{t.viewProfile}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-gray-400 font-semibold">जन निर्माण पार्टी</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* State Executive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherLeaders.map((leader) => (
            <div 
              key={leader.id} 
              className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition text-center flex flex-col items-center group"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-orange-200 p-0.5 group-hover:border-[#0033A0] transition-colors flex items-center justify-center">
                <LeaderAvatar 
                  src={leader.image} 
                  name={leader.name[lang]} 
                  role={leader.role[lang]} 
                  gender={leader.gender}
                  className="w-full h-full rounded-full" 
                />
              </div>
              <h4 className="font-bold text-gray-900 text-sm font-devanagari">{leader.name[lang]}</h4>
              <p className="text-[11px] text-[#FF671F] font-semibold mt-0.5 mb-2">{leader.role[lang]}</p>
              <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{leader.bio[lang]}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
