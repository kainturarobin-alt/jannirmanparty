import React, { useState } from 'react';
import { 
  Tv, 
  Play, 
  Pause,
  Users, 
  Radio, 
  Calendar, 
  Volume2, 
  Maximize2, 
  Share2, 
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Film,
  Edit3
} from 'lucide-react';
import { partyInfo, featuredVideos } from '../data/partyData';
import { translations } from '../data/translations';

export default function LiveStreamBox({ lang }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState(() => {
    return localStorage.getItem('jnp_custom_video_url') || '';
  });
  const [showEditModal, setShowEditModal] = useState(false);
  const [urlInput, setUrlInput] = useState('');

  const t = translations[lang];
  const activeVideo = featuredVideos[activeIdx] || featuredVideos[0];

  // Helper to extract YouTube Embed URL
  const getEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) 
      ? `https://www.youtube-nocookie.com/embed/${match[2]}?autoplay=1&rel=0`
      : null;
  };

  const handleSaveCustomVideo = (e) => {
    e.preventDefault();
    if (urlInput.trim()) {
      setCustomVideoUrl(urlInput.trim());
      localStorage.setItem('jnp_custom_video_url', urlInput.trim());
      setIsPlaying(true);
      setShowEditModal(false);
    }
  };

  const currentEmbed = customVideoUrl ? getEmbedUrl(customVideoUrl) : null;

  return (
    <section className="py-16 bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 text-white relative overflow-hidden">
      
      {/* Decorative Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF671F]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#0033A0]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-gray-800 pb-5">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-[#FF671F]/20 text-orange-400 border border-orange-500/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Film className="w-3.5 h-3.5 text-[#FF671F]" />
              <span>{lang === 'hi' ? 'विशेष वीडियो एवं जन संवाद' : 'Featured Video Spotlight'}</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-black font-devanagari tracking-tight text-white flex items-center gap-2">
              <span>{lang === 'hi' ? 'माननीय विधायक उमेश कुमार जी' : 'Hon\'ble MLA Umesh Kumar'}</span>
              <span className="text-[#FF671F] hidden sm:inline">•</span>
              <span className="text-gray-300 text-lg sm:text-2xl font-bold hidden sm:inline">
                {lang === 'hi' ? 'विशेष वक्तव्य' : 'Featured Address'}
              </span>
            </h2>
            
            <p className="text-xs sm:text-sm text-gray-400 max-w-2xl leading-relaxed">
              {lang === 'hi' 
                ? 'देवभूमि उत्तराखंड के स्वाभिमान, सामाजिक न्याय, रिवर्स माइग्रेशन और खानपुर के विकास संकल्प पर पूर्व विधायक उमेश कुमार जी के आधिकारिक विचार।'
                : 'Official speeches, visionary debates, and public welfare milestones of mass leader Shri Umesh Kumar Sharma.'}
            </p>
          </div>

          <div className="flex items-center space-x-2.5 shrink-0">
            <button
              onClick={() => { setUrlInput(customVideoUrl); setShowEditModal(true); }}
              className="flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-blue-200 px-3 py-2 rounded-lg text-xs font-semibold transition border border-white/15"
              title="अपनी पसंद का YouTube वीडियो लिंक डालें"
            >
              <Edit3 className="w-3.5 h-3.5 text-orange-400" />
              <span>{lang === 'hi' ? 'वीडियो बदलें' : 'Change Video'}</span>
            </button>

            <a 
              href={partyInfo.socialLinks.youtube} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition shadow-lg"
            >
              <Tv className="w-4 h-4" />
              <span>{t.watchOnYouTube}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Theater Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Featured Video Player (2 cols) */}
          <div className="lg:col-span-2 bg-black rounded-2xl overflow-hidden border-2 border-gray-800 shadow-2xl relative group flex flex-col justify-between">
            
            {/* Screen Container (16:9 Aspect Ratio) */}
            <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center overflow-hidden">
              
              {/* If playing custom/embedded YouTube video */}
              {isPlaying && currentEmbed ? (
                <iframe
                  src={currentEmbed}
                  title="Umesh Kumar Featured Video"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : isPlaying ? (
                /* Simulated High Quality Player with Video Details */
                <div className="relative w-full h-full bg-black flex items-center justify-center p-6 text-center animate-fadeIn">
                  <img 
                    src={activeVideo.thumbnail} 
                    alt={activeVideo.speaker} 
                    className="absolute inset-0 w-full h-full object-cover filter brightness-50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40"></div>
                  
                  <div className="relative z-10 max-w-lg space-y-4">
                    <span className="inline-block bg-[#FF671F] text-white px-3 py-1 rounded-full text-xs font-bold shadow">
                      {activeVideo.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-devanagari text-white leading-snug">
                      {activeVideo.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300">
                      {activeVideo.subtitle[lang]}
                    </p>
                    <div className="pt-2 flex justify-center gap-3">
                      <a
                        href={activeVideo.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full text-xs font-bold flex items-center space-x-2 shadow-xl transition transform hover:scale-105"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>पूर्ण वीडियो देखें (Watch Full Video)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => setIsPlaying(false)}
                        className="bg-white/20 hover:bg-white/30 text-white px-4 py-2.5 rounded-full text-xs font-semibold transition"
                      >
                        बंद करें
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Thumbnail Screen with Umesh Kumar Photo & Play Button */
                <>
                  <img 
                    src={activeVideo.thumbnail} 
                    alt={activeVideo.speaker} 
                    className="w-full h-full object-cover object-top opacity-85 group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30"></div>

                  {/* Top Left Speaker Badge */}
                  <div className="absolute top-4 left-4 flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-orange-400 shadow">
                      <img src="/images/umesh-kumar.jpg" alt="Umesh Kumar" className="w-full h-full object-cover" />
                    </div>
                    <div className="bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                      <div className="text-xs font-bold text-white font-devanagari flex items-center gap-1">
                        <span>श्री उमेश कुमार शर्मा</span>
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      </div>
                      <div className="text-[10px] text-orange-300 font-semibold">
                        {lang === 'hi' ? 'पूर्व विधायक, खानपुर (उत्तराखंड)' : 'Former MLA, Khanpur'}
                      </div>
                    </div>
                  </div>

                  {/* Top Right Duration / Tag */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-red-600 text-white text-[11px] font-black px-2.5 py-1 rounded-md shadow flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                      {activeVideo.tag}
                    </span>
                  </div>

                  {/* Center Play Button Overlay */}
                  <div 
                    onClick={() => setIsPlaying(true)}
                    className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer group-hover:scale-105 transition-transform"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#FF671F] to-orange-400 flex items-center justify-center text-white shadow-2xl ring-4 ring-white/30 transform group-hover:rotate-6 transition">
                      <Play className="w-9 h-9 fill-white ml-1.5" />
                    </div>
                    <span className="mt-3 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-4 py-1.5 rounded-full border border-white/20 shadow">
                      ▶️ वीडियो देखने के लिए क्लिक करें
                    </span>
                  </div>

                  {/* Bottom Video Controls Info Strip */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex items-center justify-between text-xs text-gray-300">
                    <div className="flex items-center space-x-2">
                      <span className="bg-orange-500/30 text-orange-200 text-[10px] font-bold px-2 py-0.5 rounded border border-orange-400/30">
                        {activeVideo.duration}
                      </span>
                      <span className="text-white font-semibold text-xs truncate max-w-xs sm:max-w-md font-devanagari">
                        {activeVideo.title[lang]}
                      </span>
                    </div>
                    <span className="bg-black/60 px-2 py-0.5 rounded text-[11px] text-gray-400">
                      HD 1080p
                    </span>
                  </div>
                </>
              )}

            </div>

            {/* Video Footer Info Bar */}
            <div className="p-4 bg-gray-950 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="space-y-0.5">
                <h3 className="font-bold text-white text-sm sm:text-base font-devanagari">
                  {activeVideo.title[lang]}
                </h3>
                <p className="text-xs text-gray-400">
                  {activeVideo.subtitle[lang]}
                </p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <a
                  href={activeVideo.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 bg-red-600/80 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition shadow"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>YouTube पर देखें</span>
                </a>

                <button 
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    alert(lang === 'hi' ? 'वीडियो लिंक कॉपी हो गया!' : 'Video link copied!');
                  }}
                  className="flex items-center space-x-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                >
                  <Share2 className="w-3.5 h-3.5 text-orange-400" />
                  <span>{lang === 'hi' ? 'शेयर' : 'Share'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Playlist & Popular Addresses (1 col) */}
          <div className="bg-gray-900/90 rounded-2xl p-4 sm:p-5 border border-gray-800 flex flex-col justify-between space-y-4 shadow-xl">
            <div>
              <div className="flex items-center justify-between text-orange-400 font-bold text-xs uppercase tracking-wider mb-3.5 border-b border-gray-800 pb-2.5">
                <div className="flex items-center space-x-2">
                  <Film className="w-4 h-4 text-[#FF671F]" />
                  <span>{lang === 'hi' ? 'उमेश कुमार जी के प्रमुख वीडियो' : 'Featured Video Playlist'}</span>
                </div>
                <span className="text-[10px] bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded font-bold">
                  {featuredVideos.length} वीडियो
                </span>
              </div>

              {/* Video Playlist Items */}
              <div className="space-y-3">
                {featuredVideos.map((vid, idx) => (
                  <div 
                    key={vid.id}
                    onClick={() => { setActiveIdx(idx); setIsPlaying(false); }}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start space-x-3 group ${
                      activeIdx === idx 
                        ? 'bg-blue-950/60 border-orange-500/60 shadow-md ring-1 ring-orange-500/30' 
                        : 'bg-gray-950/60 border-gray-800 hover:border-gray-700 hover:bg-gray-800/50'
                    }`}
                  >
                    {/* Small Thumbnail with Play Indicator */}
                    <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 relative bg-black border border-gray-700">
                      <img src={vid.thumbnail} alt={vid.speaker} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Play className={`w-4 h-4 ${activeIdx === idx ? 'text-[#FF671F] fill-current' : 'text-white'}`} />
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-orange-300 uppercase block">
                        {vid.tag} • {vid.duration}
                      </span>
                      <h4 className={`text-xs font-bold font-devanagari line-clamp-2 mt-0.5 ${
                        activeIdx === idx ? 'text-white' : 'text-gray-300 group-hover:text-white'
                      }`}>
                        {vid.title[lang]}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom YouTube Channel Subscription CTA */}
            <div className="pt-3 border-t border-gray-800">
              <a
                href={partyInfo.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-2.5 px-4 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Tv className="w-4 h-4" />
                <span>यूट्यूब चैनल सब्सक्राइब करें</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Modal to Change/Update YouTube Video URL */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-orange-500/50 max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4 text-white animate-fadeIn">
            <div className="flex justify-between items-center border-b border-gray-800 pb-3">
              <h3 className="font-bold text-base font-devanagari text-white flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-orange-400" />
                <span>विशेष YouTube वीडियो लिंक बदलें</span>
              </h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-white text-lg"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              विधायक उमेश कुमार जी का कोई भी नया YouTube वीडियो लिंक (जैसे: <code>https://www.youtube.com/watch?v=...</code> या <code>https://youtu.be/...</code>) यहाँ पेस्ट करें:
            </p>

            <form onSubmit={handleSaveCustomVideo} className="space-y-4">
              <input
                type="url"
                required
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=XYZ123..."
                className="w-full bg-slate-800 border border-gray-700 focus:border-orange-500 text-white text-xs py-2.5 px-3 rounded-lg focus:outline-none"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg text-xs font-semibold hover:bg-gray-700"
                >
                  रद्द करें
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF671F] hover:bg-[#e0530a] text-white rounded-lg text-xs font-bold shadow"
                >
                  सेव करें एवं चलाएं
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
