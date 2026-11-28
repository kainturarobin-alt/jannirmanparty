import React, { useState } from 'react';
import { 
  AlertCircle, 
  Search, 
  Send, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  FileText, 
  UserCheck, 
  Sparkles,
  Paperclip,
  CheckCircle
} from 'lucide-react';
import { sampleGrievances, uttarakhandDistricts } from '../data/partyData';
import { translations } from '../data/translations';

export default function GrievancePortalView({ lang }) {
  const [activeTab, setActiveTab] = useState('new'); // 'new' | 'track'
  const [ticketInput, setTicketInput] = useState('');
  
  // Load grievances list from localStorage or fallback to sampleGrievances
  const getGrievanceList = () => {
    try {
      const stored = localStorage.getItem('jnp_grievances_db');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return sampleGrievances;
  };

  const [trackedGrievance, setTrackedGrievance] = useState(() => getGrievanceList()[0]);
  const [notFound, setNotFound] = useState(false);

  // New Grievance form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    district: 'haridwar',
    constituency: 'khanpur',
    category: 'सड़क एवं जलभराव',
    subject: '',
    description: '',
    fileName: ''
  });
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const t = translations[lang];

  const selectedDistObj = uttarakhandDistricts.find(d => d.id === formData.district) || uttarakhandDistricts[0];

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const query = ticketInput.trim().toUpperCase();
    const allGrievances = getGrievanceList();
    const found = allGrievances.find(g => g.ticketId.toUpperCase() === query);
    if (found) {
      setTrackedGrievance(found);
      setNotFound(false);
    } else {
      setNotFound(true);
      setTrackedGrievance(null);
    }
  };

  const handleNewGrievanceSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.subject) {
      alert(lang === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please fill all required fields.');
      return;
    }

    const newTicketId = `JNP-GRV-${Math.floor(10000 + Math.random() * 90000)}`;
    const newGrievance = {
      ticketId: newTicketId,
      name: formData.name,
      phone: formData.phone.slice(0, 5) + '*****X',
      district: selectedDistObj.name[lang],
      constituency: selectedDistObj.constituencies.find(c => c.id === formData.constituency)?.name[lang] || formData.constituency,
      category: formData.category,
      subject: formData.subject,
      status: 'Submitted',
      officer: 'पार्टी आईटी एवं जन संवाद प्रकोष्ठ (समीक्षाधीन)',
      date: new Date().toLocaleDateString('en-GB'),
      notes: 'आपकी शिकायत पार्टी नियंत्रण कक्ष में दर्ज कर संबंधित विधानसभा प्रभारी को प्रेषित कर दी गई है।'
    };

    const currentList = getGrievanceList();
    const updated = [newGrievance, ...currentList];
    try {
      localStorage.setItem('jnp_grievances_db', JSON.stringify(updated));
    } catch (e) {}

    setSubmittedTicket(newTicketId);
    setTrackedGrievance(newGrievance);
  };

  const statusSteps = [
    { key: 'Submitted', label: { hi: 'दर्ज की गई', en: 'Submitted' } },
    { key: 'Under Review', label: { hi: 'समीक्षाधीन', en: 'Under Review' } },
    { key: 'Officer Assigned', label: { hi: 'प्रभारी नियुक्त', en: 'Officer Assigned' } },
    { key: 'Action In Progress', label: { hi: 'कार्रवाई जारी', en: 'In Progress' } },
    { key: 'Resolved', label: { hi: 'निस्तारित', en: 'Resolved' } }
  ];

  const getStepIndex = (status) => {
    const idx = statusSteps.findIndex(s => s.key === status);
    return idx >= 0 ? idx : 0;
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0033A0] via-blue-900 to-[#FF671F] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-orange-300">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'जन समस्या निवारण केंद्र' : 'Public Grievance Redressal'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {t.grievanceTitle}
            </h1>
            <p className="text-sm sm:text-base text-blue-100">
              {t.grievanceSubtitle}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-gray-200 bg-white rounded-xl shadow-sm p-1.5 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('new')}
            className={`px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeTab === 'new' 
                ? 'bg-[#0033A0] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>{t.grievanceFormTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('track')}
            className={`px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeTab === 'track' 
                ? 'bg-[#FF671F] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>{t.grievanceTrackTab}</span>
          </button>
        </div>

        {/* TAB 1: Submit New Grievance Form */}
        {activeTab === 'new' && (
          <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6 animate-fadeIn">
            {submittedTicket ? (
              <div className="p-8 text-center space-y-4 max-w-xl mx-auto">
                <div className="w-16 h-16 rounded-full bg-green-100 text-[#046A38] mx-auto flex items-center justify-center">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 font-devanagari">
                  {lang === 'hi' ? 'आपकी शिकायत सफलतापूर्वक दर्ज कर ली गई है!' : 'Your Grievance Has Been Registered!'}
                </h3>
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                  <span className="text-xs text-gray-500 uppercase font-bold block">आपकी ट्रैकिंग टिकट संख्या (Ticket ID):</span>
                  <span className="text-2xl font-black font-mono text-[#0033A0] mt-1 block tracking-wider">
                    {submittedTicket}
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  {lang === 'hi' 
                    ? 'संबंधित विधानसभा समन्वयक को सूचना भेज दी गई है। आप अपनी टिकट आईडी से कभी भी स्थिति जांच सकते हैं।' 
                    : 'Your issue has been assigned to the regional coordinator. You can track status online anytime.'}
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => { setActiveTab('track'); setTicketInput(submittedTicket); }}
                    className="bg-[#0033A0] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow"
                  >
                    स्थिति ट्रैक करें ›
                  </button>
                  <button
                    onClick={() => { setSubmittedTicket(null); }}
                    className="bg-gray-100 text-gray-700 px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-200"
                  >
                    दूसरी समस्या दर्ज करें
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewGrievanceSubmit} className="space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <h3 className="font-bold text-gray-900 text-base font-devanagari">
                    {lang === 'hi' ? 'जन समस्या विवरण दर्ज करें' : 'Enter Civic Grievance Details'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Citizen Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">{t.fullName} *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="उदा. सतीश त्यागी"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">{t.mobileNumber} *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                      placeholder="98XXXXXXXX"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">{t.issueCategory} *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                    >
                      <option value="सड़क एवं जलभराव">सड़क एवं जलभराव (Roads & Drainage)</option>
                      <option value="पेयजल आपूर्ति">पेयजल आपूर्ति (Drinking Water)</option>
                      <option value="विद्युत आपूर्ति">बिजली व सोलर लाइट (Electricity)</option>
                      <option value="स्वास्थ्य सेवा व अस्पताल">स्वास्थ्य सेवा व अस्पताल (Health)</option>
                      <option value="किसान व गन्ना भुगतान">किसान व गन्ना भुगतान (Farmers & Sugarcane)</option>
                      <option value="सरकारी कार्यालय में भ्रष्टाचार">सरकारी कार्यालय में भ्रष्टाचार (Anti-Corruption)</option>
                      <option value="अन्य जनसमस्या">अन्य जनसमस्या (Other)</option>
                    </select>
                  </div>

                  {/* District */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">{t.selectDistrict} *</label>
                    <select
                      value={formData.district}
                      onChange={(e) => {
                        const newD = e.target.value;
                        const dObj = uttarakhandDistricts.find(d => d.id === newD);
                        setFormData({
                          ...formData,
                          district: newD,
                          constituency: dObj?.constituencies[0]?.id || ''
                        });
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                    >
                      {uttarakhandDistricts.map(d => (
                        <option key={d.id} value={d.id}>{d.name[lang]}</option>
                      ))}
                    </select>
                  </div>

                  {/* Constituency */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">{t.selectConstituency} *</label>
                    <select
                      value={formData.constituency}
                      onChange={(e) => setFormData({ ...formData, constituency: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                    >
                      {selectedDistObj.constituencies.map(c => (
                        <option key={c.id} value={c.id}>{c.name[lang]}</option>
                      ))}
                    </select>
                  </div>

                  {/* Attachment */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700">{t.attachEvidence}</label>
                    <input
                      type="file"
                      onChange={(e) => setFormData({ ...formData, fileName: e.target.files[0]?.name || '' })}
                      className="w-full text-xs text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:bg-gray-100 hover:file:bg-gray-200"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">समस्या का मुख्य विषय (Subject) *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="उदा. मुख्य बाजार की सड़क पर नाला ओवरफ्लो व गहरे गड्ढे"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.issueDescription}</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="समस्या का पूरा विवरण लिखें, संबंधित स्थान का नाम व कब से समस्या है..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#0033A0] hover:bg-blue-800 text-white py-3 px-8 rounded-xl font-bold text-xs shadow-md transition flex items-center space-x-2"
                >
                  <Send className="w-4 h-4 text-orange-300" />
                  <span>{t.submitGrievance}</span>
                </button>
              </form>
            )}
          </div>
        )}

        {/* TAB 2: Track Status */}
        {activeTab === 'track' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Search Input Bar */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  required
                  value={ticketInput}
                  onChange={(e) => setTicketInput(e.target.value)}
                  placeholder={t.trackingTicketPlaceholder}
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-xs font-mono uppercase tracking-wider focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow transition flex items-center justify-center space-x-2 shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>{t.trackStatusBtn}</span>
                </button>
              </form>

              {notFound && (
                <div className="mt-3 p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200">
                  यह टिकट नंबर नहीं मिला। कृपया नमूना टिकट दर्ज करें: <strong>JNP-GRV-84920</strong> या <strong>JNP-GRV-84918</strong>
                </div>
              )}
            </div>

            {/* Tracked Ticket Result View */}
            {trackedGrievance && (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
                
                {/* Header details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div>
                    <span className="text-xs text-gray-400 font-bold uppercase">शिकायत ट्रैकिंग विवरण</span>
                    <h3 className="text-xl font-black text-[#0033A0] font-devanagari mt-0.5">
                      {trackedGrievance.subject}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-1">
                      <span>टिकट: <strong className="text-orange-600 font-mono">{trackedGrievance.ticketId}</strong></span>
                      <span>•</span>
                      <span>स्थान: <strong>{trackedGrievance.constituency}, {trackedGrievance.district}</strong></span>
                      <span>•</span>
                      <span>श्रेणी: {trackedGrievance.category}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[11px] text-gray-400 block">दर्ज दिनांक: {trackedGrievance.date}</span>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-1 ${
                      trackedGrievance.status === 'Resolved' 
                        ? 'bg-green-100 text-[#046A38]' 
                        : 'bg-orange-100 text-[#FF671F]'
                    }`}>
                      {trackedGrievance.status}
                    </span>
                  </div>
                </div>

                {/* 5-Step Visual Progress Stepper */}
                <div className="py-6 px-2">
                  <div className="relative flex justify-between items-center">
                    {/* Connecting Bar */}
                    <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-gray-200 z-0"></div>
                    <div 
                      className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-[#046A38] z-0 transition-all duration-500"
                      style={{ width: `${(getStepIndex(trackedGrievance.status) / (statusSteps.length - 1)) * 100}%` }}
                    ></div>

                    {statusSteps.map((step, idx) => {
                      const currentIdx = getStepIndex(trackedGrievance.status);
                      const isCompleted = idx <= currentIdx;
                      return (
                        <div key={step.key} className="relative z-10 flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow transition-all ${
                            isCompleted ? 'bg-[#046A38] text-white' : 'bg-gray-200 text-gray-500'
                          }`}>
                            {isCompleted ? '✓' : idx + 1}
                          </div>
                          <span className={`text-[11px] mt-2 font-bold whitespace-nowrap ${
                            isCompleted ? 'text-[#046A38]' : 'text-gray-400'
                          }`}>
                            {step.label[lang]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Officer & Action Remarks Box */}
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-2">
                  <div className="flex items-center space-x-2 text-xs text-[#0033A0] font-bold">
                    <UserCheck className="w-4 h-4" />
                    <span>जिम्मेदार प्रभारी: {trackedGrievance.officer}</span>
                  </div>
                  <div className="text-xs text-gray-700 leading-relaxed">
                    <strong className="block text-gray-900 font-semibold mb-0.5">अद्यतन कार्रवाई रिपोर्ट:</strong>
                    <span>{trackedGrievance.notes}</span>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
