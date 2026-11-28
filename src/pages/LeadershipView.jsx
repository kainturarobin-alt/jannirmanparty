import React, { useState } from 'react';
import { 
  Users, 
  MapPin, 
  Phone, 
  Search, 
  ShieldCheck, 
  Flag, 
  Building, 
  UserCheck,
  ChevronRight,
  Filter
} from 'lucide-react';
import { leadership, uttarakhandDistricts, frontalWings } from '../data/partyData';
import { translations } from '../data/translations';
import LeaderAvatar from '../components/LeaderAvatar';

export default function LeadershipView({ lang }) {
  const [activeTab, setActiveTab] = useState('executive');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[lang];

  // Filter constituencies
  const filteredDistricts = uttarakhandDistricts.filter(d => {
    if (selectedDistrict !== 'all' && d.id !== selectedDistrict) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const matchDist = d.name.hi.toLowerCase().includes(q) || d.name.en.toLowerCase().includes(q);
    const matchConst = d.constituencies.some(c => 
      c.name.hi.toLowerCase().includes(q) || 
      c.name.en.toLowerCase().includes(q) ||
      c.coordinator.toLowerCase().includes(q)
    );
    return matchDist || matchConst;
  });

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0033A0] via-blue-900 to-[#046A38] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-orange-500/20 px-3 py-1 rounded-full text-xs font-bold text-orange-300 border border-orange-400/30">
              <Users className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'संगठनात्मक ढांचा' : 'Organizational Structure'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {t.leadershipTitle}
            </h1>
            <p className="text-sm sm:text-base text-blue-100">
              {lang === 'hi' 
                ? 'देवभूमि के 13 जनपदों, 70 विधानसभा क्षेत्रों और 11,000+ बूथों पर सक्रिय जन निर्माण पार्टी का सशक्त नेटवर्क' 
                : 'Robust organizational network across all 13 districts, 70 assembly constituencies, and 11,000+ booths'}
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-gray-200 bg-white rounded-xl shadow-sm p-1.5 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('executive')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeTab === 'executive' 
                ? 'bg-[#0033A0] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t.leadershipExec}</span>
          </button>

          <button
            onClick={() => setActiveTab('districts')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeTab === 'districts' 
                ? 'bg-[#FF671F] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>{t.leadershipDistricts}</span>
          </button>

          <button
            onClick={() => setActiveTab('wings')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeTab === 'wings' 
                ? 'bg-[#046A38] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Flag className="w-4 h-4" />
            <span>{t.leadershipWings}</span>
          </button>
        </div>

        {/* Tab 1: Executive Committee */}
        {activeTab === 'executive' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leadership.map((leader) => (
                <div 
                  key={leader.id} 
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-64 overflow-hidden bg-gray-100 relative">
                      <LeaderAvatar 
                        src={leader.image} 
                        name={leader.name[lang]} 
                        role={leader.role[lang]} 
                        gender={leader.gender}
                        className="w-full h-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                      <div className="absolute bottom-3 left-4 right-4 z-10">
                        <span className="text-[11px] font-bold text-orange-300 uppercase block tracking-wider">
                          {leader.role[lang]}
                        </span>
                        <h3 className="text-xl font-black text-white font-devanagari">
                          {leader.name[lang]}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {leader.bio[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0033A0]">जन निर्माण पार्टी</span>
                    <span className="text-[10px] bg-blue-100 text-[#0033A0] px-2 py-0.5 rounded font-semibold">Verified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: 13 Districts & 70 Constituencies Directory */}
        {activeTab === 'districts' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Search and District Filter Controls */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 justify-between items-center">
              {/* Search Box */}
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'hi' ? 'विधानसभा, जिला या प्रभारी का नाम खोजें...' : 'Search constituency, district, or coordinator...'}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
              </div>

              {/* District Select Dropdown */}
              <div className="flex items-center gap-2 w-full md:w-auto">
                <Filter className="w-4 h-4 text-gray-500 shrink-0" />
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full md:w-56 bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0033A0]"
                >
                  <option value="all">{lang === 'hi' ? 'समस्त 13 जिले' : 'All 13 Districts'}</option>
                  {uttarakhandDistricts.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name[lang]} ({d.constituencies.length} सीटें)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Khanpur Highlight Badge */}
            <div className="p-4 bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-green-500/10 border-2 border-[#FF671F] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-black text-[#FF671F] uppercase tracking-wider">विशेष कार्यक्षेत्र (Anchor Constituency)</span>
                <h4 className="text-base font-bold text-gray-900 font-devanagari">
                  खानपुर विधानसभा (जनपद हरिद्वार) - विधायक जन सेवा शिविर कार्यालय
                </h4>
                <p className="text-xs text-gray-600">
                  पूर्व विधायक उमेश कुमार के नेतृत्व में निरंतर जनसमस्या निवारण एवं ऐतिहासिक विकास कार्य।
                </p>
              </div>
              <div className="text-xs bg-[#FF671F] text-white px-3 py-1.5 rounded-lg font-bold shrink-0">
                11 विधानसभा सीटें • हरिद्वार जनपद
              </div>
            </div>

            {/* District-wise Constituencies Accordion/Cards */}
            <div className="space-y-6">
              {filteredDistricts.map((dist) => (
                <div key={dist.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                  {/* District Header */}
                  <div className="bg-[#0033A0] text-white px-6 py-4 flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-[#FF671F]" />
                      <h3 className="text-lg font-bold font-devanagari">
                        {dist.name[lang]} {lang === 'hi' ? 'जनपद' : 'District'}
                      </h3>
                      <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-semibold">
                        {dist.region}
                      </span>
                    </div>

                    <div className="text-xs text-blue-200">
                      मुख्यालय: <strong className="text-white">{dist.headquarters}</strong> • {dist.constituencies.length} विधानसभाएं
                    </div>
                  </div>

                  {/* Constituencies Table / Grid */}
                  <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {dist.constituencies.map((c) => (
                      <div 
                        key={c.id} 
                        className={`p-3.5 rounded-xl border transition ${
                          c.id === 'khanpur' 
                            ? 'bg-orange-50/80 border-[#FF671F] shadow-sm' 
                            : 'bg-gray-50 border-gray-200 hover:border-blue-400'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-gray-900 text-xs sm:text-sm font-devanagari">
                            {c.name[lang]}
                          </h4>
                          {c.id === 'khanpur' && (
                            <span className="text-[10px] bg-[#FF671F] text-white px-1.5 py-0.5 rounded font-black">
                              FOCUS
                            </span>
                          )}
                        </div>

                        <div className="mt-2 text-xs text-gray-600 space-y-1">
                          <div className="flex items-center space-x-1.5">
                            <UserCheck className="w-3.5 h-3.5 text-gray-400" />
                            <span>प्रभारी: <strong>{c.coordinator}</strong></span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Phone className="w-3.5 h-3.5 text-green-600" />
                            <span>{c.phone}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Morchas & Frontal Wings */}
        {activeTab === 'wings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {frontalWings.map((wing) => (
              <div 
                key={wing.id} 
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                style={{ borderTop: `4px solid ${wing.color}` }}
              >
                <div>
                  <div className="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold text-white mb-3" style={{ backgroundColor: wing.color }}>
                    {wing.name[lang].split('(')[0]}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 font-devanagari mb-2">
                    {wing.name[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                    {wing.desc[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-gray-400 block text-[10px] uppercase font-bold">प्रदेश अध्यक्ष / संयोजक</span>
                    <strong className="text-gray-900 font-bold">{wing.president}</strong>
                  </div>
                  <button 
                    onClick={() => alert(lang === 'hi' ? `${wing.name.hi} में स्वयंसेवक के रूप में जुड़ने हेतु फॉर्म खुल रहा है...` : `Opening registration for ${wing.name.en}...`)}
                    className="text-xs font-bold text-[#FF671F] hover:underline"
                  >
                    जुड़ें ›
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
