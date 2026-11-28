import React, { useState } from 'react';
import { 
  CheckCircle, 
  MapPin, 
  Calendar, 
  Filter, 
  ExternalLink, 
  HeartHandshake, 
  Sparkles 
} from 'lucide-react';
import { groundWorkKhanpurUttarakhand } from '../data/partyData';
import { translations } from '../data/translations';

export default function WorkReportView({ lang }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const t = translations[lang];

  const categories = [
    { id: 'all', label: { hi: 'समस्त विकास कार्य', en: 'All Projects' } },
    { id: 'Women Welfare & Mass Wedding', label: { hi: '151 कन्या विवाह व मातृशक्ति', en: '151 Mass Weddings & Women' } },
    { id: 'Disaster Relief & Infrastructure', label: { hi: 'बाढ़ राहत व तटबंध', en: 'Flood Relief & Embankments' } },
    { id: 'Public Healthcare', label: { hi: 'मुफ्त स्वास्थ्य व नेत्र शिविर', en: 'Free Health & Eye Camps' } },
    { id: 'Youth & Sports', label: { hi: 'युवा खेल प्रोत्साहन', en: 'Youth & Sports' } },
    { id: 'Rural Infrastructure', label: { hi: 'ग्रामीण सड़कें व सोलर लाइट्स', en: 'Paved Roads & Solar' } }
  ];

  const filteredWork = selectedCategory === 'all' 
    ? groundWorkKhanpurUttarakhand 
    : groundWorkKhanpurUttarakhand.filter(w => w.category === selectedCategory);

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#FF671F] via-orange-600 to-[#0033A0] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'जमीनी विकास का लेखा-जोखा' : 'Ground Development Report Card'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {lang === 'hi' ? 'खानपुर से देवभूमि तक: जनसेवा का प्रमाण' : 'From Khanpur to Across Devbhoomi: Proof of Action'}
            </h1>
            <p className="text-sm sm:text-base text-orange-100">
              {lang === 'hi' 
                ? 'बाढ़ राहत, सुपर-स्पेशियलिटी स्वास्थ्य शिविर, पक्की सड़कें, सोलर रोशनी और किसानों के हक की अनवरत लड़ाई का फोटो-दस्तावेज।' 
                : 'Documented archive of ground-level flood relief, specialized healthcare camps, interlocking roads, and farmer welfare.'}
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex border-b border-gray-200 bg-white rounded-xl shadow-sm p-1.5 overflow-x-auto gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat.id 
                  ? 'bg-[#0033A0] text-white shadow' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredWork.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.title[lang]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-3 left-3 bg-[#046A38] text-white text-[10px] font-bold px-2.5 py-1 rounded shadow">
                    {item.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur text-orange-300 text-xs font-bold px-3 py-1 rounded-full border border-white/20">
                    {item.stats}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>वर्ष: {item.date}</span>
                    <span>•</span>
                    <span className="text-[#0033A0] font-semibold">खानपुर / हरिद्वार</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 font-devanagari group-hover:text-[#0033A0] transition-colors">
                    {item.title[lang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.desc[lang]}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span>जन निर्माण पार्टी सेवा कार्य</span>
                  {item.tweetUrl && (
                    <a 
                      href={item.tweetUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-[#0033A0] hover:text-[#FF671F] font-bold flex items-center gap-0.5 ml-2"
                    >
                      <span>𝕏 ट्वीट देखें</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </span>
                <span className="text-[#FF671F] font-bold">100% सत्यापित</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
