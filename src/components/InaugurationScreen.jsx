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
  MessageCircle,
  Code,
  UserCheck
} from 'lucide-react';
import { partyInfo, leadership } from '../data/partyData';
import TricolorStripe from './TricolorStripe';
import LeaderAvatar from './LeaderAvatar';
import confetti from 'canvas-confetti';

export default function InaugurationScreen({ onUnlockVIP, onPermanentInaugurate }) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  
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
    const cleanPin = pinInput.trim().toUpperCase();
    // Secure VIP Passcodes known only to Robin and authorized leadership
    if (cleanPin === 'UMESH2026' || cleanPin === 'ROBIN9997' || cleanPin === 'JNP@UK2026' || cleanPin === '9997094002') {
      try {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
      } catch (err) {}
      onUnlockVIP();
    } else {
      setPinError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001848] via-[#002270] to-[#01331B] text-white flex flex-col justify-between relative overflow-hidden select-none">
      
      {/* Background Glows and Tricolor Accents */}
      <div className="absolute top-0 inset-x-0">
        <TricolorStripe className="h-2" />
      </div>

      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#FF671F]/15 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#046A38]/20 blur-3xl pointer-events-none"></div>

      {/* Top Header */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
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
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-10 text-center space-y-8 flex-1 flex flex-col justify-center items-center">
        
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

        {/* Technical Support & Direct Developer Contact for MLA Umesh Kumar & Team */}
        <div className="max-w-xl w-full bg-gradient-to-r from-blue-950/80 via-slate-900/90 to-blue-900/80 backdrop-blur-md rounded-2xl border-2 border-amber-400/60 p-4 sm:p-5 shadow-2xl text-left space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-xs font-black tracking-wide text-amber-300 uppercase">
                पोर्टल डेवलपमेंट एवं डायरेक्ट तकनीकी संपर्क (Technical Liaison)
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
                <span>Developed by: <strong className="text-amber-300">Mr. Robin Singh Kaintura</strong></span>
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
            <span className="text-[10px] text-blue-300 font-medium">Robin Technologies</span>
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
      <footer className="relative z-10 max-w-7xl mx-auto w-full px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-blue-200 gap-2 border-t border-white/10">
        <div>
          मुख्यालय: <span className="blur-[6px] select-none inline-block">{partyInfo.headquarters.registered.hi}</span>
        </div>
        <div className="text-center md:text-right text-xs">
          <span>Developed by: <strong className="text-white">Mr. Robin Singh Kaintura</strong> (<a href="tel:+919997094002" className="text-amber-300 hover:underline">+91 9997094002</a> | <a href="mailto:kainturarobin@gmail.com" className="text-amber-300 hover:underline">kainturarobin@gmail.com</a>)</span>
        </div>
      </footer>

      {/* Bottom Tricolor Accent */}
      <div className="relative z-10 w-full">
        <TricolorStripe className="h-2" />
      </div>

      {/* VIP Unlock Passcode Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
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
                    गलत पासकोड! अनाधिकृत प्रवेश वर्जित है। कृपया सही गोपनीय पासकोड दर्ज करें या तकनीकी सहायता हेतु डेवलपर रोबिन सिंह कैंतूरा (+91 9997094002) से संपर्क करें।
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
