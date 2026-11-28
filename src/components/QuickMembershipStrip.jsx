import React, { useState } from 'react';
import { 
  UserPlus, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  Phone,
  User,
  MapPin
} from 'lucide-react';
import { uttarakhandDistricts } from '../data/partyData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

export default function QuickMembershipStrip({ lang, onCompleteQuickJoin }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('haridwar');
  const [constituency, setConstituency] = useState('khanpur');
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const t = translations[lang];

  // Get constituencies for the selected district
  const selectedDistrictData = uttarakhandDistricts.find(d => d.id === district) || uttarakhandDistricts[0];

  const handleDistrictChange = (e) => {
    const newDist = e.target.value;
    setDistrict(newDist);
    const distData = uttarakhandDistricts.find(d => d.id === newDist);
    if (distData && distData.constituencies.length > 0) {
      setConstituency(distData.constituencies[0].id);
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!name.trim() || mobile.length < 10) {
      alert(lang === 'hi' ? 'कृपया अपना सही नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।' : 'Please enter valid name and 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpStep(true);
      setOtp('1234'); // Auto-fill demo OTP
    }, 700);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp !== '1234' && otp.length < 4) {
      alert(lang === 'hi' ? 'कृपया सही OTP दर्ज करें (टेस्ट कोड: 1234)।' : 'Please enter correct OTP (Demo: 1234).');
      return;
    }

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (err) {}

    const constituencyObj = selectedDistrictData.constituencies.find(c => c.id === constituency);
    const memberData = {
      name,
      mobile,
      district: selectedDistrictData.name[lang],
      constituency: constituencyObj ? constituencyObj.name[lang] : constituency,
      memberId: `JNP-UK-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-GB')
    };

    try {
      const existing = JSON.parse(localStorage.getItem('jnp_members_db') || '[]');
      existing.unshift(memberData);
      localStorage.setItem('jnp_members_db', JSON.stringify(existing));
    } catch (e) {}

    onCompleteQuickJoin(memberData);
  };

  return (
    <div className="bg-gradient-to-r from-blue-900 via-[#0033A0] to-blue-900 text-white py-6 px-4 sm:px-8 border-b-4 border-[#FF671F] shadow-lg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Left Title & Badge */}
          <div className="text-center lg:text-left space-y-1 max-w-md shrink-0">
            <div className="inline-flex items-center space-x-1.5 bg-orange-500/20 text-orange-300 text-xs px-2.5 py-0.5 rounded-full border border-orange-400/30 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'त्वरित डिजिटल सदस्यता' : 'Instant Digital Membership'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-devanagari tracking-tight text-white">
              {t.quickJoinTitle}
            </h3>
            <p className="text-xs text-blue-200">
              {t.quickJoinSubtitle}
            </p>
          </div>

          {/* Right: Inline Form */}
          <div className="w-full lg:max-w-3xl bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-inner">
            {!otpStep ? (
              <form onSubmit={handleSendOtp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-blue-100 flex items-center gap-1">
                    <User className="w-3 h-3 text-orange-300" />
                    <span>{t.fullName}</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'hi' ? 'उदा. राहुल सिंह' : 'e.g. Rahul Singh'}
                    className="w-full bg-white text-gray-900 text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF671F] font-medium"
                  />
                </div>

                {/* Mobile Number */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-blue-100 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-orange-300" />
                    <span>{t.mobileNumber}</span>
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="98XXXXXXXX"
                    className="w-full bg-white text-gray-900 text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF671F] font-medium"
                  />
                </div>

                {/* District Dropdown */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-blue-100 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-300" />
                    <span>{t.selectDistrict}</span>
                  </label>
                  <select
                    value={district}
                    onChange={handleDistrictChange}
                    className="w-full bg-white text-gray-900 text-xs px-2.5 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF671F] font-medium"
                  >
                    {uttarakhandDistricts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Constituency Dropdown */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-blue-100">
                    <span>{t.selectConstituency}</span>
                  </label>
                  <select
                    value={constituency}
                    onChange={(e) => setConstituency(e.target.value)}
                    className="w-full bg-white text-gray-900 text-xs px-2.5 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF671F] font-medium"
                  >
                    {selectedDistrictData.constituencies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit Button */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#FF671F] hover:bg-[#e0530a] text-white py-2 px-3 rounded-lg text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-1"
                  >
                    {loading ? (
                      <span className="inline-block animate-spin mr-1">↻</span>
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>{t.sendOTP}</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="flex flex-col sm:flex-row items-center gap-3">
                <div className="flex-1 text-xs text-blue-100">
                  <span className="font-semibold text-white">{name} ({mobile})</span> - {t.otpSentAlert}
                </div>
                <div className="w-full sm:w-44">
                  <input
                    type="text"
                    maxLength={4}
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="1234"
                    className="w-full text-center tracking-widest text-base font-bold bg-white text-gray-900 py-1.5 px-3 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#046A38] hover:bg-[#03522b] text-white py-2 px-6 rounded-lg text-xs font-bold shadow-md transition flex items-center justify-center space-x-1.5 shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4 text-yellow-300" />
                  <span>{t.verifyAndJoin}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOtpStep(false)}
                  className="text-xs text-blue-200 underline hover:text-white shrink-0"
                >
                  {lang === 'hi' ? 'बदलें' : 'Edit'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
