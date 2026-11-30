import React, { useState } from 'react';
import { UserCheck, Shield, Lock, Phone, X, CheckCircle2, Sparkles } from 'lucide-react';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';
import { checkRateLimit, resetRateLimit, sanitizeInput } from '../utils/security';

export default function LoginModal({ isOpen, onClose, role = 'karyakarta', lang, onLoginSuccess }) {
  const [selectedRole, setSelectedRole] = useState(role);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const t = translations[lang];

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (mobile.length >= 10) {
      setOtpSent(true);
      setOtp('1234');
    } else {
      alert('कृपया 10-अंकीय मोबाइल नंबर दर्ज करें।');
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    if (otp === '1234') {
      try {
        confetti({ particleCount: 80, spread: 60 });
      } catch (err) {}

      const user = {
        name: selectedRole === 'admin' ? 'अमित सकलानी (IT Head)' : 'चौधरी कुलदीप सिंह',
        role: selectedRole === 'admin' ? 'आईटी सेल एडमिन' : 'खानपुर विधानसभा प्रभारी',
        mobile: mobile || '9897112345',
        type: selectedRole
      };

      onLoginSuccess(user);
      onClose();
    } else {
      alert('अमान्य OTP! कृपया टेस्ट कोड 1234 दर्ज करें।');
    }
  };

  const handleInstantDemoLogin = (roleType) => {
    try {
      confetti({ particleCount: 80, spread: 60 });
    } catch (err) {}

    const user = {
      name: roleType === 'admin' ? 'अमित सकलानी' : 'चौधरी कुलदीप सिंह',
      role: roleType === 'admin' ? 'IT Cell Head' : 'खानपुर प्रभारी',
      mobile: roleType === 'admin' ? '9897200001' : '9897112345',
      type: roleType
    };

    onLoginSuccess(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-sm w-full rounded-2xl p-6 shadow-2xl space-y-4 border-2 border-blue-200 animate-fadeIn">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-100 pb-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#0033A0] flex items-center justify-center font-bold">
              {selectedRole === 'admin' ? <Shield className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm font-devanagari">
                {selectedRole === 'admin' ? 'आईटी सेल एडमिन लॉगिन' : 'कार्यकर्ता सेवा लॉगिन'}
              </h3>
              <span className="text-[10px] text-gray-500">जन निर्माण पार्टी आधिकारिक पोर्टल</span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-lg text-xs font-bold text-center">
          <button
            type="button"
            onClick={() => setSelectedRole('karyakarta')}
            className={`py-1.5 rounded-md transition ${selectedRole === 'karyakarta' ? 'bg-[#0033A0] text-white shadow' : 'text-gray-600'}`}
          >
            कार्यकर्ता
          </button>
          <button
            type="button"
            onClick={() => setSelectedRole('admin')}
            className={`py-1.5 rounded-md transition ${selectedRole === 'admin' ? 'bg-[#046A38] text-white shadow' : 'text-gray-600'}`}
          >
            आईटी सेल
          </button>
        </div>

        {/* Content */}
        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
            <p className="text-gray-600">
              {selectedRole === 'admin' 
                ? 'अधिकृत आईटी सेल व्यवस्थापक मोबाइल नंबर दर्ज करें:' 
                : 'पंजीकृत बूथ/मंडल कार्यकर्ता मोबाइल नंबर दर्ज करें:'}
            </p>
            <div className="space-y-1">
              <label className="font-bold text-gray-700">मोबाइल नंबर</label>
              <input
                type="tel"
                required
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                placeholder="उदा. 9897112345"
                className="w-full p-2.5 border border-gray-300 rounded-lg font-bold focus:ring-2 focus:ring-[#0033A0] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#0033A0] hover:bg-blue-800 text-white py-2.5 rounded-xl font-bold transition shadow"
            >
              लॉगिन OTP भेजें
            </button>

            {/* Instant Demo Button */}
            <div className="pt-1 border-t border-gray-100">
              <button
                type="button"
                onClick={() => handleInstantDemoLogin(selectedRole)}
                className="w-full bg-orange-50 hover:bg-orange-100 text-[#FF671F] border border-orange-200 py-2 rounded-xl font-bold transition flex items-center justify-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-Click त्वरित डेमो लॉगिन (Instant Access)</span>
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4 text-xs">
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-xl space-y-1 text-center">
              <span className="text-orange-950 block">OTP भेजा गया: <strong>+91 {mobile}</strong></span>
              <span className="text-[#FF671F] font-bold block">(परीक्षण कोड: 1234)</span>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-gray-700">4-अंकीय OTP</label>
              <input
                type="text"
                required
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full p-2.5 text-center tracking-widest text-lg font-bold border border-gray-300 rounded-lg focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#046A38] hover:bg-[#03522b] text-white py-2.5 rounded-xl font-bold transition shadow flex items-center justify-center space-x-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-yellow-300" />
              <span>सत्यापित करें और डैशबोर्ड खोलें</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
