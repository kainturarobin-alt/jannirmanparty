import React, { useState, useEffect } from 'react';
import { 
  Megaphone, 
  Pin, 
  Calendar, 
  MapPin, 
  User, 
  Search, 
  ArrowRight, 
  Share2, 
  Printer, 
  X, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Filter,
  PlusCircle,
  FileText
} from 'lucide-react';
import { getAnnouncements } from '../utils/announcementsStore';

export default function UpdatesAnnouncementsSection({ lang, setActiveTab }) {
  const [announcements, setAnnouncements] = useState(() => getAnnouncements());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Sync real-time when party team adds/edits in CRM
  useEffect(() => {
    const handleUpdate = (e) => {
      if (e.detail) {
        setAnnouncements(e.detail);
      } else {
        setAnnouncements(getAnnouncements());
      }
    };

    window.addEventListener('jnp_announcements_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('jnp_announcements_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const categories = [
    { id: 'all', label: { hi: 'समस्त घोषणाएं', en: 'All Updates' } },
    { id: 'pinned', label: { hi: '📌 मुख्य घोषणाएं', en: '📌 Pinned' } },
    { id: 'Rally & Yatra', label: { hi: 'जनसभा व यात्रा', en: 'Rallies & Yatras' } },
    { id: 'Public Welfare', label: { hi: 'जन कल्याण व सेवा', en: 'Public Welfare' } },
    { id: 'Organization', label: { hi: 'संगठन विस्तार', en: 'Organization' } },
    { id: 'Press Release', label: { hi: 'प्रेस विज्ञप्तियां', en: 'Press Releases' } },
    { id: 'Kisan Morcha', label: { hi: 'किसान मोर्चा', en: 'Kisan Morcha' } }
  ];

  // Filtering logic
  const filteredList = announcements.filter(item => {
    if (item.status && item.status !== 'published') return false;

    if (selectedCategory === 'pinned' && !item.pinned) return false;
    if (selectedCategory !== 'all' && selectedCategory !== 'pinned' && item.category !== selectedCategory) {
      return false;
    }

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const title = (item.title[lang] || item.title.hi || '').toLowerCase();
    const summary = (item.summary[lang] || item.summary.hi || '').toLowerCase();
    const author = (item.author || '').toLowerCase();
    const loc = (item.location || '').toLowerCase();
    return title.includes(q) || summary.includes(q) || author.includes(q) || loc.includes(q);
  });

  const handleShareWhatsApp = (item) => {
    const text = encodeURIComponent(
      `📢 *जन निर्माण पार्टी - आधिकारिक घोषणा*\n\n*${item.title[lang] || item.title.hi}*\n\n${item.summary[lang] || item.summary.hi}\n\n📍 स्थान: ${item.location || 'उत्तराखंड'}\n🗓️ दिनांक: ${item.date}\nजारीकर्ता: ${item.author}\n\nविस्तृत जानकारी के लिए आधिकारिक पोर्टल पर देखें:\nhttps://jannirmanparty.org`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleCopyLink = (item) => {
    navigator.clipboard.writeText(window.location.origin + '#updates');
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="updates" className="py-14 bg-gradient-to-b from-white via-slate-50 to-blue-50/30 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-600 to-[#FF671F] text-white px-3.5 py-1 rounded-full text-xs font-black shadow-sm">
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              <Megaphone className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'लाइव पार्टी बुलेटिन' : 'LIVE PARTY BULLETIN'}</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-black text-gray-950 font-devanagari tracking-tight">
              {lang === 'hi' ? 'ताजा अपडेट्स एवं आधिकारिक घोषणाएं' : 'Latest Updates & Official Announcements'}
            </h2>
            
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              {lang === 'hi'
                ? 'पार्टी केंद्रीय समिति, मुख्य संरक्षक श्री उमेश कुमार जी एवं राष्ट्रीय अध्यक्षा श्रीमती सोनिया शर्मा जी द्वारा जारी आधिकारिक निर्णय, जनसभाएं एवं प्रेस विज्ञप्तियां।'
                : 'Real-time policy declarations, mass outreach schedules, and organizational resolutions published directly by Party IT Cell & Leadership.'}
            </p>
          </div>

          {/* Shortcut to CRM / CMS for party team */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setActiveTab('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-blue-900 hover:bg-[#0033A0] text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow transition flex items-center space-x-1.5"
              title="पार्टी आईटी सेल CMS व CRM पर घोषणा प्रबंधित करें"
            >
              <PlusCircle className="w-4 h-4 text-orange-400" />
              <span>{lang === 'hi' ? 'पार्टी टीम घोषणा प्रबंधक' : 'Manage Announcements in CRM'}</span>
            </button>
          </div>
        </div>

        {/* Filter Pills and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-sm">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#0033A0] text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100 bg-gray-50'
                }`}
              >
                {cat.label[lang] || cat.label.hi}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'घोषणा, स्थान या विषय खोजें...' : 'Search announcements...'}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
            />
          </div>
        </div>

        {/* Announcements Cards Grid */}
        {filteredList.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center text-gray-500 space-y-3">
            <Megaphone className="w-10 h-10 text-gray-400 mx-auto" />
            <p className="font-bold text-sm">इस श्रेणी में कोई घोषणा उपलब्ध नहीं है।</p>
            <button 
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-xs text-[#0033A0] font-bold underline"
            >
              सभी घोषणाएं देखें
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredList.map((item) => {
              const isPinned = item.pinned;
              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative group hover:shadow-xl ${
                    isPinned 
                      ? 'border-amber-400 ring-2 ring-amber-300/40 shadow-md' 
                      : 'border-gray-200 hover:border-blue-400 shadow-sm'
                  }`}
                >
                  {/* Top Badge Strip */}
                  <div className="p-4 pb-2 flex items-center justify-between gap-2 border-b border-gray-100">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {isPinned && (
                        <span className="inline-flex items-center gap-1 bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-md shadow-sm">
                          <Pin className="w-2.5 h-2.5" />
                          <span>पिन की गई मुख्य घोषणा</span>
                        </span>
                      )}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${item.tagColor || 'bg-blue-100 text-[#0033A0]'}`}>
                        {item.tag || item.category}
                      </span>
                    </div>

                    <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1 shrink-0">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  {/* Card Main Body */}
                  <div className="p-5 space-y-3 flex-1 flex flex-col">
                    <h3 
                      onClick={() => setActiveModalItem(item)}
                      className="font-black text-gray-900 text-base leading-snug group-hover:text-[#0033A0] transition-colors cursor-pointer font-devanagari line-clamp-2"
                    >
                      {item.title[lang] || item.title.hi}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed flex-1">
                      {item.summary[lang] || item.summary.hi}
                    </p>

                    {/* Metadata Footer */}
                    <div className="pt-3 border-t border-gray-100 flex flex-col gap-1.5 text-[11px] text-gray-500">
                      <div className="flex items-center gap-1.5 text-gray-700 font-semibold truncate">
                        <User className="w-3 h-3 text-[#0033A0] shrink-0" />
                        <span className="truncate">{item.author}</span>
                      </div>
                      {item.location && (
                        <div className="flex items-center gap-1.5 text-gray-500 truncate">
                          <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                    <button
                      onClick={() => setActiveModalItem(item)}
                      className="text-[#0033A0] hover:text-blue-800 font-black flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>{lang === 'hi' ? 'विस्तार से पढ़ें' : 'Read Full Notice'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleShareWhatsApp(item)}
                        className="p-1.5 text-green-700 hover:bg-green-100 rounded-lg transition"
                        title="व्हाट्सएप पर शेयर करें"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleCopyLink(item)}
                        className="p-1.5 text-gray-600 hover:bg-gray-200 rounded-lg transition"
                        title="लिंक कॉपी करें"
                      >
                        {copiedId === item.id ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                        ) : (
                          <ExternalLink className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Full Announcement Detail Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
          <div className="relative max-w-3xl w-full my-auto bg-white rounded-3xl shadow-2xl border-4 border-amber-600/30 overflow-hidden text-left font-devanagari">
            
            {/* Top Tricolor Accent Stripe */}
            <div className="h-2 w-full grid grid-cols-3">
              <div className="bg-[#0033A0]"></div>
              <div className="bg-[#FF671F]"></div>
              <div className="bg-[#046A38]"></div>
            </div>

            {/* Modal Header */}
            <div className="p-6 pb-4 border-b border-gray-200 bg-amber-50/40 flex justify-between items-start gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${activeModalItem.tagColor || 'bg-blue-100 text-[#0033A0]'}`}>
                    {activeModalItem.tag || activeModalItem.category}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{activeModalItem.date}</span>
                  </span>
                  {activeModalItem.location && (
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-500" />
                      <span>{activeModalItem.location}</span>
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug">
                  {activeModalItem.title[lang] || activeModalItem.title.hi}
                </h2>
              </div>

              <button
                onClick={() => setActiveModalItem(null)}
                className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto text-sm leading-relaxed text-gray-800">
              
              {/* Official Seal / Issuer Tag */}
              <div className="bg-blue-50/70 border border-blue-200 p-3.5 rounded-xl flex items-center justify-between text-xs text-blue-900">
                <div className="flex items-center space-x-2 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-[#046A38]" />
                  <span>आधिकारिक जारीकर्ता: <strong>{activeModalItem.author}</strong> ({activeModalItem.authorRole || 'जन निर्माण पार्टी'})</span>
                </div>
                <span className="text-[10px] font-bold bg-[#0033A0] text-white px-2 py-0.5 rounded">
                  सत्यापित विज्ञप्ति
                </span>
              </div>

              {/* Summary Highlight */}
              <div className="bg-amber-50/60 border-l-4 border-[#FF671F] p-4 text-amber-950 font-medium text-xs sm:text-sm italic rounded-r-xl">
                {activeModalItem.summary[lang] || activeModalItem.summary.hi}
              </div>

              {/* Full Content */}
              <div className="whitespace-pre-line font-sans text-gray-700 leading-relaxed text-sm sm:text-base">
                {activeModalItem.content?.[lang] || activeModalItem.content?.hi || activeModalItem.summary[lang] || activeModalItem.summary.hi}
              </div>

              {/* Official Party Footnote */}
              <div className="border-t border-gray-200 pt-4 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <strong>जन निर्माण पार्टी केंद्रीय कार्यालय</strong>, ओल्ड सर्वे रोड, देहरादून, उत्तराखंड
                </div>
                <div className="text-[#0033A0] font-bold">
                  www.jannirmanparty.org | contact@jannirmanparty.org
                </div>
              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex flex-wrap justify-between items-center gap-3">
              <button
                onClick={() => window.print()}
                className="bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow-sm"
              >
                <Printer className="w-4 h-4 text-gray-500" />
                <span>प्रिंट निकालें</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleShareWhatsApp(activeModalItem)}
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 shadow"
                >
                  <Share2 className="w-4 h-4" />
                  <span>व्हाट्सएप पर शेयर करें</span>
                </button>

                <button
                  onClick={() => setActiveModalItem(null)}
                  className="bg-gray-800 hover:bg-black text-white px-5 py-2 rounded-xl text-xs font-bold transition"
                >
                  बंद करें
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
