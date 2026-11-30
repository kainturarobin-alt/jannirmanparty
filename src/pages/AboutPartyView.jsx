import React, { useState } from 'react';
import { 
  History, 
  Flag, 
  Award, 
  BookOpen, 
  Download, 
  FileCheck, 
  CheckCircle2, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { partyInfo, leadership } from '../data/partyData';
import { translations } from '../data/translations';
import TricolorStripe from '../components/TricolorStripe';

export default function AboutPartyView({ lang }) {
  const [activeSection, setActiveSection] = useState('history');
  const t = translations[lang];

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Page Banner */}
        <div className="bg-gradient-to-r from-[#002270] via-[#0033A0] to-[#046A38] text-white p-8 sm:p-12 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-3 max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/15 px-3 py-1 rounded-full text-xs font-bold text-orange-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'पार्टी परिचय व इतिहास' : 'About Jan Nirman Party'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {partyInfo.name[lang]}
            </h1>
            <p className="text-sm sm:text-lg text-blue-100 font-medium">
              {partyInfo.motto[lang]}
            </p>
          </div>
        </div>

        {/* Navigation Tabs for About Page */}
        <div className="flex border-b border-gray-200 bg-white rounded-xl shadow-sm p-1.5 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveSection('history')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeSection === 'history' 
                ? 'bg-[#0033A0] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <History className="w-4 h-4" />
            <span>{t.aboutHistory}</span>
          </button>

          <button
            onClick={() => setActiveSection('flag-symbol')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeSection === 'flag-symbol' 
                ? 'bg-[#FF671F] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Flag className="w-4 h-4" />
            <span>{t.aboutFlagSymbol}</span>
          </button>

          <button
            onClick={() => setActiveSection('constitution')}
            className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition ${
              activeSection === 'constitution' 
                ? 'bg-[#046A38] text-white shadow' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t.aboutIdeology}</span>
          </button>
        </div>

        {/* Section 1: History & Genesis */}
        {activeSection === 'history' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-xs font-bold text-[#FF671F] uppercase tracking-wider">उत्पत्ति एवं पृष्ठभूमि</span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 font-devanagari mt-1">
                  {lang === 'hi' ? 'जन निर्माण पार्टी: देवभूमि के स्वाभिमान और नवनिर्माण की दास्तान' : 'Genesis of Jan Nirman Party: Resurgence of Devbhoomi'}
                </h2>
              </div>

              <div className="prose max-w-none text-gray-700 space-y-4 text-sm sm:text-base leading-relaxed">
                <p>
                  {lang === 'hi'
                    ? 'जन निर्माण पार्टी (Jan Nirman Party) का जन्म देवभूमि उत्तराखंड की माटी, पहाड़ों के कठिन संघर्ष और आम जनता के अधिकारों की रक्षा के लिए हुआ। पारंपरिक राजनीतिक दलों द्वारा दशकों तक पहाड़ की उपेक्षा, सरकारी भर्तियों में पेपर लीक धांधली, बेरोजगारी, पलायन और बुनियादी स्वास्थ्य-शिक्षा की बदहाली के खिलाफ यह एक संगठित जनांदोलन के रूप में उभरा।'
                    : 'Jan Nirman Party (JNP) was forged from the soil of Devbhoomi Uttarakhand and the resilience of its mountain communities. Rising against chronic neglect, youth paper leak scandals, distress migration, and hollow promises, it emerged as an authentic regional alternative.'}
                </p>

                <div className="p-4 bg-orange-50 border-l-4 border-[#FF671F] rounded-r-xl my-4 text-gray-800 font-medium">
                  "{lang === 'hi' 
                    ? 'हमारा स्पष्ट संकल्प है—सच्चा विकास वातानुकूलित कमरों से नहीं बल्कि पहाड़ों की पगडंडियों और गांवों की चौपालों से शुरू होता है। पहाड़ की जवानी और पहाड़ का पानी, दोनों पहाड़ों के काम आने चाहिए।' 
                    : 'Our unshakeable creed is that true nation-building starts not in air-conditioned offices but in village footpaths. Mountain youth and mountain waters must serve the mountains.'}"
                </div>

                {/* Landscape Spotlight: हमारा पहाड़, हमारा विकास */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 my-6 group">
                  <img 
                    src="/images/hamara-pahad-hamara-vikas.webp" 
                    alt="हमारा पहाड़, हमारा विकास - टिहरी गढ़वाल, उत्तराखंड" 
                    className="w-full h-64 sm:h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 text-white space-y-1">
                    <span className="bg-[#FF671F] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      {lang === 'hi' ? 'हमारा पहाड़, हमारा विकास' : 'Our Mountains, Our Progress'}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-black font-devanagari">
                      {lang === 'hi' ? 'पहाड़ की जवानी और पहाड़ का पानी, पहाड़ के काम आए' : 'Mountain Youth & Waters Must Serve the Hills'}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-200">
                      {lang === 'hi' 
                        ? 'टिहरी गढ़वाल से लेकर समस्त 13 जनपदों के जल, जंगल, जमीन व स्वाभिमान की रक्षा का संकल्प' 
                        : 'Protecting Devbhoomi Uttarakhand’s ecological heritage, waters, and youth employment.'}
                    </p>
                  </div>
                </div>

                <p>
                  {lang === 'hi'
                    ? 'पार्टी की राष्ट्रीय अध्यक्षा श्रीमती सोनिया शर्मा और खानपुर के पूर्व निर्दलीय विधायक श्री उमेश कुमार के नेतृत्व में इस दल ने उत्तराखंड के जनमानस में यह विश्वास जगाया कि राजनीति केवल सत्ता का खेल नहीं, बल्कि जनसेवा का पवित्र माध्यम है। खानपुर विधानसभा में किए गए ऐतिहासिक विकास कार्य—बाढ़ राहत, मुफ्त स्वास्थ्य शिविर, कन्या विवाह सहायता, गांव-गांव पक्की सड़कें और किसानों के हक की लड़ाई—पार्टी की कार्यशैली का जीवंत प्रमाण हैं।'
                    : 'Under the visionary leadership of National President Smt. Sonia Sharma and veteran investigative mass leader Shri Umesh Kumar, the party has established a track record of action: massive flood rescue, free statewide health camps, village paved roads, and unconditional farmer advocacy.'}
                </p>

                <p>
                  {lang === 'hi'
                    ? 'भारत निर्वाचन आयोग (ECI) के साथ पंजीकृत होकर जन निर्माण पार्टी आज उत्तराखंड के सभी 13 जिलों और 70 विधानसभा क्षेत्रों में बूथ स्तर तक अपना संगठन मजबूत कर चुकी है और आगामी विधानसभा चुनावों में भ्रष्टाचार-मुक्त, पारदर्शी एवं जन-केंद्रित शासन का विकल्प देने के लिए पूरी तरह तत्पर है।'
                    : 'Officially registered with the Election Commission of India (ECI), the party operates active booth and mandal committees across all 13 districts and 70 assembly constituencies of Uttarakhand.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="text-2xl font-black text-[#0033A0]">2024</div>
                  <div className="text-xs text-gray-700 font-semibold mt-1">
                    {lang === 'hi' ? 'पार्टी का गठन एवं ECI पंजीकरण' : 'Formation & ECI Registration'}
                  </div>
                </div>
                <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
                  <div className="text-2xl font-black text-[#FF671F]">1.85 Lakh+</div>
                  <div className="text-xs text-gray-700 font-semibold mt-1">
                    {lang === 'hi' ? 'सक्रिय पंजीकृत कार्यकर्ता' : 'Registered Karyakartas'}
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="text-2xl font-black text-[#046A38]">70 / 70</div>
                  <div className="text-xs text-gray-700 font-semibold mt-1">
                    {lang === 'hi' ? 'विधानसभा समन्वय समितियां' : 'Constituency Committees'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Flag & Symbol Guide */}
        {activeSection === 'flag-symbol' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-8">
              <div>
                <span className="text-xs font-bold text-[#0033A0] uppercase tracking-wider">दृष्टि एवं दर्शन</span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 font-devanagari mt-1">
                  {lang === 'hi' ? 'आधिकारिक त्रिरंगा ध्वज एवं चुनाव प्रतीक' : 'Official Tricolor Flag & Symbol Philosophy'}
                </h2>
              </div>

              {/* Flag Visual Representation */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* The Flag Box */}
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <div className="h-24 sm:h-28 bg-[#0033A0] flex items-center justify-between px-6 text-white font-bold text-sm">
                    <span>शीर्ष: गहरा आंबेडकर नीला (#0033A0)</span>
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded">सामाजिक न्याय</span>
                  </div>
                  <div className="h-24 sm:h-28 bg-[#FF671F] flex items-center justify-between px-6 text-white font-bold text-sm">
                    <span>मध्य: जीवंत केसरिया (#FF671F)</span>
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded">साहस व त्याग</span>
                  </div>
                  <div className="h-24 sm:h-28 bg-[#046A38] flex items-center justify-between px-6 text-white font-bold text-sm">
                    <span>तल: गहरा पन्ना हरा (#046A38)</span>
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded">प्रकृति व समृद्धि</span>
                  </div>
                </div>

                {/* The Philosophy Explanation */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 font-devanagari">
                    {lang === 'hi' ? 'त्रिरंग की त्रि-आयामी विचारधारा:' : 'The Tri-Fold Philosophy of the Flag:'}
                  </h3>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-xl border-l-4 border-[#0033A0]">
                      <div className="w-4 h-4 rounded-full bg-[#0033A0] shrink-0 mt-0.5"></div>
                      <div>
                        <strong className="text-[#0033A0] block">1. गहरा आंबेडकर नीला (Top - Ambedkar Blue):</strong>
                        <span>बाबा साहब डॉ. भीमराव आंबेडकर के संवैधानिक समानता, सामाजिक न्याय और वंचितों के अधिकारों की सुरक्षा का प्रतीक।</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-xl border-l-4 border-[#FF671F]">
                      <div className="w-4 h-4 rounded-full bg-[#FF671F] shrink-0 mt-0.5"></div>
                      <div>
                        <strong className="text-[#FF671F] block">2. जीवंत केसरिया (Middle - Saffron):</strong>
                        <span>देवभूमि उत्तराखंड के सांस्कृतिक गौरव, त्याग, वीरता और युवाओं की असीम ऊर्जा का प्रतीक।</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-xl border-l-4 border-[#046A38]">
                      <div className="w-4 h-4 rounded-full bg-[#046A38] shrink-0 mt-0.5"></div>
                      <div>
                        <strong className="text-[#046A38] block">3. गहरा पन्ना हरा (Bottom - Emerald Green):</strong>
                        <span>हिमालयी पर्यावरण का संरक्षण, तराई-पहाड़ के किसानों की खुशहाली और सर्वधर्म समभाव का प्रतीक।</span>
                      </div>
                    </div>
                  </div>

                  {/* Download Vector Flag Button */}
                  <div className="pt-2">
                    <button
                      onClick={() => alert(lang === 'hi' ? 'आधिकारिक त्रिरंगा फ्लैग SVG डाउनलोड शुरू हो गया।' : 'Downloading official flag SVG...')}
                      className="inline-flex items-center space-x-2 bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow"
                    >
                      <Download className="w-4 h-4 text-orange-400" />
                      <span>{lang === 'hi' ? 'आधिकारिक फ्लैग वेक्टर (SVG/PNG) डाउनलोड करें' : 'Download Official Vector Flag'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Constitution & Ideology */}
        {activeSection === 'constitution' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-[#046A38] uppercase tracking-wider">संवैधानिक दस्तावेज</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-gray-900 font-devanagari mt-1">
                    {lang === 'hi' ? 'पार्टी का संविधान एवं नियम पुस्तिका' : 'Party Constitution & Code of Conduct'}
                  </h2>
                </div>

                <button
                  onClick={() => alert(lang === 'hi' ? 'जन निर्माण पार्टी आधिकारिक संविधान PDF डाउनलोड हो रहा है...' : 'Downloading Party Constitution PDF...')}
                  className="inline-flex items-center space-x-2 bg-[#046A38] hover:bg-[#03522b] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition shadow"
                >
                  <Download className="w-4 h-4 text-yellow-300" />
                  <span>{lang === 'hi' ? 'संविधान PDF (हिंदी/English)' : 'Download Constitution PDF'}</span>
                </button>
              </div>

              {/* Constitution Chapters */}
              <div className="space-y-4">
                <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-[#0033A0] text-base mb-1">
                    {lang === 'hi' ? 'अध्याय 1: नाम, उद्देश्य एवं कार्यक्षेत्र' : 'Chapter 1: Name, Objectives & Jurisdiction'}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    पार्टी का नाम "जन निर्माण पार्टी" (Jan Nirman Party) होगा। इसका मुख्यालय देहरादून, उत्तराखंड में रहेगा। पार्टी भारत के संविधान के प्रति सच्ची निष्ठा और आस्था रखेगी और समाजवाद, पंथनिरपेक्षता तथा लोकतंत्र के सिद्धांतों को अक्षुण्ण बनाए रखेगी।
                  </p>
                </div>

                <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-[#FF671F] text-base mb-1">
                    {lang === 'hi' ? 'अध्याय 2: सदस्यता के नियम एवं पात्रता' : 'Chapter 2: Membership Rules & Eligibility'}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    भारत का कोई भी नागरिक जिसकी आयु 18 वर्ष या उससे अधिक हो, जो पार्टी की नीतियों, संविधान और त्रिरंगा ध्वज में विश्वास रखता हो, प्राथमिक सदस्य बन सकता है। किसी भी प्रकार के साम्प्रदायिक या आपराधिक कृत्यों में संलिप्त व्यक्ति सदस्यता का पात्र नहीं होगा।
                  </p>
                </div>

                <div className="p-5 bg-gray-50 rounded-xl border border-gray-200">
                  <h3 className="font-bold text-[#046A38] text-base mb-1">
                    {lang === 'hi' ? 'अध्याय 3: संगठनात्मक ढांचा (बूथ से केंद्रीय समिति तक)' : 'Chapter 3: Organizational Hierarchy'}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    पार्टी का संगठन प्राथमिक रूप से बूथ समिति, ग्राम/वार्ड समिति, मंडल समिति, विधानसभा क्षेत्र समिति, जिला कार्यकारिणी, प्रदेश कार्यकारिणी एवं राष्ट्रीय परिषद से मिलकर बनेगा। प्रत्येक समिति में महिलाओं एवं वंचित वर्गों को पर्याप्त प्रतिनिधित्व अनिवार्य होगा।
                  </p>
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-xs text-green-900">
                <FileCheck className="w-6 h-6 text-[#046A38] shrink-0" />
                <span>
                  जन निर्माण पार्टी का संविधान भारत के जन प्रतिनिधित्व कानून, 1951 (Representation of the People Act, 1951) की धारा 29A के सभी विधिक प्रावधानों के अनुरूप तैयार एवं निर्वाचन आयोग द्वारा अनुमोदित है।
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
