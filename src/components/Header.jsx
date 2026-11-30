import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  Globe, 
  UserCheck, 
  Shield, 
  Menu, 
  X, 
  ChevronDown, 
  HeartHandshake, 
  UserPlus, 
  LogOut
} from 'lucide-react';
import { partyInfo } from '../data/partyData';
import { translations } from '../data/translations';
import TricolorStripe from './TricolorStripe';
import { FacebookIcon, XIcon, InstagramIcon, YouTubeIcon } from './SocialIcons';

export default function Header({ 
  lang, 
  setLang, 
  activeTab, 
  setActiveTab, 
  openDonationModal, 
  openMembershipModal,
  openLoginModal,
  currentUser,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const t = translations[lang];

  const handleNav = (tabId, sectionId = null) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', label: t.navHome },
    {
      id: 'about',
      label: t.navAbout,
      children: [
        { id: 'about', label: t.aboutHistory, sectionId: 'history' },
        { id: 'about', label: t.aboutFlagSymbol, sectionId: 'flag-symbol' },
        { id: 'about', label: t.aboutIdeology, sectionId: 'ideology' }
      ]
    },
    {
      id: 'leadership',
      label: t.navLeadership,
      children: [
        { id: 'leadership', label: t.leadershipExec, sectionId: 'executive' },
        { id: 'leadership', label: t.leadershipDistricts, sectionId: 'districts' },
        { id: 'leadership', label: t.leadershipWings, sectionId: 'wings' }
      ]
    },
    { id: 'manifesto', label: t.navManifesto },
    {
      id: 'work',
      label: t.navWork,
      children: [
        { id: 'work', label: t.workKhanpur, sectionId: 'khanpur' },
        { id: 'work', label: t.workRelief, sectionId: 'relief' }
      ]
    },
    {
      id: 'media',
      label: t.navMedia,
      children: [
        { id: 'home', label: lang === 'hi' ? 'ताजा घोषणाएं' : 'Announcements', sectionId: 'updates' },
        { id: 'media', label: t.mediaPress, sectionId: 'press' },
        { id: 'media', label: t.mediaGallery, sectionId: 'gallery' },
        { id: 'toolkit', label: t.mediaToolkit }
      ]
    },
    {
      id: 'engagement',
      label: t.navEngagement,
      children: [
        { id: 'membership', label: t.engagementCard },
        { id: 'grievance', label: t.engagementGrievance },
        { id: 'toolkit', label: t.engagementPoster }
      ]
    },
    { id: 'contact', label: t.navContact }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md w-full max-w-full">
      {/* 1. Top Utility Bar in Ambedkar Blue (#0033A0) */}
      <div className="bg-[#0033A0] text-white text-xs py-1.5 px-3 sm:px-6 border-b border-blue-900 w-full">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          
          {/* Left: Official Helplines & WhatsApp */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <a 
              href={`tel:${partyInfo.contacts.helpline}`} 
              className="flex items-center space-x-1.5 hover:text-orange-300 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF671F] shrink-0" />
              <span>{t.helpline}: <strong>{partyInfo.contacts.helpline}</strong></span>
            </a>
            <span className="hidden sm:inline text-blue-300">|</span>
            <a 
              href={`https://wa.me/${partyInfo.contacts.whatsapp.replace(/\D/g,'')}?text=नमस्ते%20जन%20निर्माण%20पार्टी`} 
              target="_blank" 
              rel="noreferrer" 
              className="hidden md:flex items-center space-x-1.5 hover:text-green-300 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
              <span>WhatsApp: <strong>{partyInfo.contacts.whatsapp}</strong></span>
            </a>
          </div>

          {/* Right: Official Social Media SVGs, Language Switcher & Karyakarta / Admin Login */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* Real Brand Vector SVGs */}
            <div className="hidden xl:flex items-center space-x-1.5 text-white">
              <a 
                href={partyInfo.socialLinks.facebook} 
                target="_blank" 
                rel="noreferrer" 
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-[#1877F2] hover:text-white flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a 
                href={partyInfo.socialLinks.twitter} 
                target="_blank" 
                rel="noreferrer" 
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-black hover:text-white flex items-center justify-center transition-colors"
                title="X (Twitter)"
              >
                <XIcon className="w-3 h-3" />
              </a>
              <a 
                href={partyInfo.socialLinks.instagram} 
                target="_blank" 
                rel="noreferrer" 
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a 
                href={partyInfo.socialLinks.youtube} 
                target="_blank" 
                rel="noreferrer" 
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors"
                title="YouTube"
              >
                <YouTubeIcon className="w-3.5 h-3.5" />
              </a>
            </div>

            <span className="hidden xl:inline text-blue-300">|</span>

            {/* Language Switcher Button */}
            <button
              onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
              className="flex items-center space-x-1.5 bg-white/15 hover:bg-white/25 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded transition border border-white/20 font-semibold shrink-0"
              title="Toggle Language / भाषा बदलें"
            >
              <Globe className="w-3.5 h-3.5 text-[#FF671F] shrink-0" />
              <span>{t.languageName}</span>
            </button>

            {/* Logged in User Badge OR Karyakarta Login */}
            {currentUser ? (
              <div className="flex items-center space-x-1 bg-green-900/60 text-green-200 border border-green-500/40 px-2.5 py-0.5 rounded text-xs shrink-0">
                <span className="w-2 h-2 rounded-full bg-green-400 shrink-0"></span>
                <span className="font-bold truncate max-w-[120px]">{currentUser.name} ({currentUser.role})</span>
                <button 
                  onClick={onLogout}
                  className="ml-1 text-orange-300 hover:text-white p-0.5"
                  title="लॉगआउट करें"
                >
                  <LogOut className="w-3 h-3 shrink-0" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => openLoginModal('karyakarta')}
                className="flex items-center space-x-1 bg-gradient-to-r from-blue-700 to-blue-800 hover:from-blue-600 hover:to-blue-700 text-white px-2 py-0.5 sm:px-2.5 sm:py-1 rounded border border-blue-400/40 font-medium transition shrink-0 whitespace-nowrap"
              >
                <UserCheck className="w-3.5 h-3.5 text-orange-300 shrink-0" />
                <span>{t.karyakartaLogin}</span>
              </button>
            )}

            {/* Party CRM & IT Cell CMS */}
            <button
              onClick={() => handleNav('admin')}
              className="hidden sm:flex items-center space-x-1.5 bg-gradient-to-r from-[#046A38] to-[#03522b] hover:from-[#03522b] hover:to-[#023e20] text-white px-2.5 py-1 rounded-md font-bold transition shrink-0 whitespace-nowrap shadow-sm border border-emerald-400/30"
              title="Party CRM, Karyakarta & CMS Management Console"
            >
              <Shield className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
              <span>{lang === 'hi' ? 'पार्टी CRM एवं CMS' : 'Party CRM & CMS'}</span>
              <span className="text-[10px] bg-yellow-400 text-slate-950 font-black px-1.5 py-0.2 rounded-full">CRM</span>
            </button>
          </div>

        </div>
      </div>

      {/* Tricolor Ribbon on top of Main Header */}
      <TricolorStripe className="h-1" />

      {/* 2. Main Mega-Header - Crisp, Proportionate, and Guaranteed to Fit */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4 w-full">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNav('home')} 
          className="flex items-center space-x-2 sm:space-x-2.5 cursor-pointer group select-none shrink-0"
        >
          {/* Official Flag & Emblem Badge */}
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-lg overflow-hidden shadow-md border border-gray-200 flex flex-col justify-between shrink-0 group-hover:scale-105 transition-transform">
            <div className="h-1/3 bg-[#0033A0]"></div>
            <div className="h-1/3 bg-[#FF671F] flex items-center justify-center">
              <span className="text-[8px] sm:text-[9px] font-black text-white tracking-widest">JNP</span>
            </div>
            <div className="h-1/3 bg-[#046A38]"></div>
          </div>

          <div className="leading-tight shrink-0">
            <div className="text-base sm:text-xl font-black text-[#0033A0] tracking-tight group-hover:text-blue-800 transition-colors font-devanagari whitespace-nowrap">
              {partyInfo.name.hi}
            </div>
            <div className="flex items-center gap-1 text-[9px] sm:text-[11px] text-gray-500 font-semibold uppercase tracking-wider whitespace-nowrap">
              <span>{partyInfo.name.en}</span>
              <span className="text-[#FF671F] font-bold">•</span>
              <span className="text-[#046A38] font-bold">उत्तराखंड</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links - Shown on xl+ screens (>= 1280px) */}
        <nav className="hidden xl:flex items-center space-x-0.5 2xl:space-x-1.5 text-xs 2xl:text-sm font-semibold text-gray-700 whitespace-nowrap">
          {navItems.map((item) => (
            <div 
              key={item.id} 
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.id)}
              onMouseLeave={() => item.children && setActiveDropdown(null)}
            >
              <button
                onClick={() => !item.children && handleNav(item.id)}
                className={`px-1.5 2xl:px-2.5 py-1.5 rounded-md flex items-center gap-0.5 transition-all ${
                  activeTab === item.id 
                    ? 'text-[#0033A0] font-black border-b-2 border-[#FF671F]' 
                    : 'hover:text-[#0033A0] text-gray-700'
                }`}
              >
                <span>{item.label}</span>
                {item.children && (
                  <ChevronDown className="w-3 h-3 text-gray-400 group-hover:rotate-180 transition-transform shrink-0" />
                )}
              </button>

              {/* Dropdown Menu */}
              {item.children && activeDropdown === item.id && (
                <div 
                  className="absolute top-full left-0 mt-0.5 w-60 bg-white rounded-xl shadow-2xl border border-gray-200 py-1.5 z-[100] animate-fadeIn"
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <div className="h-1 bg-gradient-to-r from-[#0033A0] via-[#FF671F] to-[#046A38] -mt-1.5 mb-1 rounded-t-xl"></div>
                  {item.children.map((child, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNav(child.id, child.sectionId);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-[#0033A0] transition-colors flex items-center justify-between border-b border-gray-50 last:border-none"
                    >
                      <span>{child.label}</span>
                      <span className="text-[#FF671F] font-bold text-xs">›</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Action CTAs: Perfectly Proportioned & Contained */}
        <div className="hidden sm:flex items-center space-x-1.5 sm:space-x-2 shrink-0">
          {/* Join Party CTA */}
          <button
            onClick={openMembershipModal}
            className="flex items-center space-x-1 sm:space-x-1.5 bg-[#FF671F] hover:bg-[#e0530a] text-white px-2.5 sm:px-3.5 py-1.5 rounded-full font-bold text-xs shadow-md hover:shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
          >
            <UserPlus className="w-3.5 h-3.5 shrink-0" />
            <span>{t.joinPartyCTA}</span>
          </button>

          {/* Donate CTA */}
          <button
            onClick={openDonationModal}
            className="flex items-center space-x-1 sm:space-x-1.5 bg-[#046A38] hover:bg-[#03522b] text-white px-2.5 sm:px-3.5 py-1.5 rounded-full font-bold text-xs shadow-md hover:shadow-green-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
            <span>{t.donateCTA}</span>
          </button>
        </div>

        {/* Mobile & Tablet Hamburger Button (< 1280px) */}
        <div className="flex items-center space-x-2 xl:hidden shrink-0">
          <button
            onClick={openMembershipModal}
            className="bg-[#FF671F] text-white px-2.5 py-1.5 rounded-full text-xs font-bold sm:hidden shrink-0"
          >
            {t.joinPartyCTA}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg text-gray-700 hover:text-[#0033A0] hover:bg-gray-100 transition shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-gray-200 px-4 pt-3 pb-6 space-y-2 shadow-2xl max-h-[85vh] overflow-y-auto animate-fadeIn">
          {/* Quick CTAs in Mobile */}
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-gray-100">
            <button
              onClick={() => { openMembershipModal(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center space-x-1.5 bg-[#FF671F] text-white py-2.5 rounded-lg font-bold text-xs shadow"
            >
              <UserPlus className="w-4 h-4" />
              <span>{t.joinPartyCTA}</span>
            </button>
            <button
              onClick={() => { openDonationModal(); setMobileMenuOpen(false); }}
              className="flex items-center justify-center space-x-1.5 bg-[#046A38] text-white py-2.5 rounded-lg font-bold text-xs shadow"
            >
              <HeartHandshake className="w-4 h-4 text-yellow-300" />
              <span>{t.donateCTA}</span>
            </button>
          </div>

          {navItems.map((item) => (
            <div key={item.id} className="py-1">
              <button
                onClick={() => handleNav(item.id)}
                className={`w-full text-left py-2 px-3 rounded-lg font-bold text-sm flex items-center justify-between ${
                  activeTab === item.id ? 'bg-blue-50 text-[#0033A0]' : 'text-gray-800'
                }`}
              >
                <span>{item.label}</span>
                {item.children && <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              
              {item.children && (
                <div className="pl-4 space-y-1 mt-1 border-l-2 border-orange-200 ml-3">
                  {item.children.map((child, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleNav(child.id, child.sectionId)}
                      className="w-full text-left py-1.5 px-2 text-xs font-medium text-gray-600 hover:text-[#0033A0]"
                    >
                      • {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Quick IT Cell CMS Link in Mobile */}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
            <button
              onClick={() => { handleNav('admin'); }}
              className="text-[#046A38] font-bold flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4" />
              <span>{lang === 'hi' ? 'पार्टी CRM एवं CMS' : 'Party CRM & CMS'}</span>
              <span className="text-[9px] bg-yellow-400 text-slate-950 font-black px-1.5 py-0.2 rounded-full">CRM</span>
            </button>
            <button
              onClick={() => { setLang(lang === 'hi' ? 'en' : 'hi'); }}
              className="text-[#0033A0] font-bold flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Switch to {t.languageName}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
