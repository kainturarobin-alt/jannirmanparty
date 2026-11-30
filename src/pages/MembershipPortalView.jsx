import React, { useState, useRef } from 'react';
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
  CreditCard
} from 'lucide-react';
import { uttarakhandDistricts, partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

export default function MembershipPortalView({ lang, prefillData }) {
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
    photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300'
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedCard, setGeneratedCard] = useState(null);
  const cardRef = useRef(null);
  const t = translations[lang];

  const selectedDistObj = uttarakhandDistricts.find(d => d.id === formData.district || d.name.en.toLowerCase() === formData.district.toLowerCase()) || uttarakhandDistricts[0];

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, photoUrl: url }));
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!formData.name || formData.mobile.length < 10) {
      alert(lang === 'hi' ? 'कृपया अपना सही नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।' : 'Please enter valid name and mobile number.');
      return;
    }
    setOtpSent(true);
    setOtp('1234');
  };

  const handleGenerateCard = (e) => {
    e.preventDefault();
    if (otp !== '1234' && otp.length < 4) {
      alert(lang === 'hi' ? 'कृपया सही OTP दर्ज करें (टेस्ट कोड: 1234)।' : 'Please enter correct OTP (Demo: 1234).');
      return;
    }

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {}

    const constObj = selectedDistObj.constituencies.find(c => c.id === formData.constituency) || selectedDistObj.constituencies[0];

    const card = {
      ...formData,
      districtName: selectedDistObj.name[lang],
      constituencyName: constObj ? constObj.name[lang] : formData.constituency,
      memberId: `JNP-UK-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      issueDate: new Date().toLocaleDateString('en-GB')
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
    const text = encodeURIComponent(
      `मैंने जन निर्माण पार्टी (JNP) उत्तराखंड की डिजिटल सदस्यता ग्रहण कर ली है! मेरा सदस्य ID: ${generatedCard?.memberId} है। आप भी जुड़ें: https://jannirmanparty.org`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0033A0] via-blue-900 to-[#046A38] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-orange-500/20 px-3 py-1 rounded-full text-xs font-bold text-orange-300 border border-orange-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'आधिकारिक डिजिटल सदस्यता' : 'Official Digital Membership'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {t.membershipCardGenTitle}
            </h1>
            <p className="text-sm sm:text-base text-blue-100">
              {t.membershipCardGenSubtitle}
            </p>
          </div>
        </div>

        {/* Form and Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form: 7 cols */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                {lang === 'hi' ? 'सदस्यता पंजीकरण फॉर्म' : 'Membership Registration Form'}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {lang === 'hi' ? 'समस्त जानकारी आधिकारिक रिकॉर्ड एवं डिजिटल कार्ड में अंकित होगी।' : 'All information will be recorded on your official card.'}
              </p>
            </div>

            <form onSubmit={otpSent ? handleGenerateCard : handleSendOtp} className="space-y-4">
              
              {/* Photo Upload and Preview */}
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200 shrink-0 border-2 border-[#FF671F]">
                  <img src={formData.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1">
                    {t.photoUpload}
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="text-xs text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#0033A0] file:text-white hover:file:bg-blue-800 cursor-pointer"
                  />
                  <span className="text-[10px] text-gray-400 block mt-1">PNG, JPG (Max 5MB)</span>
                </div>
              </div>

              {/* 2-col inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.fullName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="उदा. कुलदीप कुमार"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                {/* Father/Spouse Name */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.fatherSpouseName} *</label>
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
                  <label className="text-xs font-bold text-gray-700">{t.mobileNumber} *</label>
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
                    <label className="text-xs font-bold text-gray-700">{t.age}</label>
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
                    <label className="text-xs font-bold text-gray-700">{t.gender}</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                    >
                      <option value="Male">{t.genderMale}</option>
                      <option value="Female">{t.genderFemale}</option>
                      <option value="Other">{t.genderOther}</option>
                    </select>
                  </div>
                </div>

                {/* District */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.selectDistrict} *</label>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  >
                    {selectedDistObj.constituencies.map(c => (
                      <option key={c.id} value={c.id}>{c.name[lang]}</option>
                    ))}
                  </select>
                </div>

                {/* Voter ID (Optional) */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.voterId}</label>
                  <input
                    type="text"
                    value={formData.voterId}
                    onChange={(e) => setFormData({ ...formData, voterId: e.target.value.toUpperCase() })}
                    placeholder="UKD1234567"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                {/* Address / Block / Ward */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.addressBlock} *</label>
                  <input
                    type="text"
                    value={formData.blockWard}
                    onChange={(e) => setFormData({ ...formData, blockWard: e.target.value })}
                    placeholder="ग्राम / वार्ड / ब्लॉक"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>
              </div>

              {/* OTP Block if triggered */}
              {otpSent && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-xs text-orange-900">
                    <span className="font-semibold">{formData.mobile} पर OTP भेजा गया</span>
                    <span className="text-xs font-bold text-[#FF671F]">(टेस्ट कोड: 1234)</span>
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="1234"
                    className="w-full text-center tracking-widest text-lg font-bold py-2 border border-orange-300 rounded-lg focus:outline-none"
                  />
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#FF671F] hover:bg-[#e0530a] text-white py-3 px-6 rounded-xl font-bold text-sm shadow-lg hover:shadow-orange-500/30 transition flex items-center justify-center space-x-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{otpSent ? t.generateCardBtn : t.sendOTP}</span>
                </button>
              </div>

            </form>
          </div>

          {/* Right: Live Digital Membership Card Preview: 5 cols */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-200 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">
                {lang === 'hi' ? 'डिजिटल सदस्यता पहचान पत्र (लाइव प्रीव्यू)' : 'Digital Membership Card (Live Preview)'}
              </span>

              {/* Printable Official Digital ID Card */}
              <div 
                id="printable-card"
                ref={cardRef} 
                className="w-full max-w-sm mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-300 relative text-left"
              >
                {/* Top Tricolor Header */}
                <div className="bg-[#0033A0] text-white p-3 flex items-center justify-between border-b border-blue-900">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded overflow-hidden flex flex-col border border-white">
                      <div className="h-1/3 bg-[#0033A0]"></div>
                      <div className="h-1/3 bg-[#FF671F]"></div>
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
                  <span className="text-[9px] bg-[#FF671F] text-white px-1.5 py-0.5 rounded font-black">
                    MEMBER ID
                  </span>
                </div>

                {/* Saffron and Green accent ribbon */}
                <div className="h-1 bg-gradient-to-r from-[#0033A0] via-[#FF671F] to-[#046A38]"></div>

                {/* Card Body */}
                <div className="p-4 space-y-3 bg-gradient-to-b from-white to-gray-50">
                  <div className="flex items-start space-x-3">
                    {/* Photo */}
                    <div className="w-20 h-24 rounded-lg overflow-hidden border-2 border-[#0033A0] shadow shrink-0 bg-gray-100">
                      <img 
                        src={formData.photoUrl} 
                        alt="Member" 
                        className="w-full h-full object-cover" 
                      />
                    </div>

                    {/* Member Details */}
                    <div className="space-y-1 text-xs">
                      <div className="font-black text-sm text-[#0033A0] font-devanagari">
                        {formData.name || 'राहुल सिंह'}
                      </div>
                      <div className="text-[11px] text-gray-600">
                        <span className="font-semibold text-gray-500">पिता/पति: </span>
                        <span>{formData.fatherSpouse || 'श्री धर्मपाल सिंह'}</span>
                      </div>
                      <div className="text-[11px] text-gray-600">
                        <span className="font-semibold text-gray-500">विधानसभा: </span>
                        <strong className="text-gray-900">{selectedDistObj.constituencies.find(c => c.id === formData.constituency)?.name[lang] || 'खानपुर'}</strong>
                      </div>
                      <div className="text-[11px] text-gray-600">
                        <span className="font-semibold text-gray-500">जनपद: </span>
                        <span>{selectedDistObj.name[lang]}</span>
                      </div>
                      <div className="text-[10px] text-gray-500">
                        <span>मो.: </span>
                        <strong>+91 {formData.mobile ? formData.mobile.slice(0, 5) + '*****' : '98971*****'}</strong>
                      </div>
                    </div>
                  </div>

                  {/* ID & QR Code Strip */}
                  <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">सदस्यता संख्या / ID</div>
                      <div className="font-mono font-black text-[#FF671F] text-xs">
                        {generatedCard ? generatedCard.memberId : 'JNP-UK-2026-849120'}
                      </div>
                    </div>

                    {/* Simulated QR Code */}
                    <div className="w-10 h-10 border border-gray-300 rounded p-0.5 bg-white flex items-center justify-center">
                      <QrCode className="w-8 h-8 text-gray-800" />
                    </div>
                  </div>

                  {/* Bottom Verification Seal & Footer */}
                  <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-[9px] text-gray-500">
                    <span className="flex items-center gap-1 text-green-700 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      सत्यापित सदस्य
                    </span>
                    <span className="italic">सोनिया शर्मा (राष्ट्रीय अध्यक्ष)</span>
                  </div>
                </div>

                {/* Bottom Emerald Green Stripe */}
                <div className="h-1.5 bg-[#046A38]"></div>
              </div>

              {/* Card Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  onClick={handlePrint}
                  className="flex-1 bg-[#0033A0] hover:bg-blue-800 text-white py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <Printer className="w-4 h-4 text-orange-300" />
                  <span>{t.downloadCard}</span>
                </button>

                <button
                  onClick={handleWhatsAppShare}
                  className="flex-1 bg-[#046A38] hover:bg-[#03522b] text-white py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <Share2 className="w-4 h-4 text-green-300" />
                  <span>{t.shareWhatsApp}</span>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
