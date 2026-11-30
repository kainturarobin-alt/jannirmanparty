import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Lock, 
  KeyRound, 
  CheckCircle2, 
  Clock, 
  Flag, 
  Phone, 
  Share2, 
  Play, 
  Volume2, 
  ChevronRight,
  ShieldCheck,
  Award,
  Mail,
  MailOpen,
  Printer,
  MessageCircle,
  Code,
  UserCheck
} from 'lucide-react';
import { partyInfo, leadership } from '../data/partyData';
import TricolorStripe from './TricolorStripe';
import LeaderAvatar from './LeaderAvatar';
import confetti from 'canvas-confetti';
import { checkRateLimit, resetRateLimit } from '../utils/security';

export default function InaugurationScreen({ onUnlockVIP, onPermanentInaugurate }) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [pinLockoutMsg, setPinLockoutMsg] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  
  // Envelope Password & Letter States
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [showEnvelopePassModal, setShowEnvelopePassModal] = useState(false);
  const [envelopePassword, setEnvelopePassword] = useState('');
  const [envelopePassError, setEnvelopePassError] = useState(false);
  const [envelopeLockoutMsg, setEnvelopeLockoutMsg] = useState('');
  
  // Countdown timer to Dec 15, 2026
  const [timeLeft, setTimeLeft] = useState({
    days: 16,
    hours: 8,
    minutes: 42,
    seconds: 15
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVerifyPin = (e) => {
    e.preventDefault();
    const rateCheck = checkRateLimit('vip_passcode', 5, 60000);
    if (!rateCheck.allowed) {
      setPinLockoutMsg(`सुरक्षा लॉक: अत्यधिक गलत प्रयास! कृपया ${rateCheck.retryAfterSec} सेकंड प्रतीक्षा करें।`);
      return;
    }
    setPinLockoutMsg('');
    const cleanPin = pinInput.trim().toUpperCase();
    // Secure VIP Passcodes known only to Robin and authorized leadership
    if (cleanPin === 'UMESH2026' || cleanPin === 'ROBIN9997' || cleanPin === 'JNP@UK2026' || cleanPin === '9997094002') {
      try {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      } catch (err) {}
      resetRateLimit('vip_passcode');
      onUnlockVIP();
    } else {
      setPinError(true);
    }
  };

  const handleVerifyEnvelopePassword = (e) => {
    e.preventDefault();
    const rateCheck = checkRateLimit('envelope_passcode', 5, 60000);
    if (!rateCheck.allowed) {
      setEnvelopeLockoutMsg(`सुरक्षा लॉक: अत्यधिक गलत प्रयास! कृपया ${rateCheck.retryAfterSec} सेकंड प्रतीक्षा करें।`);
      return;
    }
    setEnvelopeLockoutMsg('');
    if (envelopePassword.trim() === 'ChiefMinister@2032') {
      try {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.5 } });
      } catch (err) {}
      resetRateLimit('envelope_passcode');
      setShowEnvelopePassModal(false);
      setEnvelopePassError(false);
      setEnvelopePassword('');
      setIsLetterOpen(true);
    } else {
      setEnvelopePassError(true);
    }
  };

  const handlePrintLetter = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001848] via-[#002270] to-[#01331B] text-white flex flex-col justify-between relative overflow-hidden select-none print:overflow-visible print:min-h-0 print:h-auto print:bg-white print:select-text print:block print:p-0 print:m-0">
      
      {/* Background Glows and Tricolor Accents */}
      <div className="absolute top-0 inset-x-0 print:hidden">
        <TricolorStripe className="h-2" />
      </div>

      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#FF671F]/15 blur-3xl pointer-events-none print:hidden"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#046A38]/20 blur-3xl pointer-events-none print:hidden"></div>

      {/* Top Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between print:hidden">
        <div className="flex items-center space-x-3.5">
          {/* Party Flag Badge / Logo */}
          <div className="w-11 h-11 rounded-xl overflow-hidden shadow-xl border-2 border-white/80 flex flex-col blur-[6px] select-none">
            <div className="h-1/3 bg-[#0033A0]"></div>
            <div className="h-1/3 bg-[#FF671F] flex items-center justify-center">
              <span className="text-[9px] font-black text-white">JNP</span>
            </div>
            <div className="h-1/3 bg-[#046A38]"></div>
          </div>
          <div className="blur-[6px] select-none">
            <h2 className="text-xl sm:text-2xl font-black font-devanagari tracking-tight text-white">
              {partyInfo.name.hi}
            </h2>
            <span className="text-[10px] text-orange-300 font-semibold uppercase tracking-wider block">
              {partyInfo.name.en} • देवभूमि उत्तराखंड
            </span>
          </div>
        </div>

        {/* VIP Preview / Trial Passcode Button */}
        <button
          onClick={() => setShowPinModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 px-4 py-2 rounded-full font-bold text-xs shadow-xl transition-all transform hover:scale-105"
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>विधायक जी / VIP ट्रायल प्रवेश</span>
        </button>
      </header>

      {/* Main Content Showcase */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-10 text-center space-y-8 flex-1 flex flex-col justify-center items-center print:hidden">
        
        {/* Official Inauguration Announcement Pill */}
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs font-bold text-orange-300 shadow-inner">
          <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" />
          <span>आधिकारिक डिजिटल लोकार्पण शीघ्र (Official Inauguration Ceremony)</span>
        </div>

        {/* Slogan */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-black font-devanagari tracking-tight leading-tight">
            <span>जन परिवर्तन से </span>
            <span className="text-[#FF671F] block sm:inline blur-[6px] select-none">जन निर्माण</span>
          </h1>
          <p className="text-base sm:text-xl text-blue-100 font-medium leading-relaxed font-devanagari">
            देवभूमि उत्तराखंड के स्वाभिमान, सामाजिक न्याय, किसान समृद्धि और रिवर्स माइग्रेशन के नए युग का डिजिटल सूत्रपात।
          </p>
        </div>

        {/* Live Countdown Display */}
        <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg w-full">
          {[
            { label: 'दिन (Days)', val: timeLeft.days },
            { label: 'घंटे (Hours)', val: timeLeft.hours },
            { label: 'मिनट (Mins)', val: timeLeft.minutes },
            { label: 'सेकंड (Secs)', val: timeLeft.seconds }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 sm:p-4 text-center shadow-lg">
              <span className="text-2xl sm:text-4xl font-black font-mono text-white block">
                {String(item.val).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs text-orange-300 font-semibold block mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Leadership Presentation Card */}
        <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 max-w-xl w-full text-left space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold text-orange-300 uppercase tracking-wider">
              मार्गदर्शक एवं नेतृत्व
            </span>
            <span className="text-[10px] bg-green-500/20 text-green-300 px-2 py-0.5 rounded font-bold border border-green-400/30">
              ECI Registered Party
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-400 shrink-0 blur-[6px] select-none">
                <LeaderAvatar 
                  src={leadership[0].image} 
                  name={leadership[0].name.hi} 
                  role={leadership[0].role.hi} 
                  gender="female"
                  className="w-full h-full" 
                />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm font-devanagari blur-[6px] select-none inline-block">श्रीमती सोनिया शर्मा</h4>
                <p className="text-[11px] text-orange-200">राष्ट्रीय अध्यक्ष एवं संस्थापिका</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-400 shrink-0 blur-[6px] select-none">
                <LeaderAvatar 
                  src={leadership[1].image} 
                  name={leadership[1].name.hi} 
                  role={leadership[1].role.hi} 
                  gender="male"
                  className="w-full h-full" 
                />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm font-devanagari blur-[6px] select-none inline-block">श्री उमेश कुमार शर्मा</h4>
                <p className="text-[11px] text-orange-200">मुख्य संरक्षक (पूर्व विधायक, खानपुर)</p>
              </div>
            </div>
          </div>

          <div className="pt-2 text-xs text-blue-200 border-t border-white/10 text-center font-medium">
            "माननीय संरक्षक <span className="blur-[6px] select-none inline-block">श्री उमेश कुमार जी</span> द्वारा आधिकारिक लोकार्पण के उपरांत यह पोर्टल समस्त जनता के लिए पूर्णतः लाइव होगा।"
          </div>
        </div>

        {/* Special Sealed Envelope to Leadership */}
        <div className="max-w-xl w-full">
          <div 
            onClick={() => setShowEnvelopePassModal(true)}
            className="group relative cursor-pointer bg-gradient-to-br from-[#1a1429] via-[#0d1527] to-[#1e172e] hover:from-[#261b3d] hover:to-[#281e3e] border-2 border-amber-400/80 hover:border-amber-300 rounded-2xl p-5 sm:p-6 shadow-[0_10px_35px_rgba(245,158,11,0.18)] transition-all duration-300 transform hover:-translate-y-1 overflow-hidden text-left"
          >
            {/* Top Envelope Flap Stripe */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-400 via-[#FF671F] to-amber-300"></div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              {/* Wax Seal Emblem with Lock */}
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-800 via-red-950 to-amber-950 border-2 border-amber-400/90 shadow-xl flex flex-col items-center justify-center text-center p-1 group-hover:scale-105 transition-transform">
                  <Lock className="w-6 h-6 text-amber-300" />
                  <span className="text-[9px] font-black tracking-wider text-amber-200 uppercase mt-0.5">गोपनीय</span>
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-500"></span>
                </span>
              </div>

              {/* Envelope Letter Details */}
              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-400/40 uppercase tracking-wider flex items-center gap-1">
                    <Lock className="w-3 h-3 text-amber-300" />
                    <span>पासवर्ड सुरक्षित पत्र (Password Protected)</span>
                  </span>
                  <span className="text-[10px] text-blue-200">
                    टिहरी गढ़वाल, उत्तराखंड • 27.11.2026
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-black text-white font-devanagari group-hover:text-amber-200 transition">
                    सेवा में: माननीय राष्ट्रीय अध्यक्षा जी एवं मुख्य संरक्षक (विधायक जी)
                  </h3>
                  <p className="text-xs text-amber-300/90 font-medium">
                    विषय: पार्टी के मुख्य आधिकारिक डोमेन (.org एवं .in) तथा रणनीतिक सुरक्षा के संदर्भ में
                  </p>
                  <p className="text-[11px] text-blue-200/90">
                    प्रेषक: <strong>रोबिन सिंह कैन्तुरा</strong> (टिहरी गढ़वाल, उत्तराखंड)
                  </p>
                </div>
              </div>
            </div>

            {/* Click to open button bar */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-gray-300 hidden sm:inline">
                🔒 अधिकृत पासवर्ड दर्ज कर पत्र पढ़ने हेतु क्लिक करें
              </span>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setShowEnvelopePassModal(true); }}
                className="w-full sm:w-auto ml-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 px-5 py-2 rounded-xl font-bold text-xs shadow-lg flex items-center justify-center space-x-2 transition transform group-hover:scale-105"
              >
                <Lock className="w-4 h-4" />
                <span>पासवर्ड से पत्र खोलें (Unlock Letter)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Technical Support & Direct Contact for MLA Umesh Kumar & Team */}
        <div className="max-w-xl w-full bg-gradient-to-r from-blue-950/80 via-slate-900/90 to-blue-900/80 backdrop-blur-md rounded-2xl border-2 border-amber-400/60 p-4 sm:p-5 shadow-2xl text-left space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-xs font-black tracking-wide text-amber-300 uppercase">
                डायरेक्ट संपर्क (Direct Contact)
              </span>
            </div>
            <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded font-bold border border-amber-400/30">
              Direct Contact
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="space-y-1">
              <div className="text-sm font-bold text-white flex items-center gap-1.5">
                <Code className="w-4 h-4 text-amber-400 shrink-0" />
                <span><strong className="text-amber-300">रोबिन सिंह कैन्तुरा</strong> (टिहरी गढ़वाल, उत्तराखंड)</span>
              </div>
              <p className="text-[11px] text-blue-200">
                माननीय संरक्षक <span className="blur-[6px] select-none inline-block">श्री उमेश कुमार जी</span> एवं पार्टी टीम पोर्टल रिव्यू, डेमो एक्सेस व कस्टमाइजेशन हेतु सीधे संपर्क कर सकते हैं।
              </p>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap sm:flex-col gap-1.5 shrink-0">
              <a 
                href="tel:+919997094002"
                className="inline-flex items-center space-x-1.5 bg-[#FF671F] hover:bg-[#e0530a] text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 9997094002</span>
              </a>
              <a 
                href="https://wa.me/919997094002?text=नमस्ते%20रोबिन%20जी,%20जन%20निर्माण%20पार्टी%20पोर्टल%20के%20संदर्भ%20में"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 bg-[#046A38] hover:bg-[#03522b] text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp चैट</span>
              </a>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-gray-300 gap-2">
            <a 
              href="mailto:kainturarobin@gmail.com"
              className="flex items-center gap-1 hover:text-amber-300 transition"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>kainturarobin@gmail.com</span>
            </a>
            <span className="text-[10px] text-amber-300 font-medium">टिहरी गढ़वाल, उत्तराखंड</span>
          </div>
        </div>

        {/* Fast Action to Launch Preview */}
        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <button
            onClick={() => setShowPinModal(true)}
            className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-8 py-3.5 rounded-full font-bold text-sm shadow-2xl transition-all transform hover:scale-105 flex items-center space-x-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>वीआईपी ट्रायल कोड दर्ज करें (Unlock Preview)</span>
          </button>
        </div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto w-full px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-blue-200 gap-2 border-t border-white/10 print:hidden">
        <div>
          मुख्यालय: <span className="blur-[6px] select-none inline-block">{partyInfo.headquarters.registered.hi}</span>
        </div>
        <div className="text-center md:text-right text-xs">
          <span><strong className="text-white">रोबिन सिंह कैन्तुरा</strong>, टिहरी गढ़वाल, उत्तराखंड (<a href="tel:+919997094002" className="text-amber-300 hover:underline">+91 9997094002</a> | <a href="mailto:kainturarobin@gmail.com" className="text-amber-300 hover:underline">kainturarobin@gmail.com</a>)</span>
        </div>
      </footer>

      {/* Bottom Tricolor Accent */}
      <div className="relative z-10 w-full print:hidden">
        <TricolorStripe className="h-2" />
      </div>

      {/* Royal Sealed Letter Modal */}
      {isLetterOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn print:static print:p-0 print:bg-white print:overflow-visible print:block">
          <div 
            id="printable-letter"
            className="relative max-w-3xl w-full my-auto bg-[#faf7f0] text-slate-900 rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] border-4 border-amber-600/40 overflow-hidden text-left font-devanagari print:border-none print:shadow-none print:rounded-none print:max-w-none print:my-0 print:overflow-visible print:static print:bg-white"
          >
            
            {/* Top Tricolor Accent Stripe on Letterhead */}
            <div className="h-2 w-full bg-gradient-to-r from-[#0033A0] via-[#FF671F] to-[#046A38]"></div>

            {/* Top Toolbar / Close & Print */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-amber-800/15 bg-amber-50/70 no-print">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-amber-600"></span>
                <span className="text-xs font-bold text-amber-950 uppercase tracking-widest">
                  ॥ सादर समर्पित पत्र ॥
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handlePrintLetter}
                  className="bg-[#0033A0] hover:bg-blue-800 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
                  title="पत्र प्रिंट करें"
                >
                  <Printer className="w-3.5 h-3.5 text-amber-300" />
                  <span>प्रिंट / PDF</span>
                </button>
                <button 
                  onClick={() => setIsLetterOpen(false)}
                  className="w-8 h-8 rounded-full bg-amber-900/10 hover:bg-amber-900/20 text-amber-950 flex items-center justify-center transition font-bold text-base"
                  title="पत्र बंद करें"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Letter Body Content */}
            <div className="p-6 sm:p-10 space-y-6 max-h-[78vh] overflow-y-auto leading-relaxed text-sm sm:text-base text-slate-800 print:max-h-none print:h-auto print:overflow-visible print:p-0 print:space-y-2 print:text-[11px] print:leading-[1.4] text-slate-900">
              
              {/* Letterhead Header */}
              <div className="border-b-2 border-amber-800/20 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 text-xs text-amber-950/80 print:pb-1.5 print:mb-1">
                <div>
                  <p className="font-bold text-base text-amber-950 print:text-sm">रोबिन सिंह कैन्तुरा</p>
                  <p className="text-amber-900 font-semibold print:text-[11px]">टिहरी गढ़वाल, उत्तराखंड</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-semibold print:text-[11px]">दिनांक: 27.11.2026</p>
                  <p className="text-emerald-800 font-bold print:text-[11px]">आधिकारिक डोमेन सुरक्षा पहल</p>
                </div>
              </div>

              {/* Subject */}
              <div className="bg-amber-100/70 border-l-4 border-amber-600 p-3.5 rounded-r-xl text-xs sm:text-sm font-bold text-amber-950 print:p-2 print:text-[11px] print:my-1">
                विषय: माननीय राष्ट्रीय अध्यक्षा जी एवं माननीय मुख्य संरक्षक (विधायक जी) के सादर संज्ञानार्थ — पार्टी के आधिकारिक डिजिटल डोमेन (.org एवं .in) तथा रणनीतिक सुरक्षा के संदर्भ में
              </div>

              {/* Salutation */}
              <div className="space-y-1 print:space-y-0.5">
                <p className="font-bold text-base text-slate-900 print:text-xs">
                  आदरणीय राष्ट्रीय अध्यक्षा जी एवं माननीय विधायक जी,
                </p>
                <p className="text-slate-700 print:text-[11px]">सप्रेम नमस्कार।</p>
              </div>

              {/* Paras */}
              <p className="text-justify text-slate-800 leading-relaxed print:text-[11px] print:leading-[1.38]">
                एक तकनीकी विशेषज्ञ एवं देवभूमि के विकास के प्रति समर्पित शुभचिंतक होने के नाते, मैंने यह महसूस किया कि आज के डिजिटल युग में किसी भी राजनीतिक दल के लिए उसका आधिकारिक वेब डोमेन ही उसकी सबसे मजबूत पहचान, विश्वसनीयता और बौद्धिक पूंजी होता है।
              </p>

              <div className="bg-orange-50/80 border border-orange-200/80 p-4 rounded-2xl space-y-2 print:p-2 print:space-y-1 print:rounded-lg">
                <p className="font-bold text-orange-950 text-sm print:text-xs">
                  ⚠️ तकनीकी चूक एवं रणनीतिक विश्लेषण:
                </p>
                <p className="text-justify text-slate-800 leading-relaxed text-xs sm:text-sm print:text-[10.5px] print:leading-[1.38]">
                  पार्टी के डिजिटल गठन के दौरान मैंने एक गंभीर रणनीतिक व तकनीकी चूक पर ध्यान दिया—पार्टी की वर्तमान तकनीकी टीम ने केवल <strong>.com</strong> डोमेन लिया, जो कि मूलतः व्यापारिक व व्यावसायिक कंपनियों (Commercial Entities) के लिए होता है। जबकि किसी भी राजनीतिक दल, जन-आंदोलन और संवैधानिक संगठन के लिए वैश्विक व राष्ट्रीय स्तर पर <strong>.org (Organization)</strong> और <strong>.in (India)</strong> ही सर्वाधिक प्रतिष्ठित, प्रामाणिक और अनिवार्य मानक माने जाते हैं।
                </p>
              </div>

              <div className="space-y-2.5 print:space-y-1">
                <p className="font-bold text-slate-900 text-sm sm:text-base print:text-xs">
                  यदि समय रहते यह कदम न उठाया जाता, तो दल के समक्ष निम्नलिखित गंभीर खतरे थे:
                </p>
                <div className="space-y-2 text-xs sm:text-sm print:space-y-1 print:text-[10.5px]">
                  <div className="flex items-start gap-2.5 bg-white/70 p-3 rounded-xl border border-amber-900/10 print:p-1.5 print:rounded-md">
                    <span className="font-black text-amber-700 shrink-0">१.</span>
                    <p><strong>प्रतिद्वंद्वियों व साइबर दलालों का खतरा:</strong> पार्टी द्वारा .org व .in खुला छोड़ देने से विपक्षी दलों या साइबर-माफियाओं द्वारा इन मुख्य डोमेन को खरीदकर फर्जी समानांतर वेबसाइट चलाने, भ्रामक प्रचार करने या भविष्य में भारी राशि की सौदेबाजी करने का खुला अवसर था।</p>
                  </div>
                  <div className="flex items-start gap-2.5 bg-white/70 p-3 rounded-xl border border-amber-900/10 print:p-1.5 print:rounded-md">
                    <span className="font-black text-amber-700 shrink-0">२.</span>
                    <p><strong>पार्टी की साख व प्रमाणिकता:</strong> मतदाता, चुनाव आयोग एवं राष्ट्रीय मीडिया किसी भी राजनीतिक दल को .org व .in पर ही सर्वाधिक आधिकारिक और विश्वसनीय मानते हैं।</p>
                  </div>
                  <div className="flex items-start gap-2.5 bg-white/70 p-3 rounded-xl border border-amber-900/10 print:p-1.5 print:rounded-md">
                    <span className="font-black text-amber-700 shrink-0">३.</span>
                    <p><strong>लाखों की आर्थिक व कानूनी क्षति की बचत:</strong> यदि यह डोमेन साइबर दलालों के हाथ लग जाता, तो बाद में इसे हासिल करने हेतु अत्यधिक समय, कानूनी प्रक्रिया और बड़ा आर्थिक नुकसान झेलना पड़ता।</p>
                  </div>
                </div>
              </div>

              <p className="text-justify text-slate-800 leading-relaxed print:text-[11px] print:leading-[1.38]">
                इस तकनीकी जोखिम को भांपते हुए, मैंने त्वरित व्यक्तिगत पहल करके बिना किसी विलंब के पार्टी के दोनों मुख्य आधिकारिक डोमेन—वैश्विक स्तर पर <strong>jannirmanparty.org</strong> एवं राष्ट्रीय स्तर पर <strong>jannirmanparty.in</strong>—समय रहते सुरक्षित (Acquire) किए और इस पर विश्वस्तरीय, सुरक्षित एवं चुनाव-तैयार (Election-Ready) डिजिटल पोर्टल का निर्माण किया।
              </p>

              {/* Direct Benefits */}
              <div className="bg-emerald-50/90 border border-emerald-200 p-4 rounded-2xl space-y-2 print:p-2 print:space-y-1 print:rounded-lg">
                <p className="font-bold text-emerald-950 text-sm print:text-xs">
                  ✓ इस पहल से पार्टी एवं नेतृत्व को हुए प्रत्यक्ष लाभ:
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 list-disc list-inside print:space-y-0.5 print:text-[10.5px] print:leading-[1.35]">
                  <li><strong>डिजिटल संप्रभुता व ब्रांड सुरक्षा:</strong> पार्टी के दोनों प्रमुख डोमेन (.org एवं .in) सुरक्षित होने से मूल नाम किसी तीसरे पक्ष के हाथों जाने से बच गया और डिजिटल पहचान 100% सुरक्षित रही।</li>
                  <li><strong>फर्जीवाड़े पर पूर्ण विराम:</strong> किसी भी तीसरे पक्ष द्वारा पार्टी के नाम पर डिजिटल ठगी या समानांतर पोर्टल चलाने का रास्ता हमेशा के लिए बंद हो गया।</li>
                  <li><strong>लोकार्पण हेतु तैयार मंच:</strong> पार्टी को आधिकारिक लोकार्पण हेतु एक अत्याधुनिक, पारदर्शी और सशक्त डिजिटल इंफ्रास्ट्रक्चर प्राप्त हुआ।</li>
                </ul>
              </div>

              <p className="text-justify text-slate-800 leading-relaxed font-medium print:text-[11px] print:leading-[1.38]">
                यह संपूर्ण डिजिटल परिसंपत्ति और पोर्टल माननीय विधायक जी एवं पार्टी नेतृत्व के मार्गदर्शन में समर्पित करने हेतु पूर्णतः तैयार है।
              </p>

              {/* Sign-off */}
              <div className="pt-6 border-t border-amber-800/20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 print:pt-2 print:mt-1">
                <div>
                  <p className="text-xs text-slate-600 print:text-[10px]">सादर एवं विनीत,</p>
                  <p className="font-black text-lg text-slate-900 mt-1 print:text-sm print:mt-0">रोबिन सिंह कैन्तुरा</p>
                  <p className="text-xs text-slate-700 font-semibold print:text-[10px]">टिहरी गढ़वाल, उत्तराखंड</p>
                  <div className="text-xs text-slate-700 space-y-0.5 mt-1 print:text-[10px] print:mt-0.5 flex print:flex-row print:gap-4">
                    <p>📞 <a href="tel:+919997094002" className="text-orange-700 font-bold hover:underline">+91 9997094002</a></p>
                    <p>✉️ <a href="mailto:kainturarobin@gmail.com" className="text-blue-700 font-bold hover:underline">kainturarobin@gmail.com</a></p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 w-full sm:w-auto no-print">
                  <button
                    type="button"
                    onClick={handlePrintLetter}
                    className="bg-[#0033A0] hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5 flex-1 sm:flex-initial"
                  >
                    <Printer className="w-4 h-4 text-amber-300" />
                    <span>पत्र प्रिंट / PDF डाउनलोड करें</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLetterOpen(false)}
                    className="bg-amber-800 hover:bg-amber-900 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition flex-1 sm:flex-initial"
                  >
                    पत्र मोड़ें / बंद करें
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Envelope Password Modal */}
      {showEnvelopePassModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 print:hidden">
          <div className="bg-slate-900 border-2 border-amber-400/70 max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 text-white animate-fadeIn text-left">
            
            <div className="flex justify-between items-start border-b border-gray-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg font-devanagari text-white">
                    गोपनीय पत्र सुरक्षा पासवर्ड
                  </h3>
                  <p className="text-[11px] text-amber-300">
                    माननीय राष्ट्रीय अध्यक्षा जी एवं मुख्य संरक्षक (विधायक जी) हेतु
                  </p>
                </div>
              </div>
              <button 
                onClick={() => { setShowEnvelopePassModal(false); setEnvelopePassError(false); setEnvelopePassword(''); }}
                className="text-gray-400 hover:text-white text-lg p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              यह सीलबंद पत्र पार्टी के आधिकारिक डिजिटल डोमेन एवं रणनीतिक सुरक्षा के संदर्भ में है। इसे खोलने हेतु सुरक्षा पासवर्ड दर्ज करें:
            </p>

            <form onSubmit={handleVerifyEnvelopePassword} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-300 block">
                  सुरक्षा पासवर्ड दर्ज करें (Enter Password):
                </label>
                <input
                  type="password"
                  required
                  autoFocus
                  autoComplete="off"
                  value={envelopePassword}
                  onChange={(e) => { setEnvelopePassword(e.target.value); setEnvelopePassError(false); }}
                  placeholder="सुरक्षा पासवर्ड दर्ज करें ••••••••"
                  className="w-full bg-slate-800 border-2 border-gray-700 focus:border-amber-400 text-white text-center text-lg tracking-widest font-mono font-bold py-3 px-4 rounded-xl focus:outline-none"
                />
                {envelopePassError && (
                  <p className="text-xs text-red-400 font-medium mt-1">
                    गलत पासवर्ड! यह पत्र केवल अधिकृत नेतृत्व हेतु सुरक्षित है।
                  </p>
                )}
                {envelopeLockoutMsg && (
                  <p className="text-xs text-amber-300 font-bold mt-1 bg-amber-900/30 p-2 rounded-lg border border-amber-500/40">
                    {envelopeLockoutMsg}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 py-3 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Lock className="w-4 h-4" />
                <span>पासवर्ड सत्यापित करें एवं पत्र खोलें (Unlock & Read)</span>
              </button>
            </form>

            <div className="p-3 bg-slate-800/80 rounded-xl text-[11px] text-gray-400 border border-gray-700/60 leading-relaxed">
              🔒 <strong>गोपनीयता सूचना:</strong> यह पत्र व्यक्तिगत रूप से नेतृत्व को प्रेषित किया गया है। अधिकृत पासवर्ड दर्ज करने पर ही पत्र खुलेगा।
            </div>

          </div>
        </div>
      )}

      {/* VIP Unlock Passcode Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 print:hidden">
          <div className="bg-slate-900 border-2 border-orange-500/50 max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 text-white animate-fadeIn">
            
            <div className="flex justify-between items-start border-b border-gray-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-[#FF671F] flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg font-devanagari text-white">
                    वीआईपी ट्रायल एक्सेस (VIP Passcode)
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    माननीय संरक्षक <span className="blur-[6px] select-none inline-block">श्री उमेश कुमार जी</span> एवं पार्टी नेतृत्व हेतु
                  </p>
                </div>
              </div>
              <button 
                onClick={() => { setShowPinModal(false); setPinError(false); }}
                className="text-gray-400 hover:text-white text-lg p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              यह पोर्टल वर्तमान में प्री-लॉन्च गोपनीय अवस्था में है। विधायक जी को ट्रायल व पूर्वावलोकन कराने हेतु नीचे पासकोड दर्ज करें:
            </p>

            <form onSubmit={handleVerifyPin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-orange-300 block">
                  गोपनीय वीआईपी पासकोड (Secret Passcode):
                </label>
                <input
                  type="password"
                  required
                  autoFocus
                  autoComplete="off"
                  value={pinInput}
                  onChange={(e) => { setPinInput(e.target.value); setPinError(false); }}
                  placeholder="पासकोड दर्ज करें ••••••••"
                  className="w-full bg-slate-800 border-2 border-gray-700 focus:border-orange-500 text-white text-center text-lg tracking-widest font-mono font-bold py-3 px-4 rounded-xl focus:outline-none"
                />
                {pinError && (
                  <p className="text-xs text-red-400 font-medium mt-1">
                    गलत पासकोड! अनाधिकृत प्रवेश वर्जित है। कृपया सही गोपनीय पासकोड दर्ज करें या तकनीकी सहायता हेतु रोबिन सिंह कैन्तुरा (+91 9997094002) से संपर्क करें।
                  </p>
                )}
                {pinLockoutMsg && (
                  <p className="text-xs text-amber-300 font-bold mt-1 bg-amber-900/30 p-2 rounded-lg border border-amber-500/40">
                    {pinLockoutMsg}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#FF671F] hover:bg-[#e0530a] text-white py-3 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>पासकोड सत्यापित करें एवं प्रवेश करें (Verify & Enter)</span>
                </button>
              </div>
            </form>

            <div className="p-3 bg-slate-800/80 rounded-xl text-[11px] text-gray-300 border border-gray-700/60 leading-relaxed">
              🔒 <strong>सुरक्षा सूचना:</strong> यह डिजिटल पोर्टल प्री-लॉन्च गोपनीय अवस्था में है। जब तक अधिकृत पासकोड दर्ज नहीं किया जाता, संपूर्ण वेबसाइट जनता के लिए अप्रवेश्य (Locked) रहेगी।
            </div>

            {/* Developer Contact in Modal */}
            <div className="p-3 bg-blue-950/80 rounded-xl text-xs border border-blue-500/40 space-y-1">
              <div className="font-bold text-amber-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-amber-400" />
                  <span>डेवलपर डायरेक्ट सपोर्ट:</span>
                </span>
                <span className="text-[10px] text-blue-300">Mr. Robin Singh Kaintura</span>
              </div>
              <div className="flex flex-wrap items-center justify-between text-gray-300 text-[11px] pt-1 border-t border-white/10 gap-2">
                <a href="tel:+919997094002" className="text-orange-300 font-bold hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3" />
                  <span>+91 9997094002</span>
                </a>
                <a href="mailto:kainturarobin@gmail.com" className="text-blue-200 hover:underline flex items-center gap-1">
                  <Mail className="w-3 h-3 text-amber-300" />
                  <span>kainturarobin@gmail.com</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
