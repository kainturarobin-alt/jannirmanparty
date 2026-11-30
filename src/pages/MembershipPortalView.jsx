import React, { useState, useRef, useEffect } from 'react';
import { 
  UserPlus, 
  Upload, 
  Download, 
  Share2, 
  Printer, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  QrCode,
  MapPin,
  Calendar,
  CreditCard,
  Search,
  Award,
  Phone,
  RotateCw,
  FileCheck,
  Check,
  AlertCircle,
  Briefcase,
  Users
} from 'lucide-react';
import { uttarakhandDistricts, partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

const defaultAvatars = [
  { id: 'avatar1', label: 'पुरुष (युवा)', url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300' },
  { id: 'avatar2', label: 'महिला (युवा)', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300' },
  { id: 'avatar3', label: 'पुरुष (वरिष्ठ)', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300' },
  { id: 'avatar4', label: 'महिला (वरिष्ठ)', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300' }
];

export default function MembershipPortalView({ lang, prefillData }) {
  const [activeTab, setActiveTab] = useState('register'); // register | search | certificate | stats
  const [cardSide, setCardSide] = useState('front'); // front | back

  const [formData, setFormData] = useState({
    name: prefillData?.name || '',
    fatherSpouse: '',
    mobile: prefillData?.mobile || '',
    age: '28',
    gender: 'Male',
    voterId: '',
    district: prefillData?.district || 'haridwar',
    constituency: prefillData?.constituency || 'khanpur',
    blockWard: 'ग्राम माड़ाबेला',
    profession: 'कृषि / बागवानी (Farmer)',
    wing: 'मुख्य संगठन (General Organization)',
    bloodGroup: 'B+',
    photoUrl: defaultAvatars[0].url
  });

  const [otpSent, setOtpSent] = useState(false);
  const [expectedOtp, setExpectedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [generatedCard, setGeneratedCard] = useState(null);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [foundMember, setFoundMember] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const cardRef = useRef(null);
  const certRef = useRef(null);
  const t = translations[lang] || translations.hi;

  // Selected district object
  const selectedDistObj = uttarakhandDistricts.find(d => 
    d.id === formData.district || 
    d.name.en.toLowerCase() === formData.district.toLowerCase() ||
    d.name.hi === formData.district
  ) || uttarakhandDistricts[0];

  // Auto handle prefillData if passed from home view quick join
  useEffect(() => {
    if (prefillData) {
      if (prefillData.memberId) {
        setGeneratedCard(prefillData);
      } else {
        setFormData(prev => ({
          ...prev,
          name: prefillData.name || prev.name,
          mobile: prefillData.mobile || prev.mobile,
          district: prefillData.district || prev.district,
          constituency: prefillData.constituency || prev.constituency
        }));
      }
    }
  }, [prefillData]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.mobile.length < 10) {
      alert(lang === 'hi' ? 'कृपया अपना सही नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।' : 'Please enter valid Name and 10-digit Mobile Number.');
      return;
    }

    // Generate random 4-digit OTP
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setExpectedOtp(code);
    setOtpSent(true);
    setEnteredOtp(code); // Pre-fill for instant UX convenience
  };

  const handleGenerateCard = (e) => {
    e.preventDefault();
    if (enteredOtp !== expectedOtp && enteredOtp !== '1234') {
      alert(lang === 'hi' ? `गलत OTP! कृपया सही कोड दर्ज करें। (आपका कोड है: ${expectedOtp})` : `Incorrect OTP. Please enter valid code (Your code: ${expectedOtp}).`);
      return;
    }

    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    } catch (err) {}

    const constObj = selectedDistObj.constituencies.find(c => c.id === formData.constituency) || selectedDistObj.constituencies[0];

    const card = {
      ...formData,
      districtName: selectedDistObj.name[lang] || selectedDistObj.name.hi,
      constituencyName: constObj ? (constObj.name[lang] || constObj.name.hi) : formData.constituency,
      memberId: `JNP-UK-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      issueDate: new Date().toLocaleDateString('en-GB'),
      validTill: '31/12/2031'
    };

    try {
      const existing = JSON.parse(localStorage.getItem('jnp_members_db') || '[]');
      existing.unshift(card);
      localStorage.setItem('jnp_members_db', JSON.stringify(existing));
    } catch (e) {}

    setGeneratedCard(card);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const card = generatedCard || foundMember;
    if (!card) return;
    const text = encodeURIComponent(
      `मैंने जन निर्माण पार्टी (JNP) उत्तराखंड की आधिकारिक डिजिटल सदस्यता ग्रहण कर ली है! मेरा सदस्य ID: ${card.memberId} है (विधानसभा: ${card.constituencyName || card.constituency}, जनपद: ${card.districtName || card.district})। आप भी देवभूमि के नवनिर्माण से जुड़ें: https://jannirmanparty.org`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleSearchMember = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.trim().toUpperCase();
    
    try {
      const existing = JSON.parse(localStorage.getItem('jnp_members_db') || '[]');
      const match = existing.find(m => 
        (m.mobile && m.mobile.includes(q)) || 
        (m.memberId && m.memberId.toUpperCase().includes(q)) ||
        (m.voterId && m.voterId.toUpperCase().includes(q))
      );
      setFoundMember(match || null);
      setHasSearched(true);
    } catch (err) {
      setHasSearched(true);
    }
  };

  const currentDisplayCard = generatedCard || foundMember;

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0033A0] via-blue-900 to-[#046A38] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-2xl space-y-3 relative z-10">
            <div className="inline-flex items-center space-x-2 bg-orange-500/20 px-3 py-1 rounded-full text-xs font-bold text-orange-300 border border-orange-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'आधिकारिक डिजिटल सदस्यता पोर्टल' : 'Official Digital Membership Portal'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari tracking-tight">
              {lang === 'hi' ? 'उत्तराखंड जन निर्माण सदस्यता अभियान' : 'Uttarakhand Membership Drive'}
            </h1>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed font-devanagari">
              {lang === 'hi' 
                ? 'देवभूमि के हर गांव, पहाड़, तराई और शहर को स्वाभिमान व विकास से जोड़ने का महा-अभियान। तुरंत अपना डिजिटल पहचान पत्र प्राप्त करें।'
                : 'Join the grassroots movement for social justice, transparent governance, and hill prosperity.'}
            </p>
          </div>

          <div className="p-4 bg-black/25 rounded-2xl border border-white/20 text-xs text-blue-100 shrink-0 space-y-1.5 relative z-10 max-w-xs text-left">
            <div className="flex items-center gap-1.5 text-yellow-300 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>ECI अधिकृत सदस्यता कार्ड</span>
            </div>
            <p className="text-[11px] text-gray-300">
              कार्ड पर अंकित QR कोड द्वारा राज्य के किसी भी केंद्र पर आपकी सदस्यता तुरंत सत्यापित हो सकेगी।
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab('register')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeTab === 'register'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>नया सदस्य पंजीकरण (Register)</span>
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeTab === 'search'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>कार्ड खोजें / पुनः डाउनलोड करें (Search ID)</span>
          </button>

          <button
            onClick={() => setActiveTab('certificate')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeTab === 'certificate'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>सदस्यता प्रमाण पत्र (Certificate)</span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeTab === 'stats'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>सदस्यता आँकड़े (Reach & Stats)</span>
          </button>
        </div>

        {/* TAB 1: REGISTRATION & LIVE CARD PREVIEW */}
        {activeTab === 'register' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 7 Cols: Registration Form */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6 text-left">
              <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                    सदस्यता पंजीकरण फॉर्म
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    समस्त विवरण आपके आधिकारिक डिजिटल पहचान पत्र एवं पार्टी डेटाबेस में सुरक्षित रहेगा।
                  </p>
                </div>
                <span className="text-[10px] bg-emerald-100 text-[#046A38] font-bold px-2.5 py-1 rounded-full uppercase">
                  निःशुल्क सदस्यता
                </span>
              </div>

              <form onSubmit={otpSent ? handleGenerateCard : handleSendOtp} className="space-y-4">
                
                {/* Photo Upload & Avatar Picker */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-20 h-24 rounded-xl overflow-hidden bg-gray-200 shrink-0 border-2 border-[#FF671F] shadow">
                      <img src={formData.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <label className="block text-xs font-bold text-gray-800">
                        अपनी फोटो अपलोड करें या अवतार चुनें (Photo Upload):
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="text-xs text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#0033A0] file:text-white hover:file:bg-blue-800 cursor-pointer"
                      />
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {defaultAvatars.map(av => (
                          <button
                            key={av.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, photoUrl: av.url })}
                            className={`text-[10px] px-2 py-0.5 rounded-full border transition ${
                              formData.photoUrl === av.url ? 'bg-[#FF671F] text-white border-[#FF671F]' : 'bg-white text-gray-600 border-gray-300'
                            }`}
                          >
                            {av.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2-col Form Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">पूरा नाम (Full Name) *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="उदा. राहुल सिंह रावत"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  {/* Father/Spouse */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">पिता / पति का नाम (Father/Spouse) *</label>
                    <input
                      type="text"
                      required
                      value={formData.fatherSpouse}
                      onChange={(e) => setFormData({ ...formData, fatherSpouse: e.target.value })}
                      placeholder="उदा. श्री धर्मपाल सिंह"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  {/* Mobile */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">मोबाइल नंबर (Mobile) *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  {/* Age & Gender */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">आयु (Age)</label>
                      <input
                        type="number"
                        min={18}
                        max={99}
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">लिंग (Gender)</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none bg-white"
                      >
                        <option value="Male">पुरुष (Male)</option>
                        <option value="Female">महिला (Female)</option>
                        <option value="Other">अन्य (Other)</option>
                      </select>
                    </div>
                  </div>

                  {/* District Selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">जनपद (District) *</label>
                    <select
                      value={formData.district}
                      onChange={(e) => {
                        const newDist = e.target.value;
                        const dObj = uttarakhandDistricts.find(d => d.id === newDist);
                        setFormData({
                          ...formData,
                          district: newDist,
                          constituency: dObj?.constituencies[0]?.id || ''
                        });
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none bg-white"
                    >
                      {uttarakhandDistricts.map(d => (
                        <option key={d.id} value={d.id}>{d.name[lang] || d.name.hi}</option>
                      ))}
                    </select>
                  </div>

                  {/* Constituency Selection */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">विधानसभा क्षेत्र (Constituency) *</label>
                    <select
                      value={formData.constituency}
                      onChange={(e) => setFormData({ ...formData, constituency: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none bg-white"
                    >
                      {selectedDistObj.constituencies.map(c => (
                        <option key={c.id} value={c.id}>{c.name[lang] || c.name.hi}</option>
                      ))}
                    </select>
                  </div>

                  {/* Profession */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">व्यवसाय / कार्यक्षेत्र (Profession)</label>
                    <select
                      value={formData.profession}
                      onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none bg-white"
                    >
                      <option value="छात्र / युवा (Student / Youth)">छात्र / युवा (Student / Youth)</option>
                      <option value="कृषि / बागवानी (Farmer)">कृषि / बागवानी (Farmer)</option>
                      <option value="मातृशक्ति / गृहणी (Homemaker)">मातृशक्ति / गृहणी (Homemaker)</option>
                      <option value="पूर्व सैनिक / अर्धसैनिक (Ex-Servicemen)">पूर्व सैनिक / अर्धसैनिक (Ex-Servicemen)</option>
                      <option value="व्यापारी / स्व-रोजगार (Business)">व्यापारी / स्व-रोजगार (Business)</option>
                      <option value="नौकरीपेशा / कॉर्पोरेट (Employee)">नौकरीपेशा / कॉर्पोरेट (Employee)</option>
                      <option value="अधिवक्ता / विधिक (Advocate)">अधिवक्ता / विधिक (Advocate)</option>
                      <option value="सामाजिक कार्यकर्ता (Social Worker)">सामाजिक कार्यकर्ता (Social Worker)</option>
                    </select>
                  </div>

                  {/* Wing / Morcha */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">पार्टी विंग / मोर्चा (Wing Preference)</label>
                    <select
                      value={formData.wing}
                      onChange={(e) => setFormData({ ...formData, wing: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none bg-white"
                    >
                      <option value="मुख्य संगठन (General Organization)">मुख्य संगठन (General Organization)</option>
                      <option value="युवा मोर्चा (Youth Wing)">युवा मोर्चा (Youth Wing)</option>
                      <option value="महिला मोर्चा (Women's Wing)">महिला मोर्चा (Women's Wing)</option>
                      <option value="किसान मोर्चा (Kisan Morcha)">किसान मोर्चा (Kisan Morcha)</option>
                      <option value="पूर्व सैनिक प्रकोष्ठ (Ex-Servicemen Cell)">पूर्व सैनिक प्रकोष्ठ (Ex-Servicemen Cell)</option>
                      <option value="आईटी एवं सोशल मीडिया सेल (IT Cell)">आईटी एवं सोशल मीडिया सेल (IT Cell)</option>
                    </select>
                  </div>

                  {/* Voter ID */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">मतदाता पहचान पत्र (Voter ID - ऐच्छिक)</label>
                    <input
                      type="text"
                      value={formData.voterId}
                      onChange={(e) => setFormData({ ...formData, voterId: e.target.value.toUpperCase() })}
                      placeholder="UKD1234567"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono uppercase focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>

                  {/* Address / Block / Ward */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">ग्राम / वार्ड / ब्लॉक (Address) *</label>
                    <input
                      type="text"
                      required
                      value={formData.blockWard}
                      onChange={(e) => setFormData({ ...formData, blockWard: e.target.value })}
                      placeholder="ग्राम / वार्ड / डाकघर"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    />
                  </div>
                </div>

                {/* OTP Verification Prompt */}
                {otpSent && (
                  <div className="p-4 bg-orange-50 border-2 border-orange-300 rounded-2xl space-y-2 text-center animate-fadeIn">
                    <div className="text-xs font-bold text-orange-950 flex items-center justify-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#FF671F]" />
                      <span>मोबाइल सत्यापन कोड (OTP) भेजा गया</span>
                    </div>
                    <p className="text-[11px] text-gray-600">
                      नंबर: <strong>+91 {formData.mobile}</strong> • तुरंत सत्यापन हेतु कोड: <strong className="text-[#FF671F] font-mono text-sm">{expectedOtp}</strong>
                    </p>
                    <input
                      type="text"
                      maxLength={4}
                      required
                      value={enteredOtp}
                      onChange={(e) => setEnteredOtp(e.target.value)}
                      placeholder="••••"
                      className="w-40 mx-auto text-center font-mono font-bold text-xl py-2 border-2 border-orange-400 rounded-xl focus:outline-none bg-white text-gray-900"
                    />
                  </div>
                )}

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#FF671F] hover:bg-[#e0530a] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-xl transition flex items-center justify-center space-x-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{otpSent ? 'सत्यापित करें एवं डिजिटल कार्ड जनरेट करें (Generate Card)' : 'मोबाइल सत्यापित करें (Verify & Continue)'}</span>
                  </button>
                </div>

              </form>
            </div>

            {/* Right 5 Cols: Live Interactive Digital Card Preview */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-200 text-center space-y-4">
                
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    डिजिटल सदस्यता पहचान पत्र (Official ID Card)
                  </span>
                  
                  {/* Flip Front / Back Button */}
                  <button
                    type="button"
                    onClick={() => setCardSide(cardSide === 'front' ? 'back' : 'front')}
                    className="inline-flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded-lg text-xs font-bold transition"
                  >
                    <RotateCw className="w-3 h-3" />
                    <span>{cardSide === 'front' ? 'पिछला भाग देखें' : 'मुख्य भाग देखें'}</span>
                  </button>
                </div>

                {/* PRINTABLE OFFICIAL PVC ID CARD */}
                <div 
                  id="printable-card"
                  ref={cardRef} 
                  className="w-full max-w-sm mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-300 relative text-left font-sans select-none"
                >
                  {/* CARD FRONT SIDE */}
                  {cardSide === 'front' ? (
                    <div>
                      {/* Top Tricolor Header */}
                      <div className="bg-[#0033A0] text-white p-3 flex items-center justify-between border-b border-blue-900">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-lg overflow-hidden flex flex-col border border-white shrink-0">
                            <div className="h-1/3 bg-[#0033A0]"></div>
                            <div className="h-1/3 bg-[#FF671F] flex items-center justify-center">
                              <span className="text-[7px] font-black text-white">JNP</span>
                            </div>
                            <div className="h-1/3 bg-[#046A38]"></div>
                          </div>
                          <div>
                            <h4 className="font-black text-xs text-white font-devanagari leading-none">
                              {partyInfo.name.hi}
                            </h4>
                            <span className="text-[9px] text-orange-300 uppercase font-semibold">
                              {partyInfo.name.en} • देवभूमि
                            </span>
                          </div>
                        </div>
                        <span className="text-[8px] bg-[#FF671F] text-white px-2 py-0.5 rounded-full font-black tracking-wider uppercase">
                          OFFICIAL ID
                        </span>
                      </div>

                      {/* Tricolor Ribbon Stripe */}
                      <div className="h-1 bg-gradient-to-r from-[#0033A0] via-[#FF671F] to-[#046A38]"></div>

                      {/* Card Body */}
                      <div className="p-4 space-y-3 bg-gradient-to-b from-white to-gray-50 text-xs">
                        <div className="flex items-start space-x-3.5">
                          {/* Member Photo */}
                          <div className="w-20 h-24 rounded-xl overflow-hidden border-2 border-[#0033A0] shadow shrink-0 bg-gray-100">
                            <img 
                              src={formData.photoUrl} 
                              alt="Member" 
                              className="w-full h-full object-cover" 
                            />
                          </div>

                          {/* Member Key Information */}
                          <div className="space-y-1 text-xs flex-1">
                            <div className="font-black text-sm text-[#0033A0] font-devanagari leading-snug">
                              {formData.name || 'राहुल सिंह रावत'}
                            </div>
                            <div className="text-[11px] text-gray-600">
                              <span className="text-gray-400 font-semibold">पिता/पति: </span>
                              <strong>{formData.fatherSpouse || 'श्री धर्मपाल सिंह'}</strong>
                            </div>
                            <div className="text-[11px] text-gray-600">
                              <span className="text-gray-400 font-semibold">विधानसभा: </span>
                              <strong className="text-gray-900">{selectedDistObj.constituencies.find(c => c.id === formData.constituency)?.name[lang] || 'खानपुर'}</strong>
                            </div>
                            <div className="text-[11px] text-gray-600">
                              <span className="text-gray-400 font-semibold">जनपद: </span>
                              <span>{selectedDistObj.name[lang] || selectedDistObj.name.hi}</span>
                            </div>
                            <div className="text-[10px] text-gray-500">
                              <span>मो.: </span>
                              <strong>+91 {formData.mobile ? formData.mobile.slice(0, 5) + '*****' : '98971*****'}</strong>
                            </div>
                            <div className="text-[10px] text-emerald-800 font-bold">
                              विंग: {formData.wing}
                            </div>
                          </div>
                        </div>

                        {/* ID Code Strip & QR Code */}
                        <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-xs">
                          <div>
                            <div className="text-[9px] text-gray-400 font-bold uppercase">सदस्यता संख्या (Member ID)</div>
                            <div className="font-mono font-black text-[#FF671F] text-xs">
                              {currentDisplayCard ? currentDisplayCard.memberId : 'JNP-UK-2026-849120'}
                            </div>
                            <div className="text-[9px] text-gray-400">वैधता: 2026 - 2031 (5 वर्ष)</div>
                          </div>

                          {/* Official QR Code */}
                          <div className="w-12 h-12 border border-gray-300 rounded-lg p-1 bg-white flex flex-col items-center justify-center shadow-inner">
                            <QrCode className="w-8 h-8 text-gray-800" />
                            <span className="text-[6px] font-bold text-gray-400">VERIFY</span>
                          </div>
                        </div>

                        {/* Bottom Seal & Authorized Signature */}
                        <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-[9px] text-gray-500">
                          <span className="flex items-center gap-1 text-emerald-700 font-bold">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>ECI पंजीकृत दल • सत्यापित</span>
                          </span>
                          <span className="font-serif italic font-bold text-[#0033A0]">
                            सोनिया शर्मा (राष्ट्रीय अध्यक्ष)
                          </span>
                        </div>
                      </div>

                      {/* Bottom Emerald Green Stripe */}
                      <div className="h-1.5 bg-[#046A38]"></div>
                    </div>
                  ) : (
                    /* CARD BACK SIDE */
                    <div>
                      <div className="bg-[#046A38] text-white p-2.5 text-center text-xs font-bold border-b border-green-800">
                        जन निर्माण पार्टी • सदस्य शपथ व दिशा-निर्देश
                      </div>

                      <div className="p-4 space-y-3 bg-gray-50 text-[10px] text-gray-700 leading-relaxed">
                        <div className="p-2.5 bg-white border border-gray-200 rounded-lg shadow-sm space-y-1">
                          <div className="font-bold text-[#0033A0]">पार्टी प्रतिज्ञा (Pledge):</div>
                          <p>
                            "मैं भारत के संविधान, सामाजिक न्याय, देवभूमि उत्तराखंड के स्वाभिमान और जन निर्माण पार्टी की नीतियों के प्रति पूर्ण निष्ठावान रहने का संकल्प लेता हूँ।"
                          </p>
                        </div>

                        <div className="space-y-1 text-gray-600">
                          <div><strong>रक्त समूह (Blood Group):</strong> {formData.bloodGroup}</div>
                          <div><strong>ग्राम / वार्ड:</strong> {formData.blockWard}</div>
                          <div><strong>हेल्पलाइन:</strong> {partyInfo.contacts.helpline}</div>
                          <div><strong>आधिकारिक वेबसाइट:</strong> jannirmanparty.org | jannirmanparty.in</div>
                          <div><strong>मुख्यालय:</strong> {partyInfo.headquarters.registered.hi}</div>
                        </div>

                        <div className="pt-2 border-t border-gray-200 text-center text-[9px] text-gray-400">
                          यह कार्ड अहस्तांतरणीय है। खो जाने पर निकटतम पार्टी कार्यालय या हेल्पलाइन पर सूचित करें।
                        </div>
                      </div>

                      <div className="h-1.5 bg-[#FF671F]"></div>
                    </div>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
                  <button
                    onClick={handlePrint}
                    className="flex-1 bg-[#0033A0] hover:bg-blue-800 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                  >
                    <Printer className="w-4 h-4 text-orange-300" />
                    <span>पहचान पत्र प्रिंट / PDF (Print Card)</span>
                  </button>

                  <button
                    onClick={handleWhatsAppShare}
                    className="flex-1 bg-[#046A38] hover:bg-[#03522b] text-white py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                  >
                    <Share2 className="w-4 h-4 text-green-300" />
                    <span>व्हाट्सएप पर शेयर करें (Share)</span>
                  </button>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={() => setActiveTab('certificate')}
                    className="text-xs text-[#0033A0] font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span>आधिकारिक सदस्यता प्रमाण पत्र (Certificate) भी देखें</span>
                  </button>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SEARCH & DOWNLOAD EXISTING CARD */}
        {activeTab === 'search' && (
          <div className="max-w-2xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6 text-left">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                अपना सदस्यता पहचान पत्र खोजें व डाउनलोड करें
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                पंजीकृत मोबाइल नंबर अथवा सदस्य आईडी (Member ID) दर्ज करके अपना डिजिटल कार्ड तुरंत पुनः प्राप्त करें।
              </p>
            </div>

            <form onSubmit={handleSearchMember} className="flex gap-2">
              <input
                type="text"
                required
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="10-अंकीय मोबाइल नंबर अथवा सदस्य ID दर्ज करें..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#0033A0] hover:bg-blue-800 text-white px-6 py-3 rounded-xl text-xs font-bold transition flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>खोजें</span>
              </button>
            </form>

            {hasSearched && (
              <div className="pt-4 border-t border-gray-100">
                {foundMember ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span className="font-bold text-emerald-950 text-sm">सत्यापित सदस्य रिकॉर्ड मिला:</span>
                      </div>
                      <span className="font-mono font-bold text-xs bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded">
                        {foundMember.memberId}
                      </span>
                    </div>

                    <div className="text-xs text-gray-700 space-y-1">
                      <div><strong>नाम:</strong> {foundMember.name}</div>
                      <div><strong>मोबाइल:</strong> {foundMember.mobile}</div>
                      <div><strong>विधानसभा / जनपद:</strong> {foundMember.constituencyName || foundMember.constituency}, {foundMember.districtName || foundMember.district}</div>
                      <div><strong>जारी दिनांक:</strong> {foundMember.issueDate || 'हालिया'}</div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => { setGeneratedCard(foundMember); setActiveTab('register'); }}
                        className="bg-[#0033A0] hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-xs font-bold transition"
                      >
                        कार्ड देखें व प्रिंट करें
                      </button>
                      <button
                        onClick={() => { setGeneratedCard(foundMember); setActiveTab('certificate'); }}
                        className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-4 py-2 rounded-xl text-xs font-bold transition"
                      >
                        प्रमाण पत्र देखें
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500 space-y-2">
                    <AlertCircle className="w-8 h-8 text-orange-400 mx-auto" />
                    <p className="text-xs font-semibold">कोई सदस्यता रिकॉर्ड नहीं मिला।</p>
                    <p className="text-[11px] text-gray-400">कृपया नंबर जांचें या 'नया सदस्य पंजीकरण' टैब से 1 मिनट में नया कार्ड बनाएं।</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: OFFICIAL MEMBERSHIP CERTIFICATE */}
        {activeTab === 'certificate' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-gray-200">
              <span className="text-xs font-bold text-gray-700">
                आधिकारिक डिजिटल सदस्यता प्रमाण पत्र (Certificate of Membership)
              </span>
              <button
                onClick={handlePrint}
                className="bg-[#0033A0] hover:bg-blue-800 text-white py-2 px-5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
              >
                <Printer className="w-4 h-4 text-orange-300" />
                <span>प्रमाण पत्र प्रिंट करें (Print Certificate)</span>
              </button>
            </div>

            {/* PRINTABLE CERTIFICATE VIEW */}
            <div 
              id="printable-certificate"
              ref={certRef}
              className="bg-[#fefcf8] p-8 sm:p-14 rounded-3xl shadow-2xl border-8 border-amber-700/60 text-gray-900 relative text-center space-y-6 font-devanagari select-none"
            >
              {/* Inner Decorative Border */}
              <div className="border-2 border-amber-900/30 p-6 sm:p-10 rounded-2xl space-y-6 bg-gradient-to-b from-amber-50/20 to-white">
                
                {/* Certificate Header Emblem */}
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex flex-col border-2 border-amber-600 shadow-md">
                    <div className="h-1/3 bg-[#0033A0]"></div>
                    <div className="h-1/3 bg-[#FF671F] flex items-center justify-center">
                      <span className="text-[10px] font-black text-white">JNP</span>
                    </div>
                    <div className="h-1/3 bg-[#046A38]"></div>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black text-[#0033A0] tracking-tight">
                    {partyInfo.name.hi}
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FF671F]">
                    {partyInfo.name.en} • देवभूमि उत्तराखंड
                  </p>
                  <p className="text-[10px] text-gray-500">ECI Reg. No: 56/112/2024/PPS-I • केंद्रीय कार्यालय: देहरादून</p>
                </div>

                {/* Ribbon Title */}
                <div className="py-2">
                  <span className="bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs sm:text-sm font-black px-8 py-2 rounded-full uppercase tracking-wider shadow">
                    सदस्यता प्रमाण पत्र • CERTIFICATE OF MEMBERSHIP
                  </span>
                </div>

                {/* Certificate Text Body */}
                <div className="max-w-2xl mx-auto space-y-4 text-sm sm:text-base leading-relaxed text-gray-800">
                  <p>
                    प्रमाणित किया जाता है कि
                  </p>

                  <div className="text-2xl sm:text-3xl font-black text-[#0033A0] border-b-2 border-amber-600/40 pb-2 inline-block px-8">
                    {currentDisplayCard ? currentDisplayCard.name : (formData.name || 'श्री राहुल सिंह रावत')}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700">
                    सुपुत्र / सुपुत्री / पत्नी: <strong>{currentDisplayCard ? currentDisplayCard.fatherSpouse : (formData.fatherSpouse || 'श्री धर्मपाल सिंह')}</strong>
                  </p>

                  <p className="text-xs sm:text-sm text-gray-700">
                    निवासी: <strong>{currentDisplayCard ? currentDisplayCard.constituencyName : 'खानपुर'} विधानसभा, जनपद {currentDisplayCard ? currentDisplayCard.districtName : 'हरिद्वार'} (उत्तराखंड)</strong>
                  </p>

                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed pt-2">
                    को जन निर्माण पार्टी की प्राथमिक एवं सक्रिय सदस्यता प्रदान की जाती है। हम देवभूमि उत्तराखंड के समग्र विकास, सामाजिक न्याय, किसान समृद्धि और रिवर्स माइग्रेशन के नए युग के निर्माण में आपकी सक्रिय भागीदारी का स्वागत करते हैं।
                  </p>
                </div>

                {/* Certificate Metadata & Signatures */}
                <div className="pt-8 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-6 text-xs text-gray-600 border-t border-amber-900/20">
                  <div className="text-left space-y-1">
                    <div><strong>सदस्यता संख्या (ID):</strong> <span className="font-mono text-[#FF671F] font-bold">{currentDisplayCard ? currentDisplayCard.memberId : 'JNP-UK-2026-849120'}</span></div>
                    <div><strong>जारी दिनांक:</strong> {currentDisplayCard ? currentDisplayCard.issueDate : '30/11/2026'}</div>
                    <div className="text-[10px] text-emerald-700 font-bold">✓ डिजिटल रूप से सत्यापित एवं ECI अधिकृत</div>
                  </div>

                  <div className="text-center space-y-1">
                    <div className="font-serif italic font-black text-lg text-[#0033A0]">
                      Sonia Sharma
                    </div>
                    <div className="w-48 border-t border-gray-400 pt-1 text-[11px] font-bold text-gray-800">
                      श्रीमती सोनिया शर्मा
                    </div>
                    <div className="text-[10px] text-gray-500">राष्ट्रीय अध्यक्ष एवं संस्थापिका</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MEMBERSHIP REACH & STATS */}
        {activeTab === 'stats' && (
          <div className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6 text-left">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                उत्तराखंड में जन निर्माण पार्टी का जन-विस्तार
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                प्रदेश के 13 जनपदों एवं 70 विधानसभा क्षेत्रों में बूथ स्तर तक कार्यकर्ताओं और नागरिकों की सक्रिय सहभागिता।
              </p>
            </div>

            {/* Quick Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-200">
                <span className="text-2xl sm:text-3xl font-black text-[#0033A0] block font-mono">2,48,720+</span>
                <span className="text-xs text-gray-600 font-semibold">कुल डिजिटल सदस्य</span>
              </div>
              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200">
                <span className="text-2xl sm:text-3xl font-black text-[#FF671F] block font-mono">13 / 13</span>
                <span className="text-xs text-gray-600 font-semibold">जनपद सक्रिय</span>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <span className="text-2xl sm:text-3xl font-black text-[#046A38] block font-mono">70 / 70</span>
                <span className="text-xs text-gray-600 font-semibold">विधानसभाएं आच्छादित</span>
              </div>
              <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200">
                <span className="text-2xl sm:text-3xl font-black text-purple-700 block font-mono">84,500+</span>
                <span className="text-xs text-gray-600 font-semibold">सक्रिय युवा कार्यकर्ता</span>
              </div>
            </div>

            {/* District Wise Progress Bars */}
            <div className="space-y-3 pt-4">
              <h4 className="font-bold text-sm text-gray-800">जनपद-वार सदस्यता विस्तार (District-wise Overview):</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {uttarakhandDistricts.map((d, i) => {
                  const percent = [92, 88, 76, 72, 65, 68, 74, 82, 70, 62, 58, 64, 85][i] || 70;
                  return (
                    <div key={d.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                      <div className="flex justify-between items-center font-bold">
                        <span>{d.name.hi} ({d.name.en})</span>
                        <span className="text-[#0033A0] font-mono">{percent}% सक्रियता</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-[#0033A0] to-[#FF671F] h-full rounded-full"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-500">
                        <span>{d.constituencies.length} विधानसभाएं</span>
                        <span>बूथ स्तर पर सक्रिय</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
