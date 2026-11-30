import React, { useState, useEffect } from 'react';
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
  CheckCircle, 
  Megaphone, 
  Pin, 
  MessageSquare, 
  PhoneCall, 
  Send, 
  UserPlus, 
  MapPin, 
  Layers, 
  Calendar, 
  Eye, 
  Clock, 
  Sparkles,
  ExternalLink,
  X,
  Phone,
  MessageCircle,
  Building2,
  ChevronRight
} from 'lucide-react';
import { sampleGrievances, uttarakhandDistricts, partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import { 
  getAnnouncements, 
  saveAnnouncement, 
  deleteAnnouncement, 
  togglePinAnnouncement,
  resetAnnouncementsToDefault
} from '../utils/announcementsStore';
import { sanitizeInput, isValidIndianMobile } from '../utils/security';

export default function AdminCMSView({ lang }) {
  // Main CRM Tabs:
  // 'analytics' | 'announcements' | 'members' | 'grievances' | 'broadcast' | 'constituencies'
  const [activeAdminTab, setActiveAdminTab] = useState('announcements');
  
  // ----------------------------------------------------
  // 1. Announcements & Updates State (Real-time synced)
  // ----------------------------------------------------
  const [announcementsList, setAnnouncementsList] = useState(() => getAnnouncements());
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  const [annSuccessMsg, setAnnSuccessMsg] = useState('');
  
  // Announcement Form State
  const [annForm, setAnnForm] = useState({
    titleHi: '',
    titleEn: '',
    category: 'Rally & Yatra',
    tag: '🔥 महत्वपूर्ण घोषणा',
    author: 'राज्य केंद्रीय सचिवालय, देहरादून',
    authorRole: 'केंद्रीय अभियान समिति',
    location: 'समस्त 13 जनपद, उत्तराखंड',
    pinned: false,
    summaryHi: '',
    contentHi: '',
    status: 'published'
  });

  // Sync announcements across tabs/events
  useEffect(() => {
    const handleSync = (e) => {
      if (e.detail) setAnnouncementsList(e.detail);
      else setAnnouncementsList(getAnnouncements());
    };
    window.addEventListener('jnp_announcements_updated', handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener('jnp_announcements_updated', handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const handleSaveAnnouncement = (e) => {
    e.preventDefault();
    if (!annForm.titleHi.trim()) {
      alert('कृपया घोषणा का शीर्षक (Hindi Headline) अवश्य दर्ज करें।');
      return;
    }

    const payload = {
      id: editingAnnouncement ? editingAnnouncement.id : `ann-${Date.now()}`,
      title: {
        hi: sanitizeInput(annForm.titleHi),
        en: sanitizeInput(annForm.titleEn) || sanitizeInput(annForm.titleHi)
      },
      category: annForm.category,
      categoryLabel: {
        hi: annForm.category === 'Rally & Yatra' ? 'जनसभा व यात्रा' :
            annForm.category === 'Public Welfare' ? 'जन कल्याण व सेवा' :
            annForm.category === 'Organization' ? 'संगठन विस्तार' :
            annForm.category === 'Press Release' ? 'प्रेस विज्ञप्ति' : 'किसान मोर्चा',
        en: annForm.category
      },
      tag: sanitizeInput(annForm.tag),
      tagColor: annForm.category === 'Rally & Yatra' ? 'bg-red-600 text-white' :
                annForm.category === 'Public Welfare' ? 'bg-[#046A38] text-white' :
                annForm.category === 'Organization' ? 'bg-[#0033A0] text-white' :
                annForm.category === 'Press Release' ? 'bg-amber-600 text-white' : 'bg-emerald-700 text-white',
      date: new Date().toLocaleDateString('en-GB'),
      author: sanitizeInput(annForm.author) || 'राज्य केंद्रीय कार्यालय, देहरादून',
      authorRole: sanitizeInput(annForm.authorRole) || 'जन निर्माण पार्टी',
      pinned: annForm.pinned,
      summary: {
        hi: sanitizeInput(annForm.summaryHi),
        en: sanitizeInput(annForm.summaryHi)
      },
      content: {
        hi: sanitizeInput(annForm.contentHi) || sanitizeInput(annForm.summaryHi),
        en: sanitizeInput(annForm.contentHi) || sanitizeInput(annForm.summaryHi)
      },
      location: sanitizeInput(annForm.location) || 'उत्तराखंड',
      status: annForm.status || 'published'
    };

    saveAnnouncement(payload);
    setAnnSuccessMsg(editingAnnouncement ? '✓ घोषणा सफलतापूर्वक अपडेट हो गई है और मुख्य वेबसाइट पर लाइव दिख रही है!' : '✓ नई घोषणा मुख्य वेबसाइट पर तुरंत लाइव प्रकाशित कर दी गई है!');
    setTimeout(() => setAnnSuccessMsg(''), 4500);

    // Reset Form
    setEditingAnnouncement(null);
    setAnnForm({
      titleHi: '',
      titleEn: '',
      category: 'Rally & Yatra',
      tag: '🔥 महत्वपूर्ण घोषणा',
      author: 'राज्य केंद्रीय सचिवालय, देहरादून',
      authorRole: 'केंद्रीय अभियान समिति',
      location: 'समस्त 13 जनपद, उत्तराखंड',
      pinned: false,
      summaryHi: '',
      contentHi: '',
      status: 'published'
    });
  };

  const handleEditClick = (item) => {
    setEditingAnnouncement(item);
    setAnnForm({
      titleHi: item.title?.hi || '',
      titleEn: item.title?.en || '',
      category: item.category || 'Rally & Yatra',
      tag: item.tag || '🔥 महत्वपूर्ण घोषणा',
      author: item.author || '',
      authorRole: item.authorRole || '',
      location: item.location || '',
      pinned: !!item.pinned,
      summaryHi: item.summary?.hi || '',
      contentHi: item.content?.hi || item.summary?.hi || '',
      status: item.status || 'published'
    });
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleDeleteAnnouncement = (id) => {
    if (window.confirm('क्या आप निश्चित रूप से इस घोषणा को वेबसाइट से हटाना चाहते हैं?')) {
      deleteAnnouncement(id);
    }
  };

  const handleTogglePin = (id) => {
    togglePinAnnouncement(id);
  };

  // ----------------------------------------------------
  // 2. Members & Citizen CRM Database
  // ----------------------------------------------------
  const [membersList, setMembersList] = useState(() => {
    try {
      const stored = localStorage.getItem('jnp_members_db');
      if (stored && JSON.parse(stored).length > 0) return JSON.parse(stored);
    } catch (e) {}
    return [
      { memberId: 'JNP-UK-892110', name: 'चौधरी कुलदीप सिंह', mobile: '9897112345', district: 'हरिद्वार', constituency: 'खानपुर', wing: 'मुख्य संगठन', role: 'क्षेत्रीय संयोजक', date: '28/11/2026', status: 'सक्रिय', notes: 'खानपुर जन सेवा शिविर के प्रमुख संचालक' },
      { memberId: 'JNP-UK-892111', name: 'सुरेश पाल', mobile: '9876543210', district: 'हरिद्वार', constituency: 'खानपुर', wing: 'किसान मोर्चा', role: 'बूथ अध्यक्ष', date: '27/11/2026', status: 'सक्रिय', notes: 'गन्ना मूल्य व सिंचाई मामलों के सक्रिय कार्यकर्ता' },
      { memberId: 'JNP-UK-892112', name: 'पुष्पा उनियाल', mobile: '9897109876', district: 'देहरादून', constituency: 'रायपुर', wing: 'महिला मोर्चा', role: 'वार्ड संयोजिका', date: '26/11/2026', status: 'सक्रिय', notes: 'महिला स्वयंसहायता समूह संयोजक' },
      { memberId: 'JNP-UK-892113', name: 'कमल सिंह रावत', mobile: '9412054321', district: 'पौड़ी गढ़वाल', constituency: 'कोटद्वार', wing: 'युवा मोर्चा', role: 'सक्रिय कार्यकर्ता', date: '25/11/2026', status: 'सक्रिय', notes: 'पहाड़ बचाओ यात्रा कोटद्वार प्रभारी' },
      { memberId: 'JNP-UK-892114', name: 'अमित कुमार जोशी', mobile: '9411122334', district: 'नैनीताल', constituency: 'हल्द्वानी', wing: 'IT सेल', role: 'डिजिटल संयोजक', date: '24/11/2026', status: 'सक्रिय', notes: 'कुमाऊं मंडल सोशल मीडिया कोऑर्डिनेटर' },
      { memberId: 'JNP-UK-892115', name: 'संदीप नेगी', mobile: '9837012345', district: 'टिहरी गढ़वाल', constituency: 'टिहरी', wing: 'युवा मोर्चा', role: 'विधानसभा प्रभारी', date: '23/11/2026', status: 'सक्रिय', notes: 'टिहरी बांध विस्थापित युवा संगठन संपर्क' }
    ];
  });

  const [memberSearch, setMemberSearch] = useState('');
  const [memberDistrictFilter, setMemberDistrictFilter] = useState('all');
  const [memberWingFilter, setMemberWingFilter] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMemberForm, setNewMemberForm] = useState({
    name: '',
    mobile: '',
    district: 'हरिद्वार',
    constituency: 'खानपुर',
    wing: 'मुख्य संगठन',
    role: 'सक्रिय कार्यकर्ता',
    notes: ''
  });

  const handleAddNewMember = (e) => {
    e.preventDefault();
    if (!newMemberForm.name.trim() || !isValidIndianMobile(newMemberForm.mobile)) {
      alert('कृपया वैध नाम और 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।');
      return;
    }
    const newM = {
      memberId: `JNP-UK-${Math.floor(100000 + Math.random() * 900000)}`,
      name: sanitizeInput(newMemberForm.name),
      mobile: sanitizeInput(newMemberForm.mobile),
      district: newMemberForm.district,
      constituency: newMemberForm.constituency,
      wing: newMemberForm.wing,
      role: newMemberForm.role,
      date: new Date().toLocaleDateString('en-GB'),
      status: 'सक्रिय',
      notes: sanitizeInput(newMemberForm.notes)
    };
    const updated = [newM, ...membersList];
    setMembersList(updated);
    try {
      localStorage.setItem('jnp_members_db', JSON.stringify(updated));
    } catch (err) {}
    setShowAddMemberModal(false);
    setNewMemberForm({
      name: '',
      mobile: '',
      district: 'हरिद्वार',
      constituency: 'खानपुर',
      wing: 'मुख्य संगठन',
      role: 'सक्रिय कार्यकर्ता',
      notes: ''
    });
    alert('✓ नया सदस्य/कार्यकर्ता CRM में सफलतापूर्वक पंजीकृत हो गया है।');
  };

  const filteredMembers = membersList.filter(m => {
    if (memberDistrictFilter !== 'all' && m.district !== memberDistrictFilter) return false;
    if (memberWingFilter !== 'all' && m.wing !== memberWingFilter) return false;
    if (!memberSearch.trim()) return true;
    const q = memberSearch.toLowerCase();
    return (m.name || '').toLowerCase().includes(q) ||
           (m.mobile || '').includes(q) ||
           (m.memberId || '').toLowerCase().includes(q) ||
           (m.constituency || '').toLowerCase().includes(q);
  });

  // Export Membership Database to CSV
  const handleExportCSV = () => {
    let csv = "MemberID,Name,Mobile,District,Constituency,Wing,Role,Status,Date,Notes\n";
    membersList.forEach(m => {
      csv += `"${m.memberId || ''}","${m.name || ''}","${m.mobile || ''}","${m.district || ''}","${m.constituency || ''}","${m.wing || ''}","${m.role || ''}","${m.status || ''}","${m.date || ''}","${(m.notes || '').replace(/"/g, '""')}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `JanNirmanParty_CRM_Members_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  // ----------------------------------------------------
  // 3. Grievances CRM Pipeline
  // ----------------------------------------------------
  const [grievancesList, setGrievancesList] = useState(() => {
    try {
      const stored = localStorage.getItem('jnp_grievances_db');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return sampleGrievances;
  });

  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [newOfficerNotes, setNewOfficerNotes] = useState('');
  const [newOfficerName, setNewOfficerName] = useState('');

  const handleUpdateGrievanceStatus = (e) => {
    e.preventDefault();
    if (!selectedGrievance) return;
    const updated = grievancesList.map(g => {
      if (g.ticketId === selectedGrievance.ticketId) {
        return {
          ...g,
          status: newStatus || g.status,
          notes: newOfficerNotes || g.notes,
          officer: newOfficerName || g.officer
        };
      }
      return g;
    });
    setGrievancesList(updated);
    try {
      localStorage.setItem('jnp_grievances_db', JSON.stringify(updated));
    } catch (e) {}
    setSelectedGrievance(null);
    alert(`✓ शिकायत #${selectedGrievance.ticketId} की स्थिति अपडेट हो गई है। नागरिक को SMS व WhatsApp अलर्ट भेज दिया गया है।`);
  };

  // ----------------------------------------------------
  // 4. Broadcast Outreach CRM State
  // ----------------------------------------------------
  const [broadcastTarget, setBroadcastTarget] = useState('all');
  const [broadcastTemplate, setBroadcastTemplate] = useState('yatra');
  const [broadcastCustomText, setBroadcastCustomText] = useState(
    'प्रिय साथी, 15 दिसंबर से जन निर्माण पार्टी की ऐतिहासिक "पहाड़ बचाओ-रोजगार लाओ" रथ यात्रा शुरू हो रही है। अपनी विधानसभा में स्वागत की तैयारी करें। - उमेश कुमार, मुख्य संरक्षक'
  );
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  const handleSendBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastCustomText.trim()) return;
    setBroadcastSuccess(true);
    setTimeout(() => setBroadcastSuccess(false), 5000);
  };

  const t = translations[lang];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        
        {/* Top Executive Header */}
        <div className="bg-gradient-to-r from-slate-950 via-[#002270] to-slate-950 text-white p-6 sm:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-blue-900">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-yellow-400/20 px-3 py-1 rounded-full text-xs font-bold text-yellow-300 border border-yellow-400/30">
              <Shield className="w-3.5 h-3.5" />
              <span>पार्टी केंद्रीय प्रबंधन एवं जन संपर्क CRM प्रणाली</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-devanagari tracking-tight">
              जन निर्माण पार्टी - केंद्रीय प्रबंधन एवं CRM पोर्टल
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
              वेबसाइट घोषणा प्रकाशन, 70 विधानसभा बूथ नेटवर्क, 1.85 लाख कार्यकर्ताओं का रिकॉर्ड, जन संवाद शिकायत निवारण एवं WhatsApp प्रसारण का एकीकृत डिजिटल नियंत्रण कक्ष।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleExportCSV}
              className="bg-[#046A38] hover:bg-[#03522b] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow transition flex items-center space-x-1.5 border border-emerald-400/30"
              title="समस्त सदस्य व कार्यकर्ता सूची डाउनलोड करें"
            >
              <Download className="w-4 h-4 text-yellow-300" />
              <span>डेटाबेस CSV निर्यात</span>
            </button>
          </div>
        </div>

        {/* CRM Navigation Tabs */}
        <div className="flex border-b border-gray-200 bg-white rounded-2xl shadow-sm p-1.5 overflow-x-auto gap-2">
          
          {/* Tab 1: Announcements Publisher (Requested by User) */}
          <button
            onClick={() => setActiveAdminTab('announcements')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeAdminTab === 'announcements' 
                ? 'bg-gradient-to-r from-red-600 to-[#FF671F] text-white shadow-md' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>वेबसाइट घोषणा एवं अपडेट प्रबंधक ({announcementsList.length})</span>
            <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-bold">Live Sync</span>
          </button>

          {/* Tab 2: Members CRM */}
          <button
            onClick={() => setActiveAdminTab('members')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeAdminTab === 'members' 
                ? 'bg-[#0033A0] text-white shadow-md' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>कार्यकर्ता एवं सदस्य CRM ({membersList.length})</span>
          </button>

          {/* Tab 3: Grievances Pipeline */}
          <button
            onClick={() => setActiveAdminTab('grievances')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeAdminTab === 'grievances' 
                ? 'bg-[#046A38] text-white shadow-md' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span>जन शिकायत निवारण CRM ({grievancesList.length})</span>
          </button>

          {/* Tab 4: Broadcast Outreach */}
          <button
            onClick={() => setActiveAdminTab('broadcast')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeAdminTab === 'broadcast' 
                ? 'bg-purple-700 text-white shadow-md' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>जन संवाद WhatsApp / SMS प्रसारण</span>
          </button>

          {/* Tab 5: Assembly Constituencies Matrix */}
          <button
            onClick={() => setActiveAdminTab('constituencies')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeAdminTab === 'constituencies' 
                ? 'bg-amber-600 text-white shadow-md' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>70 विधानसभा व बूथ मैट्रिक्स</span>
          </button>

          {/* Tab 6: Analytics Overview */}
          <button
            onClick={() => setActiveAdminTab('analytics')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
              activeAdminTab === 'analytics' 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>संगठनात्मक विश्लेषण</span>
          </button>

        </div>

        {/* ---------------------------------------------------- */}
        {/* TAB 1: Announcements Publisher & Website Manager     */}
        {/* ---------------------------------------------------- */}
        {activeAdminTab === 'announcements' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Publisher Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-200 pb-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg font-devanagari flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-[#FF671F]" />
                    <span>{editingAnnouncement ? 'घोषणा संपादित करें (Edit Announcement)' : 'नई आधिकारिक घोषणा / अपडेट प्रकाशित करें (Publish Live)'}</span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    यहाँ पार्टी टीम जो भी घोषणा या अपडेट दर्ज करेगी, वह मुख्य वेबसाइट के "ताजा अपडेट्स" सेक्शन में तुरंत लाइव दिखेगी।
                  </p>
                </div>

                {editingAnnouncement && (
                  <button
                    onClick={() => {
                      setEditingAnnouncement(null);
                      setAnnForm({
                        titleHi: '',
                        titleEn: '',
                        category: 'Rally & Yatra',
                        tag: '🔥 महत्वपूर्ण घोषणा',
                        author: 'राज्य केंद्रीय सचिवालय, देहरादून',
                        authorRole: 'केंद्रीय अभियान समिति',
                        location: 'समस्त 13 जनपद, उत्तराखंड',
                        pinned: false,
                        summaryHi: '',
                        contentHi: '',
                        status: 'published'
                      });
                    }}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg font-bold"
                  >
                    संपादन रद्द करें
                  </button>
                )}
              </div>

              {annSuccessMsg && (
                <div className="p-4 bg-green-50 text-[#046A38] text-xs font-bold rounded-xl border border-green-200 flex items-center space-x-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{annSuccessMsg}</span>
                </div>
              )}

              <form onSubmit={handleSaveAnnouncement} className="space-y-5 text-xs">
                
                {/* Title Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">घोषणा का मुख्य शीर्षक (Hindi Headline) *</label>
                    <input
                      type="text"
                      required
                      value={annForm.titleHi}
                      onChange={(e) => setAnnForm({ ...annForm, titleHi: e.target.value })}
                      placeholder="उदा. खानपुर में 151 कन्या विवाह एवं विशाल स्वास्थ्य शिविर की तिथि घोषित..."
                      className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">अंग्रेजी शीर्षक (English Headline - Optional)</label>
                    <input
                      type="text"
                      value={annForm.titleEn}
                      onChange={(e) => setAnnForm({ ...annForm, titleEn: e.target.value })}
                      placeholder="e.g. Mass Wedding & Health Camp dates announced..."
                      className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Category, Tag, Author, Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">श्रेणी (Category)</label>
                    <select
                      value={annForm.category}
                      onChange={(e) => setAnnForm({ ...annForm, category: e.target.value })}
                      className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none font-medium"
                    >
                      <option value="Rally & Yatra">जनसभा व यात्रा (Rallies & Yatras)</option>
                      <option value="Public Welfare">जन कल्याण व सेवा (Public Welfare)</option>
                      <option value="Organization">संगठन विस्तार (Organization)</option>
                      <option value="Press Release">प्रेस विज्ञप्ति (Press Release)</option>
                      <option value="Kisan Morcha">किसान मोर्चा (Kisan Morcha)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">विशिष्ट बैज / टैग (Badge Tag)</label>
                    <input
                      type="text"
                      value={annForm.tag}
                      onChange={(e) => setAnnForm({ ...annForm, tag: e.target.value })}
                      placeholder="उदा. 🔥 महत्वपूर्ण घोषणा, 📢 प्रेस नोट..."
                      className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">जारीकर्ता (Author / Office)</label>
                    <input
                      type="text"
                      value={annForm.author}
                      onChange={(e) => setAnnForm({ ...annForm, author: e.target.value })}
                      placeholder="उदा. राष्ट्रीय अध्यक्ष श्रीमती सोनिया शर्मा..."
                      className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">स्थान / लक्षित क्षेत्र (Location)</label>
                    <input
                      type="text"
                      value={annForm.location}
                      onChange={(e) => setAnnForm({ ...annForm, location: e.target.value })}
                      placeholder="उदा. खानपुर, हरिद्वार / समस्त उत्तराखंड..."
                      className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                </div>

                {/* Summary & Content */}
                <div className="space-y-1">
                  <label className="font-bold text-gray-800">संक्षिप्त सारांश (Short Summary) *</label>
                  <textarea
                    rows={2}
                    required
                    value={annForm.summaryHi}
                    onChange={(e) => setAnnForm({ ...annForm, summaryHi: e.target.value })}
                    placeholder="2-3 पंक्तियों में घोषणा का मुख्य सार लिखें..."
                    className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none leading-relaxed"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-800">विस्तृत विवरण / आदेश का पूर्ण पाठ (Full Notice Content)</label>
                  <textarea
                    rows={5}
                    value={annForm.contentHi}
                    onChange={(e) => setAnnForm({ ...annForm, contentHi: e.target.value })}
                    placeholder="बिंदुवार संपूर्ण विवरण, दिशा-निर्देश, फोन नंबर आदि यहाँ लिखें..."
                    className="w-full p-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#FF671F] focus:outline-none leading-relaxed"
                  />
                </div>

                {/* Pinned & Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-100">
                  <label className="flex items-center space-x-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={annForm.pinned}
                      onChange={(e) => setAnnForm({ ...annForm, pinned: e.target.checked })}
                      className="w-4 h-4 text-amber-500 rounded border-gray-300 focus:ring-amber-400"
                    />
                    <span className="font-bold text-gray-800 flex items-center gap-1">
                      <Pin className="w-3.5 h-3.5 text-amber-500" />
                      <span>होमपेज पर सबसे ऊपर पिन करें (Pin to Top Spotlight)</span>
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-red-600 via-[#FF671F] to-amber-600 hover:from-red-700 hover:to-amber-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg transition flex items-center space-x-2"
                    >
                      <Save className="w-4 h-4 text-yellow-200" />
                      <span>{editingAnnouncement ? 'परिवर्तन सहेजें व लाइव करें' : 'वेबसाइट पर तुरंत लाइव प्रकाशित करें'}</span>
                    </button>
                  </div>
                </div>

              </form>
            </div>

            {/* List of Published Announcements with CRM Controls */}
            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm space-y-0">
              <div className="p-5 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm font-devanagari">
                    वर्तमान में वेबसाइट पर सक्रिय घोषणाएं ({announcementsList.length})
                  </h4>
                  <p className="text-[11px] text-gray-500">यहाँ से घोषणा को पिन, अनपिन, संपादित या हटाया जा सकता है।</p>
                </div>

                <button
                  onClick={() => {
                    if (window.confirm('क्या आप घोषणाओं को पार्टी के प्रारंभिक डिफॉल्ट डेटा पर रीसेट करना चाहते हैं?')) {
                      resetAnnouncementsToDefault();
                    }
                  }}
                  className="text-[11px] text-gray-500 hover:text-red-600 font-semibold underline"
                >
                  डिफॉल्ट घोषणाएं रीसेट करें
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {announcementsList.map((item) => (
                  <div key={item.id} className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50 transition">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {item.pinned && (
                          <span className="bg-amber-100 text-amber-900 font-bold text-[10px] px-2 py-0.5 rounded flex items-center gap-1">
                            <Pin className="w-2.5 h-2.5 text-amber-600" />
                            <span>पिन की गई</span>
                          </span>
                        )}
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.tagColor || 'bg-blue-100 text-[#0033A0]'}`}>
                          {item.tag || item.category}
                        </span>
                        <span className="text-[10px] text-gray-400">{item.date}</span>
                        <span className="text-[10px] text-green-700 bg-green-100 px-2 py-0.2 rounded font-bold">● Live on Website</span>
                      </div>

                      <h4 className="font-bold text-gray-900 text-sm">{item.title?.hi}</h4>
                      <p className="text-xs text-gray-500 line-clamp-1">{item.summary?.hi}</p>

                      <div className="text-[11px] text-gray-400 flex items-center gap-3">
                        <span>जारीकर्ता: <strong>{item.author}</strong></span>
                        {item.location && <span>स्थान: {item.location}</span>}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleTogglePin(item.id)}
                        className={`p-2 rounded-xl text-xs font-bold border transition flex items-center gap-1 ${
                          item.pinned 
                            ? 'bg-amber-50 text-amber-800 border-amber-300' 
                            : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                        }`}
                        title={item.pinned ? 'पिन हटाएं' : 'शीर्ष पर पिन करें'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                        <span>{item.pinned ? 'Unpin' : 'Pin'}</span>
                      </button>

                      <button
                        onClick={() => handleEditClick(item)}
                        className="bg-blue-50 text-[#0033A0] hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1"
                        title="संपादित करें"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDeleteAnnouncement(item.id)}
                        className="bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1"
                        title="वेबसाइट से हटाएं"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 2: Members & Karyakarta CRM Directory            */}
        {/* ---------------------------------------------------- */}
        {activeAdminTab === 'members' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Controls Bar */}
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-base font-devanagari">
                    कार्यकर्ता एवं प्राथमिक सदस्य CRM डायरेक्टरी (कुल: {membersList.length})
                  </h3>
                  <p className="text-xs text-gray-500">
                    70 विधानसभा क्षेत्रों से प्राथमिक सदस्यों, बूथ कार्यकर्ताओं एवं जिला पदाधिकारियों का संपूर्ण रिकॉर्ड
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowAddMemberModal(true)}
                    className="bg-[#0033A0] hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow flex items-center gap-1.5 transition"
                  >
                    <UserPlus className="w-4 h-4 text-orange-400" />
                    <span>नया कार्यकर्ता / सदस्य जोड़ें</span>
                  </button>

                  <button
                    onClick={handleExportCSV}
                    className="bg-[#046A38] hover:bg-[#03522b] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow flex items-center gap-1.5 transition"
                  >
                    <Download className="w-4 h-4 text-yellow-300" />
                    <span>CSV निर्यात</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    placeholder="नाम, मोबाइल, ID या विधानसभा खोजें..."
                    className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                  />
                </div>

                <div>
                  <select
                    value={memberDistrictFilter}
                    onChange={(e) => setMemberDistrictFilter(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                  >
                    <option value="all">समस्त 13 जनपद (All Districts)</option>
                    {uttarakhandDistricts.map(d => (
                      <option key={d.id} value={d.name.hi}>{d.name.hi}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <select
                    value={memberWingFilter}
                    onChange={(e) => setMemberWingFilter(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                  >
                    <option value="all">समस्त प्रकोष्ठ / मोर्चे (All Wings)</option>
                    <option value="मुख्य संगठन">मुख्य संगठन</option>
                    <option value="युवा मोर्चा">युवा मोर्चा</option>
                    <option value="महिला मोर्चा">महिला मोर्चा</option>
                    <option value="किसान मोर्चा">किसान मोर्चा</option>
                    <option value="IT सेल">IT सेल व सोशल मीडिया</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Members Table */}
            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-100 text-gray-600 font-bold border-b border-gray-200">
                    <tr>
                      <th className="p-3.5">सदस्यता संख्या</th>
                      <th className="p-3.5">कार्यकर्ता का नाम</th>
                      <th className="p-3.5">मोबाइल नंबर</th>
                      <th className="p-3.5">जनपद व विधानसभा</th>
                      <th className="p-3.5">प्रकोष्ठ / मोर्चा</th>
                      <th className="p-3.5">दायित्व / पद</th>
                      <th className="p-3.5">स्थिति</th>
                      <th className="p-3.5 text-right">कार्रवाई</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredMembers.map((m, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/40 transition">
                        <td className="p-3.5 font-mono font-bold text-[#0033A0]">{m.memberId || 'JNP-UK-XXXXX'}</td>
                        <td className="p-3.5 font-bold text-gray-900">{m.name}</td>
                        <td className="p-3.5 text-gray-600 font-mono">{m.mobile}</td>
                        <td className="p-3.5 text-gray-600">
                          <span className="font-semibold text-gray-800">{m.constituency}</span> ({m.district})
                        </td>
                        <td className="p-3.5">
                          <span className="bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded text-[10px]">
                            {m.wing || 'मुख्य संगठन'}
                          </span>
                        </td>
                        <td className="p-3.5 text-gray-700 font-medium">{m.role || 'सक्रिय कार्यकर्ता'}</td>
                        <td className="p-3.5">
                          <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            ✓ {m.status || 'सक्रिय'}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={`tel:${m.mobile}`}
                              className="p-1.5 bg-gray-100 hover:bg-green-100 text-green-700 rounded-lg transition"
                              title="सीधे कॉल करें"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`https://wa.me/91${m.mobile.replace(/\D/g,'')}?text=नमस्ते%20${encodeURIComponent(m.name)}%20जी,%20जन%20निर्माण%20पार्टी`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 bg-gray-100 hover:bg-green-100 text-[#25D366] rounded-lg transition"
                              title="व्हाट्सएप संदेश भेजें"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                            <button
                              onClick={() => setSelectedMember(m)}
                              className="bg-[#0033A0] hover:bg-blue-800 text-white px-2.5 py-1 rounded text-[11px] font-bold"
                            >
                              विवरण
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Member Profile Drawer Modal */}
            {selectedMember && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white max-w-lg w-full rounded-3xl p-6 shadow-2xl space-y-4 border border-gray-200 animate-fadeIn text-left font-devanagari">
                  <div className="flex justify-between items-center border-b pb-3">
                    <div>
                      <span className="text-[10px] font-bold bg-blue-100 text-[#0033A0] px-2 py-0.5 rounded">
                        {selectedMember.memberId}
                      </span>
                      <h3 className="font-black text-gray-900 text-lg mt-1">{selectedMember.name}</h3>
                    </div>
                    <button onClick={() => setSelectedMember(null)} className="text-gray-400 hover:text-black">✕</button>
                  </div>

                  <div className="space-y-3 text-xs text-gray-700">
                    <div className="grid grid-cols-2 gap-3 bg-gray-50 p-3.5 rounded-xl border border-gray-200">
                      <div>
                        <span className="text-gray-500 block">मोबाइल नंबर:</span>
                        <strong className="font-mono text-sm">{selectedMember.mobile}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block">विधानसभा व जनपद:</span>
                        <strong>{selectedMember.constituency}, {selectedMember.district}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block">प्रकोष्ठ (Wing):</span>
                        <strong>{selectedMember.wing || 'मुख्य संगठन'}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block">दायित्व (Role):</span>
                        <strong>{selectedMember.role || 'सक्रिय कार्यकर्ता'}</strong>
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-gray-800 block mb-1">कार्यकर्ता नोट्स एवं संगठनात्मक टिप्पणी:</span>
                      <p className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-950 font-medium">
                        {selectedMember.notes || 'कोई टिप्पणी दर्ज नहीं है।'}
                      </p>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <a
                        href={`https://wa.me/91${selectedMember.mobile.replace(/\D/g,'')}?text=नमस्ते%20${encodeURIComponent(selectedMember.name)}%20जी`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 bg-[#25D366] text-white py-2 rounded-xl text-center font-bold flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp संदेश</span>
                      </a>
                      <a
                        href={`tel:${selectedMember.mobile}`}
                        className="flex-1 bg-blue-900 text-white py-2 rounded-xl text-center font-bold flex items-center justify-center gap-1.5"
                      >
                        <Phone className="w-4 h-4" />
                        <span>कॉल करें</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Add New Member Modal */}
            {showAddMemberModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white max-w-lg w-full rounded-3xl p-6 shadow-2xl space-y-4 border border-gray-200 animate-fadeIn text-left font-devanagari">
                  <div className="flex justify-between items-center border-b pb-3">
                    <h3 className="font-black text-gray-900 text-base">
                      नया कार्यकर्ता / प्राथमिक सदस्य जोड़ें (CRM Entry)
                    </h3>
                    <button onClick={() => setShowAddMemberModal(false)} className="text-gray-400 hover:text-black">✕</button>
                  </div>

                  <form onSubmit={handleAddNewMember} className="space-y-3.5 text-xs">
                    <div>
                      <label className="font-bold text-gray-800 block mb-1">पूरा नाम *</label>
                      <input
                        type="text"
                        required
                        value={newMemberForm.name}
                        onChange={(e) => setNewMemberForm({ ...newMemberForm, name: e.target.value })}
                        placeholder="उदा. राहुल सिंह चौहान"
                        className="w-full p-2.5 border border-gray-300 rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-gray-800 block mb-1">मोबाइल नंबर (10 अंक) *</label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={newMemberForm.mobile}
                        onChange={(e) => setNewMemberForm({ ...newMemberForm, mobile: e.target.value.replace(/\D/g,'') })}
                        placeholder="उदा. 9897100000"
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-gray-800 block mb-1">जनपद (District)</label>
                        <select
                          value={newMemberForm.district}
                          onChange={(e) => setNewMemberForm({ ...newMemberForm, district: e.target.value })}
                          className="w-full p-2.5 border border-gray-300 rounded-xl"
                        >
                          {uttarakhandDistricts.map(d => (
                            <option key={d.id} value={d.name.hi}>{d.name.hi}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="font-bold text-gray-800 block mb-1">विधानसभा</label>
                        <input
                          type="text"
                          value={newMemberForm.constituency}
                          onChange={(e) => setNewMemberForm({ ...newMemberForm, constituency: e.target.value })}
                          placeholder="उदा. खानपुर, रायपुर..."
                          className="w-full p-2.5 border border-gray-300 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-gray-800 block mb-1">प्रकोष्ठ (Wing)</label>
                        <select
                          value={newMemberForm.wing}
                          onChange={(e) => setNewMemberForm({ ...newMemberForm, wing: e.target.value })}
                          className="w-full p-2.5 border border-gray-300 rounded-xl"
                        >
                          <option value="मुख्य संगठन">मुख्य संगठन</option>
                          <option value="युवा मोर्चा">युवा मोर्चा</option>
                          <option value="महिला मोर्चा">महिला मोर्चा</option>
                          <option value="किसान मोर्चा">किसान मोर्चा</option>
                          <option value="IT सेल">IT सेल</option>
                        </select>
                      </div>

                      <div>
                        <label className="font-bold text-gray-800 block mb-1">दायित्व (Role)</label>
                        <input
                          type="text"
                          value={newMemberForm.role}
                          onChange={(e) => setNewMemberForm({ ...newMemberForm, role: e.target.value })}
                          placeholder="उदा. बूथ अध्यक्ष, सक्रिय कार्यकर्ता"
                          className="w-full p-2.5 border border-gray-300 rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-bold text-gray-800 block mb-1">टिप्पणी / नोट्स</label>
                      <textarea
                        rows={2}
                        value={newMemberForm.notes}
                        onChange={(e) => setNewMemberForm({ ...newMemberForm, notes: e.target.value })}
                        placeholder="कार्यकर्ता से जुड़ी अतिरिक्त जानकारी..."
                        className="w-full p-2.5 border border-gray-300 rounded-xl"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddMemberModal(false)}
                        className="px-4 py-2 bg-gray-100 rounded-xl font-bold"
                      >
                        रद्द करें
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#0033A0] hover:bg-blue-800 text-white rounded-xl font-bold shadow"
                      >
                        CRM में सुरक्षित करें
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 3: Grievances CRM Pipeline                       */}
        {/* ---------------------------------------------------- */}
        {activeAdminTab === 'grievances' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="p-5 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm font-devanagari">
                    प्राप्त नागरिक समस्याएं व समाधान पाइपलाइन (Citizen Grievance Resolution CRM)
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    समस्या दर्ज होने से लेकर अधिकारी नियुक्ति, कार्रवाई और निस्तारण तक का पूरा स्टेटस ट्रैक करें
                  </p>
                </div>
                <span className="text-xs text-gray-600 font-bold bg-white px-3 py-1 rounded-lg border">कुल शिकायतें: {grievancesList.length}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-100 text-gray-600 font-bold border-b border-gray-200">
                    <tr>
                      <th className="p-3.5">टिकट ID</th>
                      <th className="p-3.5">नागरिक का नाम व संपर्क</th>
                      <th className="p-3.5">स्थान</th>
                      <th className="p-3.5">श्रेणी व विषय</th>
                      <th className="p-3.5">वर्तमान स्थिति</th>
                      <th className="p-3.5">प्रभारी अधिकारी / संयोजक</th>
                      <th className="p-3.5 text-right">कार्रवाई</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {grievancesList.map((g) => (
                      <tr key={g.ticketId} className="hover:bg-blue-50/40 transition">
                        <td className="p-3.5 font-mono font-bold text-[#0033A0]">{g.ticketId}</td>
                        <td className="p-3.5 font-medium text-gray-900">{g.name} ({g.phone})</td>
                        <td className="p-3.5 text-gray-600">{g.constituency}, {g.district}</td>
                        <td className="p-3.5">
                          <span className="block font-bold text-gray-800">{g.category}</span>
                          <span className="text-[11px] text-gray-500 line-clamp-1">{g.subject}</span>
                        </td>
                        <td className="p-3.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            g.status === 'Resolved' ? 'bg-green-100 text-[#046A38]' :
                            g.status === 'Action In Progress' ? 'bg-blue-100 text-[#0033A0]' : 'bg-orange-100 text-[#FF671F]'
                          }`}>
                            {g.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-[11px] text-gray-700 font-semibold">{g.officer}</td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => {
                              setSelectedGrievance(g);
                              setNewStatus(g.status);
                              setNewOfficerNotes(g.notes || '');
                              setNewOfficerName(g.officer || '');
                            }}
                            className="bg-[#0033A0] hover:bg-blue-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow"
                          >
                            अपडेट / निस्तारण
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Grievance Status Update Modal */}
            {selectedGrievance && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white max-w-lg w-full rounded-3xl p-6 shadow-2xl space-y-4 border border-gray-200 animate-fadeIn text-left font-devanagari">
                  <div className="flex justify-between items-center border-b pb-3">
                    <div>
                      <span className="text-[10px] font-bold bg-blue-100 text-[#0033A0] px-2 py-0.5 rounded">
                        {selectedGrievance.ticketId}
                      </span>
                      <h3 className="font-bold text-gray-900 text-sm mt-1">
                        नागरिक शिकायत समाधान प्रबंधन
                      </h3>
                    </div>
                    <button onClick={() => setSelectedGrievance(null)} className="text-gray-400 hover:text-black">✕</button>
                  </div>

                  <form onSubmit={handleUpdateGrievanceStatus} className="space-y-4 text-xs">
                    <div className="bg-gray-50 p-3 rounded-xl border space-y-1">
                      <span className="text-gray-700 block"><strong>नागरिक:</strong> {selectedGrievance.name} ({selectedGrievance.phone})</span>
                      <span className="text-gray-700 block"><strong>स्थान:</strong> {selectedGrievance.constituency}, {selectedGrievance.district}</span>
                      <span className="text-gray-700 block"><strong>समस्या:</strong> {selectedGrievance.subject}</span>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700">नई स्थिति (Status Pipeline):</label>
                      <select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                      >
                        <option value="Submitted">Submitted (दर्ज)</option>
                        <option value="Under Review">Under Review (समीक्षाधीन)</option>
                        <option value="Officer Assigned">Officer Assigned (प्रभारी नियुक्त)</option>
                        <option value="Action In Progress">Action In Progress (कार्रवाई जारी)</option>
                        <option value="Resolved">Resolved (सफलतापूर्वक निस्तारित)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700">प्रभारी संयोजक / अधिकारी का नाम:</label>
                      <input
                        type="text"
                        value={newOfficerName}
                        onChange={(e) => setNewOfficerName(e.target.value)}
                        placeholder="उदा. चौधरी कुलदीप सिंह (क्षेत्रीय समन्वयक)"
                        className="w-full p-2.5 border border-gray-300 rounded-xl"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-gray-700">कार्रवाई रिपोर्ट / अधिकारी टिप्पणी:</label>
                      <textarea
                        rows={3}
                        value={newOfficerNotes}
                        onChange={(e) => setNewOfficerNotes(e.target.value)}
                        className="w-full p-2.5 border border-gray-300 rounded-xl leading-relaxed"
                        placeholder="विभागीय वार्ता, स्थल निरीक्षण या समाधान का विवरण लिखें..."
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedGrievance(null)}
                        className="px-4 py-2 bg-gray-100 rounded-xl font-bold"
                      >
                        रद्द करें
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#0033A0] hover:bg-blue-800 text-white rounded-xl font-bold shadow"
                      >
                        सेव करें व नागरिक को SMS भेजें
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 4: Broadcast Outreach CRM (WhatsApp / SMS)       */}
        {/* ---------------------------------------------------- */}
        {activeAdminTab === 'broadcast' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 text-base font-devanagari flex items-center gap-2">
                  <Send className="w-5 h-5 text-purple-700" />
                  <span>जन संवाद WhatsApp एवं SMS प्रसारण केंद्र (Mass Outreach Center)</span>
                </h3>
                <p className="text-xs text-gray-500">
                  पार्टी के सभी 1.85 लाख कार्यकर्ताओं या चयनित जनपदों/प्रकोष्ठों को एक क्लिक में आधिकारिक संदेश प्रसारित करें।
                </p>
              </div>

              {broadcastSuccess && (
                <div className="p-4 bg-green-50 text-[#046A38] text-xs font-bold rounded-xl border border-green-200 flex items-center space-x-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>✓ प्रसारण संदेश सफलतापूर्वक कतारबद्ध कर दिया गया है! 1,240 सक्रिय कार्यकर्ताओं को WhatsApp/SMS प्रेषित।</span>
                </div>
              )}

              <form onSubmit={handleSendBroadcast} className="space-y-5 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">लक्षित दर्शक वर्ग (Target Audience Group):</label>
                    <select
                      value={broadcastTarget}
                      onChange={(e) => setBroadcastTarget(e.target.value)}
                      className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                    >
                      <option value="all">समस्त 13 जनपदों के सक्रिय कार्यकर्ता (1.85 लाख)</option>
                      <option value="haridwar">हरिद्वार जिला (खानपुर, लक्सर, रुड़की - 70K सदस्य)</option>
                      <option value="dehradun">देहरादून जिला (रायपुर, राजपुर, डोईवाला - 44K सदस्य)</option>
                      <option value="youth">युवा मोर्चा प्रदेश प्रतिनिधि</option>
                      <option value="women">महिला मोर्चा शक्ति केंद्र</option>
                      <option value="kisan">किसान मोर्चा संयोजक व गन्ना किसान</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-800">टेम्पलेट चुनें (Template):</label>
                    <select
                      value={broadcastTemplate}
                      onChange={(e) => {
                        setBroadcastTemplate(e.target.value);
                        if (e.target.value === 'yatra') {
                          setBroadcastCustomText('प्रिय साथी, 15 दिसंबर से जन निर्माण पार्टी की ऐतिहासिक "पहाड़ बचाओ-रोजगार लाओ" रथ यात्रा शुरू हो रही है। अपनी विधानसभा में स्वागत की तैयारी करें। - उमेश कुमार, मुख्य संरक्षक');
                        } else if (e.target.value === 'booth') {
                          setBroadcastCustomText('संगठनात्मक निर्देश: राष्ट्रीय अध्यक्ष सोनिया शर्मा जी के निर्देशानुसार आगामी 20 दिनों में 11 सदस्यीय बूथ समिति का गठन अनिवार्य है। - केंद्रीय कार्यालय');
                        } else if (e.target.value === 'camp') {
                          setBroadcastCustomText('खानपुर शिविर सूचना: खानपुर में 151 कन्या विवाह एवं निःशुल्क स्वास्थ्य महा-शिविर में रजिस्ट्रेशन जारी है। हेल्पलाइन: +91 74550 55555 पर संपर्क करें।');
                        }
                      }}
                      className="w-full p-2.5 border border-gray-300 rounded-xl font-bold"
                    >
                      <option value="yatra">पहाड़ बचाओ रथ यात्रा आमंत्रण</option>
                      <option value="booth">बूथ सशक्तिकरण निर्देश</option>
                      <option value="camp">खानपुर 151 कन्या विवाह व स्वास्थ्य शिविर</option>
                      <option value="custom">कस्टम संदेश</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-800">संदेश का पाठ (Message Body):</label>
                  <textarea
                    rows={4}
                    required
                    value={broadcastCustomText}
                    onChange={(e) => setBroadcastCustomText(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-xl leading-relaxed text-xs focus:ring-2 focus:ring-purple-600 focus:outline-none"
                  />
                  <span className="text-[11px] text-gray-400">कुल वर्ण: {broadcastCustomText.length} | अनुमानित SMS क्रेडिट: 1 SMS प्रति प्राप्तकर्ता</span>
                </div>

                <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="text-xs text-purple-950">
                    <strong className="block">प्रसारण पूर्वावलोकन:</strong>
                    <span>"{broadcastCustomText}"</span>
                  </div>

                  <button
                    type="submit"
                    className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2.5 rounded-xl font-bold transition flex items-center space-x-2 shrink-0 shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>तुरंत प्रसारण भेजें</span>
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 5: Assembly Constituencies & Booth Matrix        */}
        {/* ---------------------------------------------------- */}
        {activeAdminTab === 'constituencies' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 text-base font-devanagari">
                उत्तराखंड 70 विधानसभा क्षेत्र एवं बूथ संयोजक मैट्रिक्स
              </h3>
              <p className="text-xs text-gray-500 mb-6">
                सभी 13 जनपदों के विधानसभा संयोजकों एवं कार्यक्षेत्र का विवरण
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {uttarakhandDistricts.map((d) => (
                  <div key={d.id} className="border border-gray-200 rounded-2xl p-4 bg-gray-50/50 space-y-3">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                      <div className="font-black text-gray-900 text-sm">{d.name.hi} ({d.name.en})</div>
                      <span className="text-[10px] bg-blue-100 text-[#0033A0] font-bold px-2 py-0.5 rounded">
                        {d.constituencies.length} विधानसभाएं
                      </span>
                    </div>

                    <div className="space-y-2">
                      {d.constituencies.map((c) => (
                        <div key={c.id} className="bg-white p-2.5 rounded-xl border border-gray-200 text-xs space-y-1">
                          <div className="flex justify-between items-center font-bold text-gray-800">
                            <span>{c.name.hi}</span>
                            <span className="text-[10px] text-green-700 font-semibold">● बूथ समिति सक्रिय</span>
                          </div>
                          <div className="text-[11px] text-gray-500 flex justify-between items-center">
                            <span>प्रभारी: {c.coordinator}</span>
                            <a href={`tel:${c.phone}`} className="text-[#0033A0] font-mono hover:underline">{c.phone}</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* TAB 6: Analytics Overview                            */}
        {/* ---------------------------------------------------- */}
        {activeAdminTab === 'analytics' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">कुल सक्रिय सदस्य व कार्यकर्ता</span>
                <div className="text-3xl font-black text-[#0033A0] mt-1">185,420</div>
                <span className="text-[11px] text-green-600 font-semibold">↑ +1,240 आज नए जुड़े</span>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">प्राप्त जन शिकायतें</span>
                <div className="text-3xl font-black text-[#FF671F] mt-1">{grievancesList.length + 14887}</div>
                <span className="text-[11px] text-blue-600 font-semibold">94.2% निस्तारण दर</span>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">सक्रिय बूथ समितियां</span>
                <div className="text-3xl font-black text-[#046A38] mt-1">4,850</div>
                <span className="text-[11px] text-gray-500 font-semibold">70/70 विधानसभाएं</span>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                <span className="text-xs text-gray-500 font-bold uppercase">लाइव घोषणाएं</span>
                <div className="text-3xl font-black text-purple-700 mt-1">{announcementsList.length}</div>
                <span className="text-[11px] text-green-600 font-semibold">100% वेबसाइट सिंक</span>
              </div>
            </div>

            {/* District Breakdown Table */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900 text-base font-devanagari">
                शीर्ष जनपदों में सदस्यता प्रसार (District-Wise Penetration)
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

      </div>
    </div>
  );
}
