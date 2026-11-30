import React from 'react';
import HeroSlider from '../components/HeroSlider';
import BreakingTicker from '../components/BreakingTicker';
import QuickMembershipStrip from '../components/QuickMembershipStrip';
import UpdatesAnnouncementsSection from '../components/UpdatesAnnouncementsSection';
import IdeologyPillars from '../components/IdeologyPillars';
import LeadershipShowcase from '../components/LeadershipShowcase';
import DevelopmentTracker from '../components/DevelopmentTracker';
import LiveStreamBox from '../components/LiveStreamBox';
import SocialMediaWall from '../components/SocialMediaWall';
import { 
  FileText, 
  AlertCircle, 
  Image as ImageIcon, 
  HeartHandshake, 
  ArrowRight,
  Shield,
  Download
} from 'lucide-react';
import { partyInfo } from '../data/partyData';
import { translations } from '../data/translations';

export default function HomeView({ 
  lang, 
  setActiveTab, 
  openMembershipModal, 
  openDonationModal,
  onCompleteQuickJoin 
}) {
  const t = translations[lang];

  return (
    <div className="space-y-0">
      {/* 1. Dynamic Hero Slider */}
      <HeroSlider 
        lang={lang} 
        setActiveTab={setActiveTab} 
        openMembershipModal={openMembershipModal} 
        openDonationModal={openDonationModal} 
      />

      {/* 2. Breaking News & Press Ticker */}
      <BreakingTicker lang={lang} setActiveTab={setActiveTab} />

      {/* 3. Quick-Join Digital Membership Strip */}
      <QuickMembershipStrip lang={lang} onCompleteQuickJoin={onCompleteQuickJoin} />

      {/* 3.1 Live Updates & Official Announcements (Synced with Party Team CRM) */}
      <UpdatesAnnouncementsSection lang={lang} setActiveTab={setActiveTab} />

      {/* 4. Our Ideology & Core Pillars */}
      <IdeologyPillars lang={lang} setActiveTab={setActiveTab} />

      {/* 5. Leadership Spotlight */}
      <LeadershipShowcase lang={lang} setActiveTab={setActiveTab} />

      {/* 6. Impact & Development Tracker */}
      <DevelopmentTracker lang={lang} setActiveTab={setActiveTab} />

      {/* 7. Quick Portal Action Cards (Citizen Engagement Showcase) */}
      <section className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Jan Samvad Grievance Portal */}
            <div 
              onClick={() => setActiveTab('grievance')}
              className="bg-white p-6 rounded-2xl border-2 border-blue-100 hover:border-[#0033A0] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0033A0] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0033A0] transition-colors">
                  {lang === 'hi' ? 'जन संवाद एवं शिकायत निवारण' : 'Jan Samvad & Grievance Portal'}
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  {lang === 'hi' 
                    ? 'सड़क, पानी, बिजली, स्वास्थ्य या स्थानीय समस्या सीधे दर्ज करें। ट्रैकिंग टिकट नंबर पाएं और स्थिति ट्रैक करें।' 
                    : 'Submit civic problems with photos. Track resolution online with unique ticket IDs.'}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0033A0]">
                <span>{lang === 'hi' ? 'समस्या दर्ज करें ›' : 'Lodge Grievance ›'}</span>
                <span className="text-[10px] bg-blue-100 text-[#0033A0] px-2 py-0.5 rounded">24x7 सेवा</span>
              </div>
            </div>

            {/* Card 2: Create Supporter Poster Frame */}
            <div 
              onClick={() => setActiveTab('toolkit')}
              className="bg-white p-6 rounded-2xl border-2 border-orange-100 hover:border-[#FF671F] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#FF671F] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#FF671F] transition-colors">
                  {lang === 'hi' ? 'अपना समर्थक पोस्टर बनाएं' : 'Create Your Supporter Poster'}
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  {lang === 'hi' 
                    ? 'अपनी फोटो अपलोड करें और जन निर्माण पार्टी के आधिकारिक त्रिरंगा फ्रेम में अपना नाम लिखकर पोस्टर डाउनलोड करें।' 
                    : 'Upload your photo and generate custom Blue-Saffron-Green Jan Nirman Party posters for WhatsApp & social media.'}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#FF671F]">
                <span>{lang === 'hi' ? 'पोस्टर बनाएं ›' : 'Generate Poster ›'}</span>
                <span className="text-[10px] bg-orange-100 text-[#FF671F] px-2 py-0.5 rounded">1-Click HD</span>
              </div>
            </div>

            {/* Card 3: Download Party Constitution & Manifesto */}
            <div 
              onClick={() => setActiveTab('manifesto')}
              className="bg-white p-6 rounded-2xl border-2 border-green-100 hover:border-[#046A38] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-green-50 text-[#046A38] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#046A38] transition-colors">
                  {lang === 'hi' ? 'घोषणा पत्र एवं संविधान' : 'Manifesto & Constitution'}
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  {lang === 'hi' 
                    ? 'उत्तराखंड के विकास का 5-सूत्रीय रोडमैप, नीतिगत संकल्प और पार्टी का आधिकारिक संविधान हिंदी व अंग्रेजी में पढ़ें।' 
                    : 'Read the 5-point development roadmap and official party constitution registered with ECI.'}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#046A38]">
                <span>{lang === 'hi' ? 'दस्तावेज देखें ›' : 'Read Documents ›'}</span>
                <span className="text-[10px] bg-green-100 text-[#046A38] px-2 py-0.5 rounded">PDF Download</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Live Event & YouTube Stream Box */}
      <LiveStreamBox lang={lang} />

      {/* 9. Multimedia Gallery & Social Media Wall */}
      <SocialMediaWall lang={lang} setActiveTab={setActiveTab} />
    </div>
  );
}
