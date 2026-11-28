import React, { useState } from 'react';
import { 
  Tv, 
  Play, 
  Users, 
  Radio, 
  Calendar, 
  Volume2, 
  Maximize2, 
  Share2, 
  ExternalLink 
} from 'lucide-react';
import { partyInfo } from '../data/partyData';
import { translations } from '../data/translations';

export default function LiveStreamBox({ lang }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const t = translations[lang];

  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-red-600/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5 animate-pulse text-red-500" />
              <span>{t.nowBroadcasting}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black font-devanagari tracking-tight text-white">
              {t.liveStreamTitle}
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-xl">
              {t.liveStreamSubtitle}
            </p>
          </div>

          <a 
            href={partyInfo.socialLinks.youtube} 
            target="_blank" 
            rel="noreferrer"
            className="self-start md:self-end flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition shadow-lg"
          >
            <Tv className="w-4 h-4" />
            <span>{t.watchOnYouTube}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Theater Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Video Box (2 cols) */}
          <div className="lg:col-span-2 bg-black rounded-2xl overflow-hidden border border-gray-800 shadow-2xl relative group">
            {/* Simulated Live Video Player */}
            <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1200" 
                alt="Live Rally Jan Nirman Party" 
                className="w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/60"></div>

              {/* Live Overlay Pill */}
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <span className="bg-red-600 text-white text-xs font-black px-2.5 py-1 rounded flex items-center gap-1.5 shadow">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  LIVE
                </span>
                <span className="bg-black/60 backdrop-blur text-white text-xs px-2.5 py-1 rounded flex items-center gap-1 border border-white/20">
                  <Users className="w-3.5 h-3.5 text-orange-400" />
                  <span>14,820 live watching</span>
                </span>
              </div>

              {/* Center Play/Pause Overlay */}
              <div 
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 flex items-center justify-center cursor-pointer"
              >
                {!isPlaying && (
                  <div className="w-16 h-16 rounded-full bg-[#FF671F] flex items-center justify-center text-white shadow-2xl transform hover:scale-110 transition">
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </div>
                )}
              </div>

              {/* Bottom Video Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center space-x-3">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1 hover:text-white"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                  <Volume2 className="w-4 h-4 hover:text-white cursor-pointer" />
                  <span className="text-white font-semibold">
                    {lang === 'hi' ? 'देहरादून महारैली: पूर्व विधायक उमेश कुमार का ऐतिहासिक संबोधन' : 'Dehradun Mega Rally: Umesh Kumar Live Address'}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="bg-red-500/20 text-red-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-500/30">1080p HD</span>
                  <Maximize2 className="w-4 h-4 hover:text-white cursor-pointer" />
                </div>
              </div>
            </div>

            {/* Video Description & Party Flag Slogan */}
            <div className="p-4 bg-gray-950 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="font-bold text-white text-sm sm:text-base font-devanagari">
                  {lang === 'hi' 
                    ? 'देवभूमि नवनिर्माण संकल्प सभा: सामाजिक न्याय, किसानों का हक और पलायन समाधान' 
                    : 'Devbhoomi Transformation Convention: Social Justice & Reverse Migration'}
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  जन निर्माण पार्टी आधिकारिक चैनल • {lang === 'hi' ? 'हरिद्वार व देहरादून से सीधा प्रसारण' : 'Streaming live from Haridwar & Dehradun'}
                </p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button 
                  onClick={() => alert(lang === 'hi' ? 'लिंक कॉपी हो गया!' : 'Link copied to clipboard!')}
                  className="flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                >
                  <Share2 className="w-3.5 h-3.5 text-orange-400" />
                  <span>{lang === 'hi' ? 'शेयर करें' : 'Share'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Side: Upcoming Rallies & Press Schedule (1 col) */}
          <div className="bg-gray-800/80 rounded-2xl p-5 border border-gray-700 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-orange-400 font-bold text-xs uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">
                <Calendar className="w-4 h-4" />
                <span>{lang === 'hi' ? 'आगामी जनसभाएं व कार्यक्रम' : 'Upcoming Rallies & Broadcasts'}</span>
              </div>

              <div className="space-y-3.5">
                <div className="p-3 bg-gray-900/80 rounded-xl border-l-4 border-[#0033A0]">
                  <span className="text-[10px] font-bold text-blue-300">01 DEC 2026 • 11:00 AM</span>
                  <h4 className="text-xs font-bold text-white mt-0.5">
                    {lang === 'hi' ? 'खानपुर जन सेवा शिविर एवं किसान संवाद' : 'Khanpur Public Camp & Farmer Dialogue'}
                  </h4>
                  <p className="text-[11px] text-gray-400 mt-1">
                    {lang === 'hi' ? 'स्थान: विधायक कैंप कार्यालय, खानपुर (हरिद्वार)' : 'Venue: MLA Camp Office, Khanpur'}
                  </p>
                </div>

                <div className="p-3 bg-gray-900/80 rounded-xl border-l-4 border-[#FF671F]">
                  <span className="text-[10px] font-bold text-orange-300">05 DEC 2026 • 02:00 PM</span>
                  <h4 className="text-xs font-bold text-white mt-0.5">
                    {lang === 'hi' ? 'मातृशक्ति सम्मेलन: महिला मोर्चा प्रदेश अधिवेशन' : 'Mahila Morcha State Convention'}
                  </h4>
                  <p className="text-[11px] text-gray-400 mt-1">
                    {lang === 'hi' ? 'अध्यक्षता: राष्ट्रीय अध्यक्ष श्रीमती सोनिया शर्मा' : 'Chaired by: Smt. Sonia Sharma'}
                  </p>
                </div>

                <div className="p-3 bg-gray-900/80 rounded-xl border-l-4 border-[#046A38]">
                  <span className="text-[10px] font-bold text-green-300">10 DEC 2026 • 03:30 PM</span>
                  <h4 className="text-xs font-bold text-white mt-0.5">
                    {lang === 'hi' ? 'कोटद्वार एवं श्रीनगर गढ़वाल युवा हुंकार सभा' : 'Garhwal Youth Conference'}
                  </h4>
                  <p className="text-[11px] text-gray-400 mt-1">
                    {lang === 'hi' ? 'स्थान: रामलीला मैदान, कोटद्वार (पौड़ी गढ़वाल)' : 'Venue: Kotdwar, Pauri Garhwal'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-700 text-center">
              <span className="text-[11px] text-gray-400 block">
                {lang === 'hi' ? 'सभी रैलियों का सीधा प्रसारण फेसबुक व यूट्यूब पर' : 'All events live streamed across social platforms'}
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
