import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import InaugurationScreen from './components/InaugurationScreen';
import confetti from 'canvas-confetti';
import { Sparkles, Lock, Unlock, Eye, Award } from 'lucide-react';
import { fetchGlobalInaugurationState, updateGlobalInaugurationState } from './utils/inaugurationSync';

// Pages
import HomeView from './pages/HomeView';
import AboutPartyView from './pages/AboutPartyView';
import LeadershipView from './pages/LeadershipView';
import ManifestoView from './pages/ManifestoView';
import WorkReportView from './pages/WorkReportView';
import MediaCenterView from './pages/MediaCenterView';
import CampaignToolkitView from './pages/CampaignToolkitView';
import MembershipPortalView from './pages/MembershipPortalView';
import GrievancePortalView from './pages/GrievancePortalView';
import DonationPortalView from './pages/DonationPortalView';
import AdminCMSView from './pages/AdminCMSView';
import ContactView from './pages/ContactView';

export default function App() {
  const [lang, setLang] = useState('hi'); // Default Hindi
  const [activeTab, setActiveTab] = useState('home');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState('karyakarta');
  const [quickJoinData, setQuickJoinData] = useState(null);

  // Inauguration and VIP Preview States (with Global Cloud Synchronization)
  const [isInaugurated, setIsInaugurated] = useState(() => {
    return localStorage.getItem('jnp_is_inaugurated_global') === 'true';
  });

  const [isVipUnlocked, setIsVipUnlocked] = useState(() => {
    return sessionStorage.getItem('jnp_vip_unlocked_v2') === 'true';
  });

  // Sync state globally with cloud on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('lock') === 'true' || params.get('curtain') === 'true') {
      handleLockAgain();
      return;
    }
    if (params.get('live') === 'true' || params.get('unlock') === 'true') {
      handlePermanentInaugurate();
      return;
    }

    // Check global cloud state so all users across the world sync simultaneously
    fetchGlobalInaugurationState().then((isLive) => {
      if (typeof isLive === 'boolean') {
        setIsInaugurated(isLive);
        localStorage.setItem('jnp_is_inaugurated_global', isLive ? 'true' : 'false');
      }
    });
  }, []);

  const handleUnlockVIP = () => {
    setIsVipUnlocked(true);
    sessionStorage.setItem('jnp_vip_unlocked_v2', 'true');
  };

  const handlePermanentInaugurate = async () => {
    try {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 }
      });
    } catch (e) {}

    setIsInaugurated(true);
    localStorage.setItem('jnp_is_inaugurated_global', 'true');
    
    // Broadcast to cloud so EVERY user on ANY device sees the live website
    updateGlobalInaugurationState(true);

    alert('🎉 बधाई! जन निर्माण पार्टी के आधिकारिक डिजिटल पोर्टल का माननीय विधायक उमेश कुमार जी द्वारा सफल भव्य लोकार्पण हो चुका है!\n\nअब यह संपूर्ण विश्व और सभी नागरिकों के लिए लाइव हो चुका है।');
  };

  const handleLockAgain = async () => {
    setIsInaugurated(false);
    setIsVipUnlocked(false);
    localStorage.setItem('jnp_is_inaugurated_global', 'false');
    localStorage.removeItem('jnp_is_inaugurated');
    localStorage.removeItem('jnp_is_inaugurated_v2');
    sessionStorage.removeItem('jnp_vip_unlocked');
    sessionStorage.removeItem('jnp_vip_unlocked_v2');

    // Broadcast lock to cloud so all devices see the curtain screen
    await updateGlobalInaugurationState(false);
    alert('🔒 लोकार्पण पर्दा पुनः सक्रिय कर दिया गया है। अब सभी डिवाइस पर पर्दा दिखेगा।');
  };

  const openDonationModal = () => {
    setActiveTab('donate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMembershipModal = () => {
    setActiveTab('membership');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLoginModal = (role = 'karyakarta') => {
    setLoginRole(role);
    setLoginModalOpen(true);
  };

  const handleQuickJoinComplete = (memberData) => {
    setQuickJoinData(memberData);
    setActiveTab('membership');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('jnp_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('jnp_current_user', JSON.stringify(user));
    } catch (e) {}
    setActiveTab('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('jnp_current_user');
  };

  // If NOT inaugurated and NOT unlocked with VIP PIN -> Show Grand Inauguration Curtain Screen!
  if (!isInaugurated && !isVipUnlocked) {
    return (
      <InaugurationScreen 
        onUnlockVIP={handleUnlockVIP}
        onPermanentInaugurate={handlePermanentInaugurate}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-gray-900 font-sans w-full max-w-full overflow-x-hidden">
      
      {/* VIP Trial / Inauguration Ribbon Banner */}
      {!isInaugurated && isVipUnlocked && (
        <div className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 text-slate-950 px-4 py-2 text-xs font-bold shadow-lg flex flex-wrap items-center justify-between gap-2 z-50 sticky top-0 border-b border-amber-400">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-950 animate-ping"></span>
            <span>⭐ <strong>माननीय विधायक उमेश कुमार जी विशेष पूर्वावलोकन (VIP Trial Mode Active)</strong></span>
            <span className="hidden md:inline bg-black/20 text-slate-950 px-2 py-0.5 rounded text-[10px]">
              सार्वजनिक रूप से वर्तमान में पर्दा लगा है
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePermanentInaugurate}
              className="bg-[#046A38] hover:bg-[#024D28] text-white px-3.5 py-1 rounded-full text-xs font-black shadow transition flex items-center space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>डिजिटल लोकार्पण करें (Make Public Live)</span>
            </button>

            <button
              onClick={handleLockAgain}
              className="bg-black/30 hover:bg-black/50 text-slate-950 px-2.5 py-1 rounded-full text-xs font-semibold transition flex items-center space-x-1"
              title="पर्दा वापस लगाएं"
            >
              <Lock className="w-3 h-3" />
              <span>पर्दा लगाएं</span>
            </button>
          </div>
        </div>
      )}

      {/* 1. Global Mega Header with Top Bar */}
      <Header
        lang={lang}
        setLang={setLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openDonationModal={openDonationModal}
        openMembershipModal={openMembershipModal}
        openLoginModal={openLoginModal}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* 2. Main Page Views */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            lang={lang}
            setActiveTab={setActiveTab}
            openMembershipModal={openMembershipModal}
            openDonationModal={openDonationModal}
            onCompleteQuickJoin={handleQuickJoinComplete}
          />
        )}

        {activeTab === 'about' && (
          <AboutPartyView lang={lang} />
        )}

        {activeTab === 'leadership' && (
          <LeadershipView lang={lang} />
        )}

        {activeTab === 'manifesto' && (
          <ManifestoView lang={lang} />
        )}

        {activeTab === 'work' && (
          <WorkReportView lang={lang} />
        )}

        {activeTab === 'media' && (
          <MediaCenterView lang={lang} />
        )}

        {activeTab === 'toolkit' && (
          <CampaignToolkitView lang={lang} />
        )}

        {activeTab === 'membership' && (
          <MembershipPortalView lang={lang} prefillData={quickJoinData} />
        )}

        {activeTab === 'grievance' && (
          <GrievancePortalView lang={lang} />
        )}

        {activeTab === 'donate' && (
          <DonationPortalView lang={lang} />
        )}

        {activeTab === 'admin' && (
          <AdminCMSView lang={lang} />
        )}

        {activeTab === 'contact' && (
          <ContactView lang={lang} />
        )}
      </main>

      {/* 3. Global Comprehensive Footer */}
      <Footer
        lang={lang}
        setActiveTab={setActiveTab}
        openDonationModal={openDonationModal}
        openMembershipModal={openMembershipModal}
      />

      {/* 4. Login Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        role={loginRole}
        lang={lang}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* 5. Floating Re-Lock Curtain Control (Visible when website is inaugurated) */}
      {isInaugurated && (
        <div className="fixed bottom-4 right-4 z-50 animate-bounce">
          <button
            onClick={handleLockAgain}
            className="bg-slate-900/95 hover:bg-black text-amber-300 border-2 border-amber-400 px-4 py-2.5 rounded-full text-xs font-black shadow-2xl backdrop-blur-md flex items-center space-x-2 transition transform hover:scale-105"
            title="विधायक जी के सरप्राइज के लिए लोकार्पण पर्दा वापस एक्टिव करें"
          >
            <Lock className="w-4 h-4 text-amber-400" />
            <span>🔒 लोकार्पण पर्दा पुनः लगाएं (Lock Page)</span>
          </button>
        </div>
      )}
    </div>
  );
}
