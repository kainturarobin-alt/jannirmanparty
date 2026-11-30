import React, { useState, useRef, useEffect } from 'react';
import { 
  Download, 
  Upload, 
  Share2, 
  Sparkles, 
  Music, 
  Image as ImageIcon, 
  Video, 
  Smartphone,
  CheckCircle2,
  Paintbrush
} from 'lucide-react';
import { campaignToolkitItems, partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

export default function CampaignToolkitView({ lang }) {
  const [supporterName, setSupporterName] = useState('रोहित नेगी');
  const [supporterArea, setSupporterArea] = useState('खानपुर (हरिद्वार)');
  const [supporterPhoto, setSupporterPhoto] = useState('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400');
  const [posterSlogan, setPosterSlogan] = useState('जन परिवर्तन से जन निर्माण');
  
  const canvasRef = useRef(null);
  const t = translations[lang];

  // Draw the custom poster onto HTML5 Canvas
  const drawPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = 600;
    const height = 750;

    canvas.width = width;
    canvas.height = height;

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#001E5A');
    bgGrad.addColorStop(0.5, '#0033A0');
    bgGrad.addColorStop(1, '#02381E');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Top Tricolor Border Stripe
    ctx.fillStyle = '#0033A0';
    ctx.fillRect(0, 0, width / 3, 12);
    ctx.fillStyle = '#FF671F';
    ctx.fillRect(width / 3, 0, width / 3, 12);
    ctx.fillStyle = '#046A38';
    ctx.fillRect((width / 3) * 2, 0, width / 3, 12);

    // 3. Header text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('जन निर्माण पार्टी (देवभूमि उत्तराखंड)', width / 2, 50);

    ctx.fillStyle = '#FFB380';
    ctx.font = '14px sans-serif';
    ctx.fillText('JAN NIRMAN PARTY - OFFICIAL CAMPAIGN', width / 2, 75);

    // 4. Slogan Banner
    ctx.fillStyle = '#FF671F';
    ctx.roundRect ? ctx.roundRect(40, 95, width - 80, 50, 12) : ctx.fillRect(40, 95, width - 80, 50);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px "Noto Sans Devanagari", sans-serif';
    ctx.fillText(posterSlogan, width / 2, 128);

    // 5. Draw Supporter Photo inside Circular Ring
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = supporterPhoto;
    img.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(width / 2, 280, 110, 0, Math.PI * 2, true);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, (width / 2) - 110, 170, 220, 220);
      ctx.restore();

      // Tricolor ring around circle
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#FF671F';
      ctx.beginPath();
      ctx.arc(width / 2, 280, 114, 0, Math.PI * 2);
      ctx.stroke();

      // Supporter Name Box
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 26px "Noto Sans Devanagari", sans-serif';
      ctx.fillText(supporterName, width / 2, 440);

      ctx.fillStyle = '#7EE787';
      ctx.font = 'bold 16px "Noto Sans Devanagari", sans-serif';
      ctx.fillText(`समर्थक: ${supporterArea}`, width / 2, 470);

      // Quote Box
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(50, 510, width - 100, 90);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '15px "Noto Sans Devanagari", sans-serif';
      ctx.fillText('“पहाड़ की जवानी और पहाड़ का पानी, पहाड़ के काम आए।', width / 2, 545);
      ctx.fillText('समानता, सामाजिक न्याय और भ्रष्टाचार-मुक्त शासन।”', width / 2, 575);

      // Bottom Footer Bar
      ctx.fillStyle = '#046A38';
      ctx.fillRect(0, height - 70, width, 70);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('वेबसाइट: jannirmanparty.org | हेल्पलाइन: +91 74550 55555', width / 2, height - 30);
    };
  };

  useEffect(() => {
    drawPoster();
  }, [supporterName, supporterArea, supporterPhoto, posterSlogan]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSupporterPhoto(url);
    }
  };

  const handleDownloadPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      confetti({ particleCount: 60, spread: 50 });
    } catch (e) {}
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `JanNirmanParty_Poster_${supporterName.replace(/\s+/g, '_')}.png`;
    a.click();
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `मैंने जन निर्माण पार्टी का आधिकारिक समर्थक पोस्टर बनाया है! आप भी अपना पोस्टर बनाएं: https://jannirmanparty.org`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#FF671F] via-orange-600 to-[#0033A0] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white">
              <Paintbrush className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'डिजिटल प्रचार सामग्री व पोस्टर मेकर' : 'Campaign Toolkit & Poster Generator'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {lang === 'hi' ? 'अपना समर्थक पोस्टर बनाएं' : 'Create Your Supporter Poster'}
            </h1>
            <p className="text-sm sm:text-base text-orange-100">
              {lang === 'hi' 
                ? 'अपनी फोटो अपलोड करें और जन निर्माण पार्टी के त्रिरंगा फ्रेम में अपना नाम अंकित कर 1-क्लिक में HD पोस्टर डाउनलोड करें।' 
                : 'Personalize and download your official Jan Nirman Party supporter poster in high definition.'}
            </p>
          </div>
        </div>

        {/* Poster Generator Studio */}
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Controls: 5 cols */}
            <div className="lg:col-span-5 space-y-5">
              <div className="border-b border-gray-100 pb-3">
                <span className="text-xs font-bold text-[#FF671F] uppercase">कस्टमाइजेशन टूल</span>
                <h3 className="text-lg font-bold text-gray-900 font-devanagari mt-0.5">
                  पोस्टर में अपनी जानकारी भरें
                </h3>
              </div>

              {/* Photo Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">अपनी फोटो चुनें</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="w-full text-xs text-gray-500 file:mr-2 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-[#0033A0] file:text-white file:font-semibold hover:file:bg-blue-800"
                />
              </div>

              {/* Supporter Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">आपका नाम (Poster Name)</label>
                <input
                  type="text"
                  value={supporterName}
                  onChange={(e) => setSupporterName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
              </div>

              {/* Area / Constituency */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">विधानसभा / क्षेत्र का नाम</label>
                <input
                  type="text"
                  value={supporterArea}
                  onChange={(e) => setSupporterArea(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
              </div>

              {/* Slogan */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">नारा / स्लोगन चुनें</label>
                <select
                  value={posterSlogan}
                  onChange={(e) => setPosterSlogan(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                >
                  <option value="जन परिवर्तन से जन निर्माण">जन परिवर्तन से जन निर्माण</option>
                  <option value="हमारा पहाड़, हमारा विकास">हमारा पहाड़, हमारा विकास</option>
                  <option value="समानता, स्वाभिमान व सामाजिक न्याय">समानता, स्वाभिमान व सामाजिक न्याय</option>
                  <option value="पहाड़ की जवानी पहाड़ के काम आए">पहाड़ की जवानी पहाड़ के काम आए</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={handleDownloadPoster}
                  className="w-full bg-[#046A38] hover:bg-[#03522b] text-white py-3 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4 text-yellow-300" />
                  <span>HD पोस्टर डाउनलोड करें (PNG)</span>
                </button>

                <button
                  onClick={handleShareWhatsApp}
                  className="w-full bg-[#0033A0] hover:bg-blue-800 text-white py-2.5 rounded-xl font-bold text-xs shadow transition flex items-center justify-center space-x-2"
                >
                  <Share2 className="w-4 h-4 text-orange-300" />
                  <span>WhatsApp पर शेयर करें</span>
                </button>
              </div>
            </div>

            {/* Right Canvas Preview: 7 cols */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center bg-gray-100 p-6 rounded-2xl border border-gray-200">
              <span className="text-xs font-bold text-gray-400 uppercase mb-3">लाइव पोस्टर प्रीव्यू (Canvas Render)</span>
              <div className="max-w-xs sm:max-w-sm shadow-2xl rounded-xl overflow-hidden border-4 border-white">
                <canvas ref={canvasRef} className="w-full h-auto block" />
              </div>
            </div>

          </div>
        </div>

        {/* Ready-to-Download Campaign Toolkit Assets */}
        <div className="space-y-6">
          <div className="border-b border-gray-200 pb-3">
            <h2 className="text-2xl font-black text-gray-900 font-devanagari">
              {lang === 'hi' ? 'आधिकारिक प्रचार सामग्री डाउनलोड' : 'Ready Campaign Assets'}
            </h2>
            <p className="text-xs text-gray-500">
              {lang === 'hi' ? 'सोशल मीडिया व जमीनी प्रचार हेतु तैयार हाई-रेजोल्यूशन सामग्री' : 'High quality assets for print and digital outreach'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaignToolkitItems.map((item) => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF671F] flex items-center justify-center mb-3">
                    {item.category === 'Audio' ? <Music className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm font-devanagari">{item.title[lang]}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.desc[lang]}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 font-semibold">{item.format} • {item.size}</span>
                  <a
                    href={item.downloadUrl || '#'}
                    download
                    className="p-2 rounded-lg bg-gray-100 hover:bg-[#0033A0] hover:text-white transition flex items-center justify-center text-gray-700"
                    title="Download Asset"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
