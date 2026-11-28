import React, { useState, useRef } from 'react';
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
  Share2
} from 'lucide-react';
import { partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

export default function DonationPortalView({ lang }) {
  const [amount, setAmount] = useState('1000');
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [pan, setPan] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('देहरादून, उत्तराखंड');
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const receiptRef = useRef(null);

  const t = translations[lang];

  const presetAmounts = ['100', '500', '1000', '2100', '5100', '11000'];

  const finalAmount = customAmount ? customAmount : amount;

  const handleProceedPayment = (e) => {
    e.preventDefault();
    if (!donorName.trim() || !mobile.trim() || !pan.trim()) {
      alert(lang === 'hi' ? 'कृपया नाम, मोबाइल एवं पैन नंबर भरें (चुनाव आयोग नियमानुसार पैन आवश्यक है)।' : 'Please provide Name, Mobile and PAN (Mandatory as per ECI).');
      return;
    }
    setShowPaymentModal(true);
  };

  const handleConfirmPayment = () => {
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (e) {}

    const receipt = {
      receiptNo: `JNP-DON-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      donorName,
      pan: pan.toUpperCase(),
      mobile,
      email,
      address,
      amount: finalAmount,
      date: new Date().toLocaleDateString('en-GB'),
      time: new Date().toLocaleTimeString('en-GB')
    };

    try {
      const existing = JSON.parse(localStorage.getItem('jnp_donations_db') || '[]');
      existing.unshift(receipt);
      localStorage.setItem('jnp_donations_db', JSON.stringify(existing));
    } catch (e) {}

    setReceiptData(receipt);
    setPaymentSuccess(true);
    setShowPaymentModal(false);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#046A38] via-emerald-800 to-[#0033A0] text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-yellow-300">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'पारदर्शी सहयोग निधि' : 'Transparent Party Donation'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {t.donationTitle}
            </h1>
            <p className="text-sm sm:text-base text-green-100">
              {t.donationSubtitle}
            </p>
          </div>

          <div className="p-3 bg-black/20 rounded-xl border border-white/20 text-xs text-green-200 shrink-0">
            <span className="flex items-center gap-1.5 font-bold text-white mb-1">
              <ShieldCheck className="w-4 h-4 text-yellow-300" />
              <span>100% पारदर्शी एवं ECI दिशानिर्देशों के अनुरूप</span>
            </span>
            <span>आयकर अधिनियम की धारा 80GGB/80GGC के अंतर्गत कर छूट मान्य</span>
          </div>
        </div>

        {/* Layout: Donation Form or Receipt */}
        {!paymentSuccess ? (
          <div className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-xl font-bold text-gray-900 font-devanagari">
                {lang === 'hi' ? 'सहयोग राशि एवं दानकर्ता विवरण' : 'Contribution Amount & Donor Details'}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {lang === 'hi' ? 'आपका छोटा सा योगदान उत्तराखंड में जन-आंदोलन को नई गति प्रदान करेगा।' : 'Your contribution fuels the grassroots movement for Devbhoomi.'}
              </p>
            </div>

            <form onSubmit={handleProceedPayment} className="space-y-6">
              
              {/* Preset Amounts Grid */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block">
                  {t.chooseAmount}
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setAmount(amt); setCustomAmount(''); }}
                      className={`py-2.5 rounded-xl text-xs font-bold transition border ${
                        amount === amt && !customAmount
                          ? 'bg-[#0033A0] text-white border-[#0033A0] shadow'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400'
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>

                {/* Custom Amount Input */}
                <div className="pt-2">
                  <input
                    type="number"
                    min="10"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder={lang === 'hi' ? 'अथवा अन्य कोई राशि दर्ज करें (₹)' : 'Or enter custom amount (₹)'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Donor Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.fullName} *</label>
                  <input
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="उदा. अमित नौटियाल"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700">{t.panNumber} *</label>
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
                  <label className="text-xs font-bold text-gray-700">{t.mobileNumber} *</label>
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
                  <label className="text-xs font-bold text-gray-700">{t.emailAddress}</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amit@example.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Address */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">निवास का पता / शहर</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="शहर, राज्य, पिनकोड"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-[#0033A0] flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0" />
                <span>256-Bit SSL एन्क्रिप्टेड सुरक्षित गेटवे। दान की पुष्टि होते ही स्वचालित 80G रसीद जनरेट होगी।</span>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF671F] hover:bg-[#e0530a] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-xl transition flex items-center justify-center space-x-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>₹{finalAmount} {t.proceedToPay}</span>
              </button>
            </form>
          </div>
        ) : (
          /* Official 80G Donation Receipt View */
          <div className="max-w-2xl mx-auto space-y-6">
            <div 
              id="printable-receipt"
              ref={receiptRef}
              className="bg-white p-8 rounded-2xl shadow-xl border-2 border-gray-300 space-y-6 text-gray-800"
            >
              {/* Receipt Header */}
              <div className="border-b-2 border-gray-200 pb-4 flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded overflow-hidden flex flex-col border border-gray-300">
                    <div className="h-1/3 bg-[#0033A0]"></div>
                    <div className="h-1/3 bg-[#FF671F]"></div>
                    <div className="h-1/3 bg-[#046A38]"></div>
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-[#0033A0] font-devanagari">{partyInfo.name.hi}</h3>
                    <p className="text-[11px] text-gray-500 font-semibold">{partyInfo.name.en} • ECI RUPP</p>
                  </div>
                </div>

                <div className="text-right text-xs">
                  <span className="font-mono font-bold text-[#FF671F] block">{receiptData.receiptNo}</span>
                  <span className="text-gray-400 text-[10px]">दिनांक: {receiptData.date}</span>
                </div>
              </div>

              {/* Title */}
              <div className="text-center py-1">
                <span className="bg-green-100 text-[#046A38] text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider">
                  आधिकारिक सहयोग राशि रसीद (Official Donation Receipt)
                </span>
                <p className="text-[10px] text-gray-500 mt-1">आयकर अधिनियम 1961 की धारा 80GGC के तहत कर कटौती हेतु मान्य</p>
              </div>

              {/* Donor Details Table */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2 text-xs">
                <div className="flex justify-between border-b border-gray-200 pb-1.5">
                  <span className="text-gray-500">दानदाता का नाम (Donor Name):</span>
                  <strong className="text-gray-900">{receiptData.donorName}</strong>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1.5">
                  <span className="text-gray-500">पैन नंबर (PAN):</span>
                  <strong className="font-mono text-gray-900">{receiptData.pan}</strong>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1.5">
                  <span className="text-gray-500">मोबाइल नंबर:</span>
                  <span>{receiptData.mobile}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1.5">
                  <span className="text-gray-500">सहयोग राशि (Amount Contributed):</span>
                  <strong className="text-base text-[#046A38] font-black">₹{receiptData.amount}</strong>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-gray-500">भुगतान माध्यम (Mode):</span>
                  <span className="text-green-700 font-bold">UPI / NetBanking (सत्यापित)</span>
                </div>
              </div>

              {/* Signatures */}
              <div className="pt-4 flex justify-between items-end text-xs text-gray-600">
                <div>
                  <span className="block text-[10px] text-gray-400">मुख्यालय:</span>
                  <span className="text-[11px]">{partyInfo.headquarters.registered.hi}</span>
                </div>
                <div className="text-center">
                  <div className="font-script text-sm font-bold text-[#0033A0] italic">Sonia Sharma</div>
                  <span className="text-[10px] border-t border-gray-300 pt-0.5 block">राष्ट्रीय कोषाध्यक्ष / अधिकृत हस्ताक्षर</span>
                </div>
              </div>
            </div>

            {/* Receipt Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handlePrintReceipt}
                className="bg-[#0033A0] hover:bg-blue-800 text-white py-2.5 px-6 rounded-xl text-xs font-bold shadow flex items-center justify-center gap-2"
              >
                <Printer className="w-4 h-4 text-orange-300" />
                <span>रसीद प्रिंट / डाउनलोड करें (Print PDF)</span>
              </button>
              <button
                onClick={() => setPaymentSuccess(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-6 rounded-xl text-xs font-bold"
              >
                अन्य सहयोग करें
              </button>
            </div>
          </div>
        )}

        {/* Payment Simulation Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white max-w-sm w-full rounded-2xl p-6 shadow-2xl space-y-4 text-center border-2 border-orange-200 animate-fadeIn">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-xs font-bold text-gray-400 uppercase">सुरक्षित UPI भुगतान</span>
                <button onClick={() => setShowPaymentModal(false)} className="text-gray-400 hover:text-black">✕</button>
              </div>

              <div>
                <span className="text-xs text-gray-500 block">कुल सहयोग राशि</span>
                <span className="text-3xl font-black text-[#046A38]">₹{finalAmount}</span>
              </div>

              {/* Simulated UPI QR */}
              <div className="w-48 h-48 mx-auto bg-gray-50 border-2 border-gray-300 rounded-xl p-3 flex flex-col items-center justify-center shadow-inner">
                <QrCode className="w-36 h-36 text-gray-900" />
                <span className="text-[10px] text-gray-500 font-bold mt-1">Scan via GPay / PhonePe / Paytm</span>
              </div>

              <div className="text-xs text-gray-500">
                UPI VPA: <strong className="text-gray-800">jannirmanparty@sbi</strong>
              </div>

              <button
                onClick={handleConfirmPayment}
                className="w-full bg-[#046A38] hover:bg-[#03522b] text-white py-2.5 rounded-xl font-bold text-xs shadow-lg transition"
              >
                भुगतान पूर्ण हुआ (कन्फर्म करें)
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
