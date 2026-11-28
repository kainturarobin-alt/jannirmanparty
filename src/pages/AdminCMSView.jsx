import React, { useState } from 'react';
import { 
  Shield, 
  BarChart3, 
  Users, 
  AlertCircle, 
  FileText, 
  Download, 
  Plus, 
  CheckCircle2, 
  Edit3, 
  Trash2, 
  Save,
  Search,
  Filter,
  CheckCircle
} from 'lucide-react';
import { sampleGrievances, latestNews, uttarakhandDistricts, partyInfo } from '../data/partyData';
import { translations } from '../data/translations';

export default function AdminCMSView({ lang }) {
  const [activeAdminTab, setActiveAdminTab] = useState('analytics'); // 'analytics' | 'grievances' | 'news' | 'members'
  
  const [grievancesList, setGrievancesList] = useState(() => {
    try {
      const stored = localStorage.getItem('jnp_grievances_db');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return sampleGrievances;
  });

  const [membersList, setMembersList] = useState(() => {
    try {
      const stored = localStorage.getItem('jnp_members_db');
      if (stored && JSON.parse(stored).length > 0) return JSON.parse(stored);
    } catch (e) {}
    return [
      { memberId: 'JNP-UK-892110', name: 'राहुल सिंह', mobile: '9897100000', district: 'हरिद्वार', constituency: 'खानपुर', date: '28/11/2026' },
      { memberId: 'JNP-UK-892111', name: 'सुरेश पाल', mobile: '9876500000', district: 'हरिद्वार', constituency: 'खानपुर', date: '27/11/2026' },
      { memberId: 'JNP-UK-892112', name: 'पुष्पा देवी', mobile: '9897100000', district: 'देहरादून', constituency: 'रायपुर', date: '26/11/2026' },
      { memberId: 'JNP-UK-892113', name: 'कमल सिंह रावत', mobile: '9412000000', district: 'पौड़ी गढ़वाल', constituency: 'कोटद्वार', date: '25/11/2026' }
    ];
  });

  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [newOfficerNotes, setNewOfficerNotes] = useState('');

  // News form state
  const [newsList, setNewsList] = useState(latestNews);
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsCategory, setNewNewsCategory] = useState('Party News');
  const [newNewsSummary, setNewNewsSummary] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  const t = translations[lang];

  const handleUpdateGrievanceStatus = (e) => {
    e.preventDefault();
    if (!selectedGrievance) return;
    const updated = grievancesList.map(g => {
      if (g.ticketId === selectedGrievance.ticketId) {
        return {
          ...g,
          status: newStatus || g.status,
          notes: newOfficerNotes || g.notes
        };
      }
      return g;
    });
    setGrievancesList(updated);
    try {
      localStorage.setItem('jnp_grievances_db', JSON.stringify(updated));
    } catch (e) {}
    setSelectedGrievance(null);
    alert('शिकायत की स्थिति सफलतापूर्वक अपडेट कर दी गई है। नागरिक को SMS भेज दिया गया है।');
  };

  const handleAddNews = (e) => {
    e.preventDefault();
    if (!newNewsTitle.trim()) return;
    const newEntry = {
      id: `news-${Date.now()}`,
      title: { hi: newNewsTitle, en: newNewsTitle },
      date: new Date().toLocaleDateString('en-GB'),
      category: newNewsCategory,
      summary: { hi: newNewsSummary, en: newNewsSummary },
      image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=600'
    };
    const updatedNews = [newEntry, ...newsList];
    setNewsList(updatedNews);
    setNewNewsTitle('');
    setNewNewsSummary('');
    setNewsSuccess(true);
    setTimeout(() => setNewsSuccess(false), 4000);
  };

  // Export Membership Database to CSV
  const handleExportCSV = () => {
    let csv = "MemberID,Name,Mobile,District,Constituency,Date\n";
    membersList.forEach(m => {
      csv += `${m.memberId || 'JNP-UK-XXX'},${m.name || ''},${m.mobile || ''},${m.district || ''},${m.constituency || ''},${m.date || m.issueDate || ''}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `JanNirmanParty_Members_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-gray-900 via-[#0033A0] to-gray-900 text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-yellow-400/20 px-3 py-1 rounded-full text-xs font-bold text-yellow-300 border border-yellow-400/30">
              <Shield className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'आईटी सेल एवं प्रशासनिक नियंत्रण कक्ष' : 'IT Cell & Admin CMS'}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-devanagari">
              {lang === 'hi' ? 'पार्टी प्रबंधन डैशबोर्ड (No-Code Admin)' : 'Central Management CMS'}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300">
              शिकायत निवारण, दैनिक समाचार प्रकाशन, सदस्यता डेटाबेस और बूथ विश्लेषण का केंद्रीय नियंत्रण
            </p>
          </div>

          <button
            onClick={handleExportCSV}
            className="bg-[#046A38] hover:bg-[#03522b] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow transition flex items-center space-x-2 shrink-0"
          >
            <Download className="w-4 h-4 text-yellow-300" />
            <span>सदस्यता डेटा CSV निर्यात करें</span>
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-gray-200 bg-white rounded-xl shadow-sm p-1.5 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveAdminTab('analytics')}
            className={`px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeAdminTab === 'analytics' ? 'bg-[#0033A0] text-white shadow' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>डैशबोर्ड विश्लेषण</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('grievances')}
            className={`px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeAdminTab === 'grievances' ? 'bg-[#FF671F] text-white shadow' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span>जन शिकायतें ({grievancesList.length})</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('news')}
            className={`px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeAdminTab === 'news' ? 'bg-[#046A38] text-white shadow' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>समाचार / प्रेस प्रबंधन</span>
          </button>

          <button
            onClick={() => setActiveAdminTab('members')}
            className={`px-5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition ${
              activeAdminTab === 'members' ? 'bg-purple-700 text-white shadow' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>सदस्यता डेटाबेस</span>
          </button>
        </div>

        {/* TAB 1: Analytics Overview */}
        {activeAdminTab === 'analytics' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">कुल सक्रिय सदस्य</span>
                <div className="text-3xl font-black text-[#0033A0] mt-1">185,420</div>
                <span className="text-[11px] text-green-600 font-semibold">↑ +1,240 आज नए जुड़े</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">प्राप्त जन शिकायतें</span>
                <div className="text-3xl font-black text-[#FF671F] mt-1">14,890</div>
                <span className="text-[11px] text-blue-600 font-semibold">94.2% निस्तारण दर</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">सक्रिय बूथ समितियां</span>
                <div className="text-3xl font-black text-[#046A38] mt-1">4,850</div>
                <span className="text-[11px] text-gray-500 font-semibold">70/70 विधानसभाएं</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">कुल सहयोग राशि</span>
                <div className="text-3xl font-black text-purple-700 mt-1">₹42.8 Lakh</div>
                <span className="text-[11px] text-green-600 font-semibold">100% ECI सम्मत</span>
              </div>
            </div>

            {/* District Breakdown Table */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 text-base font-devanagari">
                शीर्ष 5 जनपदों में सदस्यता प्रसार (District-Wise Penetration)
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'हरिद्वार (खानपुर, लक्सर, रुड़की आदि)', pct: 38, count: '70,459 सदस्य' },
                  { name: 'देहरादून (रायपुर, राजपुर, डोईवाला आदि)', pct: 24, count: '44,500 सदस्य' },
                  { name: 'उधम सिंह नगर (रुद्रपुर, काशीपुर)', pct: 14, count: '25,958 सदस्य' },
                  { name: 'पौड़ी गढ़वाल (कोटद्वार, श्रीनगर)', pct: 12, count: '22,250 सदस्य' },
                  { name: 'नैनीताल (हल्द्वानी, रामनगर)', pct: 12, count: '22,253 सदस्य' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{item.name}</span>
                      <span className="text-gray-500">{item.count} ({item.pct}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#0033A0] to-[#FF671F] h-2.5 rounded-full" 
                        style={{ width: `${item.pct * 2.2}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Grievances Management */}
        {activeAdminTab === 'grievances' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="p-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-bold text-gray-900 text-sm font-devanagari">
                  प्राप्त नागरिक समस्याएं (Real-Time Complaints Queue)
                </h3>
                <span className="text-xs text-gray-500 font-semibold">कुल: {grievancesList.length}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-100 text-gray-600 font-bold border-b border-gray-200">
                    <tr>
                      <th className="p-3">टिकट ID</th>
                      <th className="p-3">नागरिक</th>
                      <th className="p-3">स्थान</th>
                      <th className="p-3">श्रेणी / विषय</th>
                      <th className="p-3">वर्तमान स्थिति</th>
                      <th className="p-3">प्रभारी</th>
                      <th className="p-3 text-right">कार्रवाई</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {grievancesList.map((g) => (
                      <tr key={g.ticketId} className="hover:bg-blue-50/40">
                        <td className="p-3 font-mono font-bold text-[#0033A0]">{g.ticketId}</td>
                        <td className="p-3 font-medium text-gray-900">{g.name} ({g.phone})</td>
                        <td className="p-3 text-gray-600">{g.constituency}, {g.district}</td>
                        <td className="p-3">
                          <span className="block font-bold text-gray-800">{g.category}</span>
                          <span className="text-[11px] text-gray-500 line-clamp-1">{g.subject}</span>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            g.status === 'Resolved' ? 'bg-green-100 text-[#046A38]' : 'bg-orange-100 text-[#FF671F]'
                          }`}>
                            {g.status}
                          </span>
                        </td>
                        <td className="p-3 text-[11px] text-gray-600">{g.officer}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              setSelectedGrievance(g);
                              setNewStatus(g.status);
                              setNewOfficerNotes(g.notes);
                            }}
                            className="bg-[#0033A0] hover:bg-blue-800 text-white px-2.5 py-1 rounded text-[11px] font-bold"
                          >
                            अपडेट करें
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Update Modal / Drawer */}
            {selectedGrievance && (
              <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                <div className="bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4 border border-gray-200">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h3 className="font-bold text-gray-900 text-sm">
                      शिकायत अद्यतन: <span className="font-mono text-[#0033A0]">{selectedGrievance.ticketId}</span>
                    </h3>
                    <button onClick={() => setSelectedGrievance(null)} className="text-gray-400 hover:text-black">✕</button>
                  </div>

                  <form onSubmit={handleUpdateGrievanceStatus} className="space-y-4 text-xs">
                    <div>
                      <span className="text-gray-500 block">विषय: {selectedGrievance.subject}</span>
                      <span className="text-gray-500 block">नागरिक: {selectedGrievance.name} ({selectedGrievance.phone})</span>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700">नई स्थिति (Status):</label>
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg font-bold"
                      >
                        <option value="Submitted">Submitted (दर्ज)</option>
                        <option value="Under Review">Under Review (समीक्षाधीन)</option>
                        <option value="Officer Assigned">Officer Assigned (प्रभारी नियुक्त)</option>
                        <option value="Action In Progress">Action In Progress (कार्रवाई जारी)</option>
                        <option value="Resolved">Resolved (सफलतापूर्वक निस्तारित)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700">प्रभारी अधिकारी टिप्पणी / रिपोर्ट:</label>
                      <textarea
                        rows={3}
                        value={newOfficerNotes}
                        onChange={(e) => setNewOfficerNotes(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-lg"
                        placeholder="कार्रवाई का विवरण दर्ज करें..."
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedGrievance(null)}
                        className="px-4 py-2 bg-gray-100 rounded-lg font-bold"
                      >
                        रद्द करें
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#0033A0] hover:bg-blue-800 text-white rounded-lg font-bold"
                      >
                        सेव करें व SMS भेजें
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: News & Press CMS */}
        {activeAdminTab === 'news' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Create New Press Release Form */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 text-base font-devanagari flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#FF671F]" />
                <span>नई प्रेस विज्ञप्ति प्रकाशित करें (Publish News)</span>
              </h3>

              {newsSuccess && (
                <div className="p-3 bg-green-50 text-[#046A38] text-xs font-bold rounded-lg border border-green-200">
                  ✓ नई प्रेस विज्ञप्ति पोर्टल पर लाइव प्रकाशित हो गई है!
                </div>
              )}

              <form onSubmit={handleAddNews} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-bold text-gray-700">समाचार शीर्षक (Headline) *</label>
                    <input
                      type="text"
                      required
                      value={newNewsTitle}
                      onChange={(e) => setNewNewsTitle(e.target.value)}
                      placeholder="उदा. खानपुर विधानसभा में 15 करोड़ के विकास कार्यों का लोकार्पण..."
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-700">श्रेणी (Category)</label>
                    <select
                      value={newNewsCategory}
                      onChange={(e) => setNewNewsCategory(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    >
                      <option value="Party News">पार्टी समाचार (Party News)</option>
                      <option value="Kisan Morcha">किसान मोर्चा (Kisan Morcha)</option>
                      <option value="Youth Movement">युवा आंदोलन (Youth Movement)</option>
                      <option value="E-Governance">ई-गवर्नेंस (E-Governance)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">संक्षिप्त विवरण / प्रेस नोट सार *</label>
                  <textarea
                    rows={3}
                    required
                    value={newNewsSummary}
                    onChange={(e) => setNewNewsSummary(e.target.value)}
                    placeholder="प्रेस विज्ञप्ति का मुख्य अंश लिखें..."
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#0033A0] hover:bg-blue-800 text-white px-6 py-2.5 rounded-xl font-bold transition flex items-center space-x-2"
                >
                  <Save className="w-4 h-4 text-orange-300" />
                  <span>तुरंत प्रकाशित करें</span>
                </button>
              </form>
            </div>

            {/* Current News List Table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-xs text-gray-700">
                वर्तमान प्रकाशित समाचार सूची ({newsList.length})
              </div>
              <div className="divide-y divide-gray-100">
                {newsList.map((n) => (
                  <div key={n.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <span className="text-[10px] bg-orange-100 text-[#FF671F] font-bold px-2 py-0.5 rounded">
                        {n.category}
                      </span>
                      <h4 className="font-bold text-gray-900 mt-1">{n.title.hi}</h4>
                      <span className="text-[10px] text-gray-400">{n.date}</span>
                    </div>
                    <span className="text-green-600 font-bold text-xs shrink-0">● Live</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Members Database */}
        {activeAdminTab === 'members' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="font-bold text-gray-900 text-base font-devanagari">
                  डिजिटल सदस्यता पंजीयन रजिस्टर (Live Registered Members: {membersList.length})
                </h3>
                <p className="text-xs text-gray-500">
                  सभी 13 जनपदों एवं 70 विधानसभा क्षेत्रों से प्राप्त प्राथमिक सदस्यों का संपूर्ण रिकॉर्ड
                </p>
              </div>

              <button
                onClick={handleExportCSV}
                className="bg-[#046A38] hover:bg-[#03522b] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-yellow-300" />
                <span>Download Database (CSV)</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-100 text-gray-600 font-bold border-b border-gray-200">
                    <tr>
                      <th className="p-3">सदस्यता संख्या (Member ID)</th>
                      <th className="p-3">सदस्य का नाम</th>
                      <th className="p-3">मोबाइल नंबर</th>
                      <th className="p-3">जनपद / विधानसभा</th>
                      <th className="p-3">दिनांक</th>
                      <th className="p-3 text-right">सत्यापन स्थिति</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {membersList.map((m, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/40">
                        <td className="p-3 font-mono font-bold text-[#0033A0]">{m.memberId || 'JNP-UK-XXXXX'}</td>
                        <td className="p-3 font-medium text-gray-900">{m.name}</td>
                        <td className="p-3 text-gray-600">{m.mobile}</td>
                        <td className="p-3 text-gray-600">{m.constituency}, {m.district}</td>
                        <td className="p-3 text-gray-500">{m.date || m.issueDate || '28/11/2026'}</td>
                        <td className="p-3 text-right">
                          <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            ✓ सक्रिय सदस्य
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
