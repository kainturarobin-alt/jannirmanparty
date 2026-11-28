import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckCircle2, 
  Briefcase, 
  HeartPulse, 
  Tractor, 
  Building2, 
  Mountain,
  Share2
} from 'lucide-react';
import { manifestoChapters } from '../data/partyData';
import { translations } from '../data/translations';

const iconMap = [Briefcase, HeartPulse, Tractor, Building2, Mountain];

export default function ManifestoView({ lang }) {
  const [activeChapter, setActiveChapter] = useState(manifestoChapters[0].id);
  const t = translations[lang];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#046A38] via-emerald-900 to-[#0033A0] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-yellow-300">
              <FileText className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'आधिकारिक दृष्टि पत्र' : 'Official Manifesto'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {lang === 'hi' ? 'देवभूमि नवनिर्माण संकल्प पत्र' : 'Devbhoomi Transformation Manifesto'}
            </h1>
            <p className="text-sm sm:text-base text-green-100">
              {lang === 'hi' 
                ? 'उत्तराखंड के विकास का 5-सूत्रीय विजन: रोजगार, स्वास्थ्य, किसान समृद्धि, बाढ़ सुरक्षा और सख्त भू-कानून।' 
                : '5-pillar vision for Uttarakhand: Jobs, health, farmer prosperity, flood mitigation, and indigenous land laws.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => alert(lang === 'hi' ? 'हिंदी संकल्प पत्र PDF डाउनलोड शुरू...' : 'Downloading Hindi Manifesto PDF...')}
              className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-5 py-3 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>{lang === 'hi' ? 'घोषणा पत्र (हिंदी PDF)' : 'Manifesto (Hindi PDF)'}</span>
            </button>
            <button
              onClick={() => alert(lang === 'hi' ? 'English Manifesto PDF downloading...' : 'Downloading English Manifesto PDF...')}
              className="bg-white/15 hover:bg-white/25 text-white px-5 py-3 rounded-xl font-bold text-xs border border-white/30 transition flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Manifesto (English PDF)</span>
            </button>
          </div>
        </div>

        {/* Chapters Tabs and Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: 5 Pillars List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider px-2">
              {lang === 'hi' ? 'संकल्प पत्र के 5 प्रमुख अध्याय' : '5 Core Manifesto Chapters'}
            </h3>
            {manifestoChapters.map((chapter, idx) => {
              const Icon = iconMap[idx] || FileText;
              return (
                <div
                  key={chapter.id}
                  onClick={() => setActiveChapter(chapter.id)}
                  className={`p-4 rounded-xl cursor-pointer border transition-all flex items-center space-x-3.5 ${
                    activeChapter === chapter.id 
                      ? 'bg-[#0033A0] text-white border-[#0033A0] shadow-md' 
                      : 'bg-white text-gray-800 border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    activeChapter === chapter.id ? 'bg-white/20 text-orange-300' : 'bg-blue-50 text-[#0033A0]'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-xs sm:text-sm font-devanagari">
                    {chapter.title[lang]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right: Selected Chapter Commitments (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {manifestoChapters.filter(c => c.id === activeChapter).map((chapter) => (
              <div key={chapter.id} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6 animate-fadeIn">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-xs font-black text-[#FF671F] uppercase tracking-wider">नीतिगत प्रतिबद्धताएं</span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0033A0] font-devanagari mt-1">
                    {chapter.title[lang]}
                  </h2>
                </div>

                <div className="space-y-4">
                  {chapter.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start space-x-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <div className="w-6 h-6 rounded-full bg-[#046A38] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        ✓
                      </div>
                      <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                        {pt[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Slogan strip */}
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl flex items-center justify-between text-xs text-orange-950 font-bold">
                  <span>"जन परिवर्तन से जन निर्माण | वादा नहीं, पक्का काम"</span>
                  <button 
                    onClick={() => alert(lang === 'hi' ? 'संकल्प पत्र लिंक कॉपी हो गया!' : 'Manifesto link copied!')}
                    className="text-[#FF671F] hover:underline flex items-center gap-1"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>शेयर करें</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
