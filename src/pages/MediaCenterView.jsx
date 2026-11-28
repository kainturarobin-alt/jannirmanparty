import React, { useState } from 'react';
import { 
  Tv, 
  Search, 
  Calendar, 
  Tag, 
  ExternalLink, 
  Camera, 
  Video, 
  Mail, 
  Download,
  Share2
} from 'lucide-react';
import { latestNews, partyInfo } from '../data/partyData';
import { translations } from '../data/translations';

export default function MediaCenterView({ lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[lang];

  const categories = [
    { id: 'all', label: { hi: 'समस्त विज्ञप्तियां', en: 'All Releases' } },
    { id: 'The Umesh Kumar Show', label: { hi: 'The Umesh Kumar Show (इंटरव्यू)', en: 'The Umesh Kumar Show' } },
    { id: 'Party News', label: { hi: 'पार्टी समाचार', en: 'Party News' } },
    { id: 'Kisan Morcha', label: { hi: 'किसान मोर्चा', en: 'Kisan Morcha' } },
    { id: 'Youth Movement', label: { hi: 'युवा आंदोलन', en: 'Youth Movement' } },
    { id: 'E-Governance', label: { hi: 'डिजिटल जन संवाद', en: 'E-Governance' } }
  ];

  const filteredNews = latestNews.filter(n => {
    if (activeCategory !== 'all' && n.category !== activeCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return n.title[lang].toLowerCase().includes(q) || n.summary[lang].toLowerCase().includes(q);
  });

  const photoGallery = [
    { title: 'देहरादून विशाल कार्यकर्ता सम्मेलन', date: '25 Nov 2026', img: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=600' },
    { title: 'खानपुर बाढ़ राहत सामग्री वितरण', date: '20 Nov 2026', img: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&q=80&w=600' },
    { title: 'निःशुल्क चिकित्सा एवं स्वास्थ्य शिविर', date: '15 Nov 2026', img: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600' },
    { title: 'युवा रोजगार महा-पंचायत व हस्ताक्षर अभियान', date: '10 Nov 2026', img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600' }
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0033A0] via-blue-900 to-[#FF671F] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-orange-300">
              <Tv className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'आधिकारिक मीडिया केंद्र' : 'Official Media Center'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {t.mediaPress} & {t.mediaGallery}
            </h1>
            <p className="text-sm sm:text-base text-blue-100">
              {lang === 'hi' 
                ? 'आधिकारिक प्रेस विज्ञप्तियां, समाचार कवरेज, हाई-रेजोल्यूशन फोटो व वीडियो गैलरी' 
                : 'Official press statements, ground event coverage, and multimedia photo archives.'}
            </p>
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex border-b sm:border-b-0 border-gray-200 overflow-x-auto gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  activeCategory === cat.id 
                    ? 'bg-[#0033A0] text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {cat.label[lang]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'प्रेस विज्ञप्ति खोजें...' : 'Search releases...'}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
            />
          </div>
        </div>

        {/* Press Releases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredNews.map((news) => (
            <div 
              key={news.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img 
                    src={news.image} 
                    alt={news.title[lang]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-3 left-3 bg-[#FF671F] text-white text-[10px] font-bold px-2.5 py-1 rounded shadow">
                    {news.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{news.date}</span>
                    <span>•</span>
                    <span className="text-[#0033A0] font-semibold">राज्य केंद्रीय कार्यालय</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-devanagari group-hover:text-[#0033A0] transition-colors leading-snug">
                    {news.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {news.summary[lang]}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs font-semibold">
                <button
                  onClick={() => alert(`Full press release: ${news.title[lang]}`)}
                  className="text-[#0033A0] hover:text-[#FF671F] font-bold"
                >
                  पूरी विज्ञप्ति पढ़ें ›
                </button>
                <button
                  onClick={() => alert('Press release link copied!')}
                  className="text-gray-400 hover:text-gray-700"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* High-Res Photo Gallery Section */}
        <div className="space-y-6 pt-6">
          <div className="border-b border-gray-200 pb-3 flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-black text-gray-900 font-devanagari">
                {lang === 'hi' ? 'फोटो एवं मीडिया गैलरी' : 'High-Res Photo Gallery'}
              </h2>
              <p className="text-xs text-gray-500">
                {lang === 'hi' ? 'उत्तराखंड के विभिन्न जनपदों में आयोजित पार्टी कार्यक्रमों के छायाचित्र' : 'Official event photographs from across Uttarakhand'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {photoGallery.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition group">
                <div className="h-44 overflow-hidden relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2 left-2 text-[10px] text-orange-200 font-bold">{item.date}</span>
                </div>
                <div className="p-3">
                  <h4 className="text-xs font-bold text-gray-800 line-clamp-1">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Queries / Press Accreditation Box */}
        <div className="p-6 bg-[#0033A0] text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-base font-devanagari">
              {lang === 'hi' ? 'पत्रकार एवं मीडिया संपर्क' : 'Press & Media Inquiries'}
            </h4>
            <p className="text-xs text-blue-200">
              मान्यता प्राप्त पत्रकारों व समाचार एजेंसियों के लिए आधिकारिक प्रवक्ता संपर्क: {partyInfo.contacts.mediaEmail}
            </p>
          </div>
          <a
            href={`mailto:${partyInfo.contacts.mediaEmail}`}
            className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-5 py-2.5 rounded-xl font-bold text-xs transition shrink-0"
          >
            मीडिया सेल से संपर्क करें
          </a>
        </div>

      </div>
    </div>
  );
}
