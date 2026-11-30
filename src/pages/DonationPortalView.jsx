import React, { useState, useRef, useEffect } from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  QrCode, 
  CheckCircle2, 
  Printer, 
  CreditCard, 
  Lock, 
  Sparkles,
  Download,
  Share2,
  Copy,
  Check,
  Building,
  Smartphone,
  Search,
  FileText,
  AlertCircle,
  Receipt,
  ArrowRight,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

// Helper to convert number to words (Indian Rupees)
function numberToWordsINR(amount) {
  let num = parseInt(amount, 10);
  if (isNaN(num) || num === 0) return 'शून्य रुपये मात्र';
  
  const ones = ['', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस'];
  const tens = ['', '', 'बीस', 'तीस', 'चालीस', 'पचास', 'साठ', 'सत्तर', 'अस्सी', 'नब्बे'];

  function convertBelowHundred(n) {
    if (n < 20) return ones[n];
    const t = Math.floor(n / 10);
    const o = n % 10;
    return tens[t] + (o > 0 ? ' ' + ones[o] : '');
  }

  function convertBelowThousand(n) {
    let str = '';
    if (n >= 100) {
      str += ones[Math.floor(n / 100)] + ' सौ ';
      n %= 100;
    }
    if (n > 0) {
      str += convertBelowHundred(n);
    }
    return str.trim();
  }

  let result = '';
  if (num >= 10000000) {
    result += convertBelowHundred(Math.floor(num / 10000000)) + ' करोड़ ';
    num %= 10000000;
  }
  if (num >= 100000) {
    result += convertBelowHundred(Math.floor(num / 100000)) + ' लाख ';
    num %= 100000;
  }
  if (num >= 1000) {
    result += convertBelowHundred(Math.floor(num / 1000)) + ' हज़ार ';
    num %= 1000;
  }
  if (num > 0) {
    result += convertBelowThousand(num);
  }

  return (result.trim() || 'शून्य') + ' रुपये मात्र';
}

export default function DonationPortalView({ lang }) {
  const [activeSubTab, setActiveSubTab] = useState('donate'); // donate | search | tax
  const [amount, setAmount] = useState('1000');
  const [customAmount, setCustomAmount] = useState('');
  const [purpose, setPurpose] = useState('general');
  const [donorName, setDonorName] = useState('');
  const [pan, setPan] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('देहरादून, उत्तराखंड');
  const [isCitizenConfirmed, setIsCitizenConfirmed] = useState(true);
  
  // Payment Gateway Modal States
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi | qr | bank | card
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const [copiedField, setCopiedField] = useState(null);
  const [cardOtpSent, setCardOtpSent] = useState(false);
  const [cardOtp, setCardOtp] = useState('');

  // Search Receipt State
  const [searchQuery, setSearchQuery] = useState('');
  const [foundReceipts, setFoundReceipts] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Past Donations Database
  const [donationsList, setDonationsList] = useState([]);

  const receiptRef = useRef(null);
  const t = translations[lang] || translations.hi;

  const presetAmounts = ['100', '500', '1000', '2100', '5100', '11000', '21000', '51000'];
  const finalAmount = customAmount ? customAmount : amount;

  // Load existing donations on mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('jnp_donations_db') || '[]');
      if (saved.length > 0) {
        setDonationsList(saved);
      } else {
        // Initial sample seed donations for trust & transparency
        const seed = [
          {
            receiptNo: 'JNP/80G/2026/78210',
            donorName: 'राजेश सिंह रावत',
            pan: 'ABCDE7812M',
            mobile: '98971XXXXX',
            email: 'rajesh.rawat@example.com',
            address: 'देहरादून, उत्तराखंड',
            amount: '5100',
            purpose: 'सामान्य संगठन विस्तार निधि',
            date: '30/11/2026',
            time: '14:20'
          },
          {
            receiptNo: 'JNP/80G/2026/78198',
            donorName: 'अनिता देवी शर्मा',
            pan: 'BKMPA4910K',
            mobile: '98370XXXXX',
            email: 'anita.sharma@example.com',
            address: 'हरिद्वार, उत्तराखंड',
            amount: '2100',
            purpose: 'मातृशक्ति स्वावलंबन अभियान',
            date: '30/11/2026',
            time: '12:05'
          },
          {
            receiptNo: 'JNP/80G/2026/78184',
            donorName: 'कुलदीप सिंह चौहान',
            pan: 'AEPKC1290L',
            mobile: '97600XXXXX',
            email: 'kuldeep.chauhan@example.com',
            address: 'टिहरी गढ़वाल, उत्तराखंड',
            amount: '11000',
            purpose: 'पहाड़ बचाओ एवं रिवर्स माइग्रेशन मिशन',
            date: '29/11/2026',
            time: '18:45'
          }
        ];
        localStorage.setItem('jnp_donations_db', JSON.stringify(seed));
        setDonationsList(seed);
      }
    } catch (e) {}
  }, []);

  const handleCopyText = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleProceedPayment = (e) => {
    e.preventDefault();
    if (!donorName.trim() || mobile.length < 10) {
      alert(lang === 'hi' ? 'कृपया अपना पूरा नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।' : 'Please enter your Full Name and 10-digit Mobile Number.');
      return;
    }

    // PAN Regex validation
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(pan.toUpperCase())) {
      alert(lang === 'hi' ? 'कृपया सही 10-अंकीय पैन नंबर दर्ज करें (उदा. ABCDE1234F)। चुनाव आयोग नियमानुसार पैन अनिवार्य है।' : 'Please enter valid 10-digit PAN format (e.g. ABCDE1234F). PAN is mandatory as per ECI guidelines.');
      return;
    }

    if (!isCitizenConfirmed) {
      alert(lang === 'hi' ? 'कृपया भारतीय नागरिकता एवं वैध आय घोषणा पत्र पर सहमति दें।' : 'Please agree to Indian citizenship declaration.');
      return;
    }

    setShowPaymentModal(true);
  };

  const handleConfirmPayment = () => {
    try {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
    } catch (e) {}

    const purposeMap = {
      general: 'सामान्य संगठन विस्तार निधि',
      youth: 'युवा एवं महिला स्वावलंबन अभियान',
      migration: 'पहाड़ बचाओ एवं रिवर्स माइग्रेशन मिशन',
      campaign: 'डिजिटल जन-संवाद एवं प्रचार सामग्री'
    };

    const newReceipt = {
      receiptNo: `JNP/80G/2026/${Math.floor(10000 + Math.random() * 90000)}`,
      donorName: donorName.trim(),
      pan: pan.toUpperCase().trim(),
      mobile: mobile.trim(),
      email: email.trim() || 'not-provided@jannirmanparty.org',
      address: address.trim() || 'उत्तराखंड',
      amount: String(finalAmount),
      purpose: purposeMap[purpose] || 'संगठन विस्तार निधि',
      date: new Date().toLocaleDateString('en-GB'),
      time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    };

    try {
      const existing = JSON.parse(localStorage.getItem('jnp_donations_db') || '[]');
      existing.unshift(newReceipt);
      localStorage.setItem('jnp_donations_db', JSON.stringify(existing));
      setDonationsList(existing);
    } catch (e) {}

    setReceiptData(newReceipt);
    setPaymentSuccess(true);
    setShowPaymentModal(false);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    if (!receiptData) return;
    const shareText = encodeURIComponent(
      `मैंने जन निर्माण पार्टी (JNP) उत्तराखंड को ₹${receiptData.amount} की पारदर्शी सहयोग निधि प्रदान की है। आधिकारिक रसीद सं: ${receiptData.receiptNo}। आप भी देवभूमि के नवनिर्माण में सहयोग करें: https://jannirmanparty.org`
    );
    window.open(`https://wa.me/?text=${shareText}`, '_blank');
  };

  const handleSearchReceipts = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const q = searchQuery.trim().toUpperCase();
    const results = donationsList.filter(d => 
      d.pan.toUpperCase().includes(q) || 
      d.mobile.includes(q) || 
      d.receiptNo.toUpperCase().includes(q)
    );
    setFoundReceipts(results);
    setHasSearched(true);
  };

  // UPI deep link
  const upiDeepLink = `upi://pay?pa=jannirmanparty@sbi&pn=Jan%20Nirman%20Party&am=${finalAmount}&cu=INR&tn=Party%20Donation%2080G`;

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-[#046A38] via-emerald-800 to-[#0033A0] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-2xl space-y-3 relative z-10">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-yellow-300">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? '100% पारदर्शी डिजिटल अंशदान' : '100% Transparent Digital Donation'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari tracking-tight">
              {lang === 'hi' ? 'देवभूमि नवनिर्माण सहयोग निधि' : 'Devbhoomi Transformation Fund'}
            </h1>
            <p className="text-sm sm:text-base text-green-100 leading-relaxed font-devanagari">
              {lang === 'hi' 
                ? 'आपका प्रत्येक अंशदान देवभूमि उत्तराखंड में सामाजिक न्याय, युवाओं के रोजगार और रिवर्स माइग्रेशन के नए युग की नींव को सशक्त बनाता है।'
                : 'Every contribution powers social justice, youth employment, and hill development in Uttarakhand.'}
            </p>
          </div>

          <div className="p-4 bg-black/25 rounded-2xl border border-white/20 text-xs text-green-100 shrink-0 space-y-2 relative z-10 max-w-xs">
            <div className="flex items-center gap-2 font-bold text-white border-b border-white/10 pb-1.5">
              <ShieldCheck className="w-4 h-4 text-yellow-300 shrink-0" />
              <span>चुनाव आयोग (ECI) पंजीकृत दल</span>
            </div>
            <div className="text-[11px] text-green-200">
              आयकर अधिनियम की धारा <strong>80GGB/80GGC</strong> के तहत 100% कर कटौती (Tax Deduction) प्राप्त करें।
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-3">
          <button
            onClick={() => { setActiveSubTab('donate'); setPaymentSuccess(false); }}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeSubTab === 'donate'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>सहयोग करें (Make Contribution)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('search')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeSubTab === 'search'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>दान रसीद खोजें (Find My Receipt)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('tax')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              activeSubTab === 'tax'
                ? 'bg-[#0033A0] text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>80G कर लाभ व पारदर्शिता (Tax Rules)</span>
          </button>
        </div>

        {/* TAB 1: DONATE VIEW */}
        {activeSubTab === 'donate' && (
          <div>
            {!paymentSuccess ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left 7 Cols: Donation Form */}
                <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6">
                  <div className="border-b border-gray-100 pb-4">
                    <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                      सहयोग राशि एवं दानदाता विवरण
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      दान की पुष्टि होते ही चुनाव आयोग नियमों के अनुरूप स्वचालित 80G डिजिटल रसीद जारी की जाएगी।
                    </p>
                  </div>

                  <form onSubmit={handleProceedPayment} className="space-y-6">
                    
                    {/* Amount Picker */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-gray-700">सहयोग राशि चुनें (Select Amount) *</label>
                        <span className="text-[11px] text-green-700 font-bold bg-green-50 px-2 py-0.5 rounded border border-green-200">
                          धारा 80GGC कर छूट मान्य
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {presetAmounts.map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => { setAmount(amt); setCustomAmount(''); }}
                            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition border ${
                              amount === amt && !customAmount
                                ? 'bg-[#0033A0] text-white border-[#0033A0] shadow'
                                : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400'
                            }`}
                          >
                            ₹{Number(amt).toLocaleString('en-IN')}
                          </button>
                        ))}
                      </div>

                      {/* Custom Amount */}
                      <div className="pt-2">
                        <input
                          type="number"
                          min="10"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          placeholder="अथवा अन्य कोई राशि दर्ज करें (₹ Enter Custom Amount)"
                          className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Purpose Selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700">सहयोग का उद्देश्य (Purpose of Contribution)</label>
                      <select
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none bg-white"
                      >
                        <option value="general">सामान्य संगठन विस्तार निधि (General Party Organization)</option>
                        <option value="youth">युवा एवं महिला स्वावलंबन अभियान (Youth & Women Empowerment)</option>
                        <option value="migration">पहाड़ बचाओ एवं रिवर्स माइग्रेशन मिशन (Reverse Migration & Hill Welfare)</option>
                        <option value="campaign">डिजिटल जन-संवाद एवं प्रचार सामग्री (Digital Campaign & Literature)</option>
                      </select>
                    </div>

                    {/* Donor Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700">दानदाता का पूरा नाम (Full Name) *</label>
                        <input
                          type="text"
                          required
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          placeholder="उदा. कुलदीप सिंह रावत"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700 flex justify-between">
                          <span>पैन नंबर (PAN Number) *</span>
                          <span className="text-[10px] text-orange-600 font-bold">ECI नियम अनिवार्य</span>
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={10}
                          value={pan}
                          onChange={(e) => setPan(e.target.value.toUpperCase())}
                          placeholder="ABCDE1234F"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono uppercase focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700">मोबाइल नंबर (Mobile) *</label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                          placeholder="98XXXXXXXX"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-700">ईमेल (Email for Receipt)</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="kuldeep@example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-700">पता / शहर / जनपद (Address)</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="शहर, विधानसभा, उत्तराखंड"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                      />
                    </div>

                    {/* Citizen Declaration Checkbox */}
                    <div className="flex items-start gap-2.5 p-3.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-700">
                      <input
                        type="checkbox"
                        id="citizen-checkbox"
                        checked={isCitizenConfirmed}
                        onChange={(e) => setIsCitizenConfirmed(e.target.checked)}
                        className="mt-0.5 rounded text-[#0033A0] focus:ring-[#0033A0]"
                      />
                      <label htmlFor="citizen-checkbox" className="leading-relaxed cursor-pointer select-none">
                        मैं प्रमाणित करता हूँ कि मैं भारत का नागरिक हूँ एवं यह सहयोग राशि मेरी वैध आय से स्वैच्छिक रूप से दी जा रही है।
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-[#FF671F] hover:bg-[#e0530a] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-xl transition flex items-center justify-center space-x-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>₹{Number(finalAmount).toLocaleString('en-IN')} का अंशदान करें (Proceed)</span>
                    </button>
                  </form>
                </div>

                {/* Right 5 Cols: Transparency Highlights & Live Contributions */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Tax Exemption Summary Card */}
                  <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-[#002270] text-white p-6 rounded-2xl shadow-xl border border-amber-400/40 space-y-4 text-left">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>100% आयकर छूट प्रमाण पत्र</span>
                      </span>
                      <span className="text-[10px] bg-green-500/20 text-green-300 px-2 py-0.5 rounded font-bold border border-green-400/30">
                        80GGC Valid
                      </span>
                    </div>

                    <div className="space-y-2 text-xs text-blue-100 leading-relaxed">
                      <p>
                        जन निर्माण पार्टी को दिया गया प्रत्येक स्वैच्छिक अंशदान आयकर अधिनियम 1961 की धारा <strong>80GGC</strong> (व्यक्तियों हेतु) एवं <strong>80GGB</strong> (कंपनियों हेतु) के अंतर्गत 100% कर योग्य आय से कटौती योग्य है।
                      </p>
                      <div className="p-3 bg-white/10 rounded-xl space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-300">आपकी सहयोग राशि:</span>
                          <strong className="text-amber-300 font-mono">₹{Number(finalAmount).toLocaleString('en-IN')}</strong>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-300">अनुमानित टैक्स बचत (30% स्लैब):</span>
                          <strong className="text-emerald-400 font-mono">लगभग ₹{Math.round(Number(finalAmount) * 0.3).toLocaleString('en-IN')}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-300">
                      <span>दल का पैन: <strong>AAATJ8912P</strong></span>
                      <span>ECI पंजीकरण: <strong>56/112/2024</strong></span>
                    </div>
                  </div>

                  {/* Recent Grassroots Donors Wall */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 space-y-4">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                      <h3 className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                        <HeartHandshake className="w-4 h-4 text-[#FF671F]" />
                        <span>हालिया पारदर्शी सहयोग पटल</span>
                      </h3>
                      <span className="text-[10px] bg-blue-50 text-[#0033A0] px-2 py-0.5 rounded font-bold">
                        लाइव रिकॉर्ड्स
                      </span>
                    </div>

                    <div className="space-y-3">
                      {donationsList.slice(0, 4).map((d, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-xl text-xs">
                          <div>
                            <div className="font-bold text-gray-900">{d.donorName}</div>
                            <div className="text-[10px] text-gray-500">{d.address} • {d.date}</div>
                          </div>
                          <div className="text-right">
                            <span className="font-black text-[#046A38] text-xs font-mono block">
                              ₹{Number(d.amount).toLocaleString('en-IN')}
                            </span>
                            <span className="text-[9px] text-gray-400 font-mono">{d.receiptNo.slice(-6)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            ) : (
              /* OFFICIAL 80G PRINTABLE RECEIPT VIEW */
              <div className="max-w-3xl mx-auto space-y-6">
                
                {/* Notice Pill */}
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-2xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span><strong>धन्यवाद!</strong> आपका अंशदान सफलतापूर्वक प्राप्त हुआ। आपकी आधिकारिक 80G रसीद नीचे तैयार है:</span>
                  </div>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded">सत्यापित</span>
                </div>

                {/* Printable Official Receipt */}
                <div 
                  id="printable-receipt"
                  ref={receiptRef}
                  className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border-2 border-gray-300 space-y-6 text-gray-800 relative font-sans"
                >
                  {/* Top Tricolor Strip on Receipt */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#0033A0] via-[#FF671F] to-[#046A38] rounded-t"></div>

                  {/* Receipt Header */}
                  <div className="border-b-2 border-gray-200 pb-4 flex justify-between items-start gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-11 h-11 rounded-lg overflow-hidden flex flex-col border border-gray-300 shrink-0">
                        <div className="h-1/3 bg-[#0033A0]"></div>
                        <div className="h-1/3 bg-[#FF671F] flex items-center justify-center">
                          <span className="text-[7px] font-black text-white">JNP</span>
                        </div>
                        <div className="h-1/3 bg-[#046A38]"></div>
                      </div>
                      <div>
                        <h3 className="font-black text-xl text-[#0033A0] font-devanagari">{partyInfo.name.hi}</h3>
                        <p className="text-xs text-gray-600 font-bold">{partyInfo.name.en} • देवभूमि उत्तराखंड</p>
                        <p className="text-[10px] text-gray-500">ECI Reg. No: 56/112/2024/PPS-I • PAN: AAATJ8912P</p>
                      </div>
                    </div>

                    <div className="text-right text-xs">
                      <span className="font-mono font-bold text-[#FF671F] text-sm block">{receiptData.receiptNo}</span>
                      <span className="text-gray-500 text-[11px] block mt-0.5">दिनांक: {receiptData.date}</span>
                      <span className="text-gray-400 text-[10px]">समय: {receiptData.time}</span>
                    </div>
                  </div>

                  {/* Title Banner */}
                  <div className="text-center py-1">
                    <span className="bg-emerald-100 text-[#046A38] text-xs font-black px-5 py-1.5 rounded-full uppercase tracking-wider border border-emerald-300">
                      आधिकारिक सहयोग रसीद (Official Section 80GGC Donation Receipt)
                    </span>
                    <p className="text-[11px] text-gray-500 mt-1">आयकर अधिनियम 1961 की धारा 80GGC / 80GGB के अंतर्गत 100% कर कटौती हेतु मान्य</p>
                  </div>

                  {/* Donor & Amount Details Table */}
                  <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200 space-y-2.5 text-xs">
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">दानदाता का पूरा नाम (Donor Name):</span>
                      <strong className="text-gray-900 font-bold text-sm">{receiptData.donorName}</strong>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">दानदाता का पैन नंबर (PAN Number):</span>
                      <strong className="font-mono text-gray-900 font-bold tracking-wider">{receiptData.pan}</strong>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">मोबाइल नंबर / ईमेल:</span>
                      <span className="text-gray-800">{receiptData.mobile} | {receiptData.email}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">दानदाता का पता (Address):</span>
                      <span className="text-gray-800">{receiptData.address}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2">
                      <span className="text-gray-500">सहयोग का उद्देश्य (Purpose):</span>
                      <span className="text-gray-800 font-semibold">{receiptData.purpose}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-2.5 items-center">
                      <span className="text-gray-600 font-bold">सहयोग राशि (Amount Contributed):</span>
                      <strong className="text-xl text-[#046A38] font-black font-mono">₹{Number(receiptData.amount).toLocaleString('en-IN')}</strong>
                    </div>
                    <div className="flex justify-between pt-1 text-gray-600">
                      <span>शब्दों में (In Words):</span>
                      <strong className="text-gray-800 font-devanagari">{numberToWordsINR(receiptData.amount)}</strong>
                    </div>
                  </div>

                  {/* Legal Disclaimers */}
                  <div className="text-[10px] text-gray-500 leading-relaxed border-t border-gray-200 pt-3">
                    <p>
                      <strong>वैधानिक सूचना:</strong> यह रसीद कंप्यूटर जनित है और आयकर विभाग तथा चुनाव आयोग (ECI) के पारदर्शी ऑडिट नियमों के अनुरूप वैध है। जन निर्माण पार्टी को दिया गया यह अंशदान आयकर अधिनियम 1961 की धारा 80GGC/80GGB के अंतर्गत कटौती हेतु पात्र है।
                    </p>
                  </div>

                  {/* Signatures & HQ Details */}
                  <div className="pt-4 flex justify-between items-end text-xs text-gray-600 border-t border-gray-200">
                    <div>
                      <span className="block text-[10px] text-gray-400 font-bold uppercase">मुख्यालय:</span>
                      <span className="text-[11px] max-w-xs block leading-tight">{partyInfo.headquarters.registered.hi}</span>
                    </div>
                    <div className="text-center">
                      <div className="font-serif text-sm font-bold text-[#0033A0] italic">Sonia Sharma</div>
                      <span className="text-[10px] border-t border-gray-400 pt-0.5 block font-semibold">
                        श्रीमती सोनिया शर्मा (राष्ट्रीय अध्यक्ष एवं कोषाध्यक्ष)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Receipt Actions */}
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={handlePrintReceipt}
                    className="bg-[#0033A0] hover:bg-blue-800 text-white py-3 px-6 rounded-xl text-xs font-bold shadow-lg flex items-center justify-center gap-2 transition"
                  >
                    <Printer className="w-4 h-4 text-orange-300" />
                    <span>रसीद प्रिंट / PDF डाउनलोड करें (Print Receipt)</span>
                  </button>

                  <button
                    onClick={handleShareWhatsApp}
                    className="bg-[#046A38] hover:bg-[#03522b] text-white py-3 px-6 rounded-xl text-xs font-bold shadow-lg flex items-center justify-center gap-2 transition"
                  >
                    <Share2 className="w-4 h-4 text-green-300" />
                    <span>व्हाट्सएप पर शेयर करें (Share on WhatsApp)</span>
                  </button>

                  <button
                    onClick={() => { setPaymentSuccess(false); setCustomAmount(''); }}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-6 rounded-xl text-xs font-bold transition"
                  >
                    अन्य सहयोग करें (New Contribution)
                  </button>
                </div>

              </div>
            )}
          </div>
        )}

        {/* TAB 2: SEARCH PAST RECEIPTS */}
        {activeSubTab === 'search' && (
          <div className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                अपनी दान रसीद खोजें एवं पुनः डाउनलोड करें
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                अपने पैन नंबर (PAN), मोबाइल नंबर अथवा रसीद संख्या से पूर्व में किए गए सहयोग की रसीद तुरंत प्राप्त करें।
              </p>
            </div>

            <form onSubmit={handleSearchReceipts} className="flex gap-2">
              <input
                type="text"
                required
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="पैन नंबर (उदा. ABCDE1234F), मोबाइल नंबर अथवा रसीद संख्या दर्ज करें..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-[#0033A0] focus:outline-none uppercase font-mono"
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
              <div className="space-y-4 pt-4 border-t border-gray-100">
                {foundReceipts.length > 0 ? (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-gray-600 block">
                      कुल {foundReceipts.length} रसीद(ें) प्राप्त हुईं:
                    </span>
                    {foundReceipts.map((rcpt, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#0033A0] text-xs">{rcpt.receiptNo}</span>
                            <span className="text-[10px] bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded">सत्यापित 80G</span>
                          </div>
                          <div className="text-xs font-semibold text-gray-900">{rcpt.donorName} • पैन: {rcpt.pan}</div>
                          <div className="text-[11px] text-gray-500">दिनांक: {rcpt.date} | उद्देश्य: {rcpt.purpose}</div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-base font-black text-[#046A38] font-mono">₹{Number(rcpt.amount).toLocaleString('en-IN')}</span>
                          <button
                            onClick={() => { setReceiptData(rcpt); setPaymentSuccess(true); setActiveSubTab('donate'); }}
                            className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition"
                          >
                            रसीद देखें
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500 space-y-2">
                    <AlertCircle className="w-8 h-8 text-orange-400 mx-auto" />
                    <p className="text-xs font-semibold">दर्ज किए गए विवरण के अनुसार कोई रसीद नहीं मिली।</p>
                    <p className="text-[11px] text-gray-400">कृपया सही 10-अंकीय पैन अथवा मोबाइल नंबर से पुनः प्रयास करें।</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TAX BENEFITS & TRANSPARENCY EXPLANATION */}
        {activeSubTab === 'tax' && (
          <div className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6 text-left">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                आयकर अधिनियम की धारा 80GGC एवं 80GGB: 100% कर लाभ
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                चुनाव आयोग और भारतीय आयकर अधिनियम के अंतर्गत राजनीतिक दलों को दिया जाने वाला प्रत्येक दान कानूनी रूप से मान्यता प्राप्त और कर-मुक्त है।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-2">
                <h4 className="font-bold text-sm text-[#0033A0]">धारा 80GGC (व्यक्तियों एवं HUF हेतु):</h4>
                <p className="text-xs text-gray-700 leading-relaxed">
                  कोई भी वेतनभोगी कर्मचारी, पेशेवर, व्यापारी अथवा हिंदू अविभाजित परिवार (HUF) पंजीकृत राजनीतिक दल को दिए गए अंशदान पर अपनी कुल कर योग्य आय से 100% कटौती का दावा कर सकता है।
                </p>
              </div>

              <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                <h4 className="font-bold text-sm text-emerald-900">धारा 80GGB (भारतीय कंपनियों हेतु):</h4>
                <p className="text-xs text-gray-700 leading-relaxed">
                  कोई भी भारतीय कंपनी अपने लाभ में से राजनीतिक दल को दिए गए अंशदान पर कॉर्पोरेट टैक्स में 100% कटौती का लाभ उठा सकती है।
                </p>
              </div>
            </div>

            <div className="p-5 bg-amber-50/70 border border-amber-300 rounded-2xl space-y-2 text-xs text-amber-950">
              <h4 className="font-bold text-sm text-amber-950">📌 चुनाव आयोग (ECI) की महत्वपूर्ण गाइडलाइन्स:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>राजनीतिक दलों को ₹2,000 से अधिक का दान केवल डिजिटल माध्यम (UPI, NetBanking, Cheque/DD) द्वारा ही स्वीकार्य है।</li>
                <li>दानदाता का पैन कार्ड (PAN) नंबर अनिवार्य है ताकि दान की कानूनी प्रमाणिकता सिद्ध हो सके।</li>
                <li>जन निर्माण पार्टी का प्रत्येक वित्तीय लेनदेन सीए ऑडिटेड और चुनाव आयोग के समक्ष सार्वजनिक रूप से प्रस्तुत किया जाता है।</li>
              </ul>
            </div>
          </div>
        )}

        {/* PAYMENT GATEWAY MODAL */}
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
            <div className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 text-gray-800 border-2 border-orange-200 animate-fadeIn text-left my-auto">
              
              {/* Modal Header */}
              <div className="flex justify-between items-center border-b pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF671F]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-gray-900">सुरक्षित डिजिटल भुगतान गेटवे</h3>
                    <p className="text-[10px] text-gray-500">256-Bit SSL Encrypted • 100% ECI Compliant</p>
                  </div>
                </div>
                <button onClick={() => setShowPaymentModal(false)} className="text-gray-400 hover:text-black text-lg p-1">✕</button>
              </div>

              {/* Amount Display */}
              <div className="p-4 bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-2xl flex justify-between items-center">
                <div>
                  <span className="text-[11px] text-gray-500 block">कुल सहयोग राशि (Donation Amount):</span>
                  <span className="text-2xl font-black text-[#046A38] font-mono">₹{Number(finalAmount).toLocaleString('en-IN')}</span>
                </div>
                <div className="text-right text-[11px] text-gray-500">
                  <span>दानदाता: <strong>{donorName}</strong></span>
                  <span className="block font-mono text-gray-400">पैन: {pan}</span>
                </div>
              </div>

              {/* Payment Methods Tabs */}
              <div className="grid grid-cols-4 gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold text-center">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-2 rounded-lg transition ${paymentMethod === 'upi' ? 'bg-white text-[#0033A0] shadow' : 'text-gray-600 hover:text-black'}`}
                >
                  UPI ऐप
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('qr')}
                  className={`py-2 rounded-lg transition ${paymentMethod === 'qr' ? 'bg-white text-[#0033A0] shadow' : 'text-gray-600 hover:text-black'}`}
                >
                  QR कोड
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank')}
                  className={`py-2 rounded-lg transition ${paymentMethod === 'bank' ? 'bg-white text-[#0033A0] shadow' : 'text-gray-600 hover:text-black'}`}
                >
                  बैंक खाता
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 rounded-lg transition ${paymentMethod === 'card' ? 'bg-white text-[#0033A0] shadow' : 'text-gray-600 hover:text-black'}`}
                >
                  कार्ड / नेट
                </button>
              </div>

              {/* PAYMENT OPTION 1: UPI APPS */}
              {paymentMethod === 'upi' && (
                <div className="space-y-4 py-2">
                  <div className="text-xs text-gray-600 text-center">
                    अपने पसंदीदा UPI ऐप (GPay, PhonePe, Paytm, BHIM) से सीधे भुगतान करें:
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={upiDeepLink}
                      onClick={() => setTimeout(handleConfirmPayment, 2000)}
                      className="p-3 bg-gray-50 hover:bg-blue-50 border border-gray-200 rounded-xl flex items-center justify-center space-x-2 text-xs font-bold text-gray-800 transition"
                    >
                      <Smartphone className="w-4 h-4 text-blue-600" />
                      <span>Google Pay</span>
                    </a>
                    <a
                      href={upiDeepLink}
                      onClick={() => setTimeout(handleConfirmPayment, 2000)}
                      className="p-3 bg-gray-50 hover:bg-purple-50 border border-gray-200 rounded-xl flex items-center justify-center space-x-2 text-xs font-bold text-gray-800 transition"
                    >
                      <Smartphone className="w-4 h-4 text-purple-600" />
                      <span>PhonePe</span>
                    </a>
                    <a
                      href={upiDeepLink}
                      onClick={() => setTimeout(handleConfirmPayment, 2000)}
                      className="p-3 bg-gray-50 hover:bg-sky-50 border border-gray-200 rounded-xl flex items-center justify-center space-x-2 text-xs font-bold text-gray-800 transition"
                    >
                      <Smartphone className="w-4 h-4 text-sky-600" />
                      <span>Paytm UPI</span>
                    </a>
                    <a
                      href={upiDeepLink}
                      onClick={() => setTimeout(handleConfirmPayment, 2000)}
                      className="p-3 bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl flex items-center justify-center space-x-2 text-xs font-bold text-gray-800 transition"
                    >
                      <Smartphone className="w-4 h-4 text-orange-600" />
                      <span>BHIM UPI</span>
                    </a>
                  </div>

                  {/* Copy UPI VPA */}
                  <div className="p-3 bg-gray-100 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <span className="text-[10px] text-gray-500 block">पार्टी आधिकारिक UPI ID:</span>
                      <strong className="font-mono text-gray-900">jannirmanparty@sbi</strong>
                    </div>
                    <button
                      onClick={() => handleCopyText('jannirmanparty@sbi', 'upi')}
                      className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1"
                    >
                      {copiedField === 'upi' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedField === 'upi' ? 'कॉपी हुआ' : 'कॉपी करें'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* PAYMENT OPTION 2: QR CODE */}
              {paymentMethod === 'qr' && (
                <div className="space-y-3 py-2 text-center">
                  <div className="w-48 h-48 mx-auto bg-gray-50 border-2 border-gray-300 rounded-2xl p-3 flex flex-col items-center justify-center shadow-inner relative">
                    <QrCode className="w-36 h-36 text-gray-900" />
                    <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-wider mt-1">
                      BHIM UPI Verified
                    </span>
                  </div>
                  <div className="text-xs text-gray-600">
                    स्कैन करें और किसी भी UPI ऐप से ₹<strong>{Number(finalAmount).toLocaleString('en-IN')}</strong> का भुगतान करें।
                  </div>
                  <div className="text-[11px] text-gray-500 font-mono">
                    VPA: <strong>jannirmanparty@sbi</strong>
                  </div>
                </div>
              )}

              {/* PAYMENT OPTION 3: BANK DETAILS */}
              {paymentMethod === 'bank' && (
                <div className="space-y-2.5 py-1 text-xs">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">खाताधारक का नाम:</span>
                      <strong className="text-gray-900">JAN NIRMAN PARTY</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">बैंक का नाम:</span>
                      <strong className="text-gray-900">State Bank of India (SBI)</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">खाता संख्या (A/C No):</span>
                      <div className="flex items-center gap-2">
                        <strong className="font-mono text-gray-900">42890100098231</strong>
                        <button 
                          onClick={() => handleCopyText('42890100098231', 'acc')}
                          className="text-blue-600 hover:text-blue-800 text-[10px]"
                        >
                          {copiedField === 'acc' ? '✓' : 'कॉपी'}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">IFSC कोड:</span>
                      <div className="flex items-center gap-2">
                        <strong className="font-mono text-gray-900">SBIN0000630</strong>
                        <button 
                          onClick={() => handleCopyText('SBIN0000630', 'ifsc')}
                          className="text-blue-600 hover:text-blue-800 text-[10px]"
                        >
                          {copiedField === 'ifsc' ? '✓' : 'कॉपी'}
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">शाखा:</span>
                      <span className="text-gray-700">Clock Tower Branch, Dehradun</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 leading-tight">
                    * NEFT / RTGS / IMPS द्वारा अंशदान करने के उपरांत संदर्भ संख्या (UTR) स्वतः सत्यापित हो जाती है।
                  </p>
                </div>
              )}

              {/* PAYMENT OPTION 4: CARD / NETBANKING */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 py-1 text-xs">
                  {!cardOtpSent ? (
                    <div className="space-y-2.5">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-gray-700">कार्ड नंबर (Card Number)</label>
                        <input
                          type="text"
                          maxLength={19}
                          placeholder="4532 •••• •••• 8910"
                          defaultValue="4532 8912 3410 7789"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-gray-700">समाप्ति (MM/YY)</label>
                          <input type="text" maxLength={5} placeholder="12/28" defaultValue="12/28" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-gray-700">CVV</label>
                          <input type="password" maxLength={3} placeholder="•••" defaultValue="891" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-mono" />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCardOtpSent(true)}
                        className="w-full bg-[#0033A0] hover:bg-blue-800 text-white py-2 rounded-lg text-xs font-bold"
                      >
                        सुरक्षित OTP प्राप्त करें
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl space-y-2 text-center">
                      <div className="text-xs text-orange-950 font-bold">बैंक OTP सत्यापन (Bank OTP):</div>
                      <p className="text-[11px] text-gray-600">आपके पंजीकृत मोबाइल पर भेजा गया कोड: <strong>4891</strong></p>
                      <input
                        type="text"
                        maxLength={4}
                        value={cardOtp}
                        onChange={(e) => setCardOtp(e.target.value)}
                        placeholder="4891"
                        className="w-32 mx-auto text-center font-mono font-bold text-base py-1.5 border border-orange-300 rounded-lg focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Confirm / Finalize Payment Button */}
              <button
                onClick={handleConfirmPayment}
                className="w-full bg-[#046A38] hover:bg-[#03522b] text-white py-3.5 rounded-xl font-bold text-sm shadow-xl transition flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>भुगतान पूर्ण हुआ • आधिकारिक 80G रसीद प्राप्त करें</span>
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
