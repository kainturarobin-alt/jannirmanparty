import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Send, 
  ShieldCheck, 
  ExternalLink, 
  Heart, 
  CheckCircle2,
  MessageCircle
} from 'lucide-react';
import { partyInfo, uttarakhandDistricts } from '../data/partyData';
import { translations } from '../data/translations';
import TricolorStripe from './TricolorStripe';
import { FacebookIcon, XIcon, InstagramIcon, YouTubeIcon } from './SocialIcons';

export default function Footer({ lang, setActiveTab, openDonationModal, openMembershipModal }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const t = translations[lang];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  const handleNav = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#02381e] text-white pt-2 relative overflow-hidden">
      {/* Tricolor Ribbon on Top of Footer */}
      <TricolorStripe className="h-2" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Party Overview & Tricolor Emblem */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNav('home')}>
              <div className="w-10 h-10 rounded-md overflow-hidden flex flex-col shadow-md">
                <div className="h-1/3 bg-[#0033A0]"></div>
                <div className="h-1/3 bg-[#FF671F] flex items-center justify-center">
                  <span className="text-[9px] font-black text-white">JNP</span>
                </div>
                <div className="h-1/3 bg-[#046A38]"></div>
              </div>
              <div>
                <h3 className="text-xl font-black text-white font-devanagari">{partyInfo.name.hi}</h3>
                <p className="text-xs text-orange-300 font-semibold">{partyInfo.name.en}</p>
              </div>
            </div>

            <p className="text-xs text-gray-200 leading-relaxed">
              {partyInfo.motto[lang]}
            </p>
            <p className="text-xs text-gray-300">
              {t.footerAbout}
            </p>

            {/* Social handles with Real Brand SVGs */}
            <div className="pt-2 flex items-center space-x-3 text-sm">
              <a href={partyInfo.socialLinks.facebook} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow hover:opacity-90 transition" title="Facebook">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href={partyInfo.socialLinks.twitter} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shadow hover:opacity-90 transition" title="X (Twitter)">
                <XIcon className="w-3.5 h-3.5" />
              </a>
              <a href={partyInfo.socialLinks.instagram} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow hover:opacity-90 transition" title="Instagram">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href={partyInfo.socialLinks.youtube} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shadow hover:opacity-90 transition" title="YouTube">
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a href={partyInfo.socialLinks.whatsappGroup} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow hover:opacity-90 transition" title="WhatsApp Channel">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Official State Headquarters & Khanpur Camp Office */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400 border-b border-green-800 pb-2">
              {t.registeredHQ}
            </h4>
            
            <div className="space-y-3 text-xs text-gray-200">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#FF671F] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-semibold">{lang === 'hi' ? 'देहरादून मुख्य कार्यालय' : 'Dehradun State HQ'}:</strong>
                  <span>{partyInfo.headquarters.registered[lang]}</span>
                  <a 
                    href="https://maps.google.com/?q=Old+Survey+Road+Dehradun+Uttarakhand" 
                    target="_blank" 
                    rel="noreferrer"
                    className="block text-orange-300 hover:underline mt-0.5 text-[11px]"
                  >
                    Google Maps पर देखें ›
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-2 pt-2 border-t border-green-900/60">
                <MapPin className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-semibold">{t.khanpurOffice}:</strong>
                  <span>{partyInfo.headquarters.khanpurCamp[lang]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Quick Portals & Citizen Engagement */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400 border-b border-green-800 pb-2">
              {t.navEngagement} & {t.quickLinks}
            </h4>

            <ul className="space-y-2 text-xs text-gray-200">
              <li>
                <button onClick={() => handleNav('membership')} className="hover:text-orange-300 transition flex items-center gap-1.5">
                  <span className="text-[#FF671F] font-bold">›</span> {t.engagementCard}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('grievance')} className="hover:text-orange-300 transition flex items-center gap-1.5">
                  <span className="text-[#FF671F] font-bold">›</span> {t.engagementGrievance}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('manifesto')} className="hover:text-orange-300 transition flex items-center gap-1.5">
                  <span className="text-[#FF671F] font-bold">›</span> {t.navManifesto}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('leadership')} className="hover:text-orange-300 transition flex items-center gap-1.5">
                  <span className="text-[#FF671F] font-bold">›</span> {t.leadershipDistricts}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('work')} className="hover:text-orange-300 transition flex items-center gap-1.5">
                  <span className="text-[#FF671F] font-bold">›</span> {t.workKhanpur}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('toolkit')} className="hover:text-orange-300 transition flex items-center gap-1.5">
                  <span className="text-[#FF671F] font-bold">›</span> {t.engagementPoster}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('admin')} className="text-yellow-300 hover:underline flex items-center gap-1.5 font-bold">
                  <span className="text-[#FF671F] font-bold">›</span> {t.adminCMS}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Direct Helplines */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400 border-b border-green-800 pb-2">
              {lang === 'hi' ? 'सूचना एवं संपर्क' : 'Newsletter & Contact'}
            </h4>

            <div className="space-y-2 text-xs text-gray-200">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#FF671F]" />
                <span>{partyInfo.contacts.helpline} / {partyInfo.contacts.tollFree}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-green-400" />
                <span>{partyInfo.contacts.email}</span>
              </div>
            </div>

            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
              <label className="block text-[11px] text-gray-300">
                {lang === 'hi' ? 'ताजा प्रेस विज्ञप्ति व सूचनाएं पाएं:' : 'Get daily official press updates:'}
              </label>
              <div className="flex">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="name@email.com"
                  required
                  className="bg-black/30 border border-green-700 text-white placeholder-gray-400 text-xs px-3 py-2 rounded-l-md w-full focus:outline-none focus:border-orange-400"
                />
                <button
                  type="submit"
                  className="bg-[#FF671F] hover:bg-[#e0530a] text-white px-3 py-2 rounded-r-md text-xs font-bold transition flex items-center justify-center shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-green-300 flex items-center gap-1 mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'धन्यवाद! आप सफलतापूर्वक पंजीकृत हो गए हैं।' : 'Thank you for subscribing!'}</span>
                </p>
              )}
            </form>

            {/* EC Compliance Badge */}
            <div className="p-2.5 rounded bg-[#0033A0]/40 border border-blue-600/40 text-[11px] text-blue-200 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-orange-300 shrink-0" />
              <span>ECI Registered Un-recognized Political Party (RUPP), Uttarakhand</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Policies */}
        <div className="pt-8 border-t border-green-900 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-4">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {partyInfo.name.hi} ({partyInfo.name.en}). {t.allRightsReserved}
          </p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-white cursor-pointer">{t.legalPolicy}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
