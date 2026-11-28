import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  UserPlus, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { translations } from '../data/translations';

export default function HeroSlider({ 
  lang, 
  setActiveTab, 
  openMembershipModal, 
  openDonationModal 
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const t = translations[lang];

  const slides = [
    {
      id: 1,
      badge: t.heroBadge,
      title: t.heroTitle1,
      highlight: t.heroHighlight1,
      subtitle: t.heroSubtitle1,
      btn1Text: t.heroCTA1,
      btn1Action: openMembershipModal,
      btn1Icon: UserPlus,
      btn2Text: t.heroCTA2,
      btn2Action: () => setActiveTab('manifesto'),
      btn2Icon: FileText,
      themeColor: '#0033A0',
      bgGradient: 'from-blue-950 via-slate-900 to-[#0033A0]',
      image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1600'
    },
    {
      id: 2,
      badge: 'उत्तराखंड स्वाभिमान एवं रोजगार क्रांति',
      title: t.heroTitle2,
      highlight: t.heroHighlight2,
      subtitle: t.heroSubtitle2,
      btn1Text: t.heroCTA3,
      btn1Action: () => setActiveTab('grievance'),
      btn1Icon: AlertCircle,
      btn2Text: t.heroCTA4,
      btn2Action: () => setActiveTab('work'),
      btn2Icon: CheckCircle2,
      themeColor: '#FF671F',
      bgGradient: 'from-amber-950 via-slate-900 to-[#FF671F]',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1600'
    },
    {
      id: 3,
      badge: 'खानपुर से पूरे उत्तराखंड का विकास संकल्प',
      title: t.heroTitle3,
      highlight: t.heroHighlight3,
      subtitle: t.heroSubtitle3,
      btn1Text: lang === 'hi' ? 'सहयोग करें' : 'Donate Now',
      btn1Action: openDonationModal,
      btn1Icon: Sparkles,
      btn2Text: lang === 'hi' ? 'विस्तृत कार्य रिपोर्ट' : 'Full Work Report',
      btn2Action: () => setActiveTab('work'),
      btn2Icon: ArrowRight,
      themeColor: '#046A38',
      bgGradient: 'from-emerald-950 via-slate-900 to-[#046A38]',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1600'
    }
  ];

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div className="relative bg-gray-900 text-white overflow-hidden min-h-[500px] lg:min-h-[580px] flex items-center">
      {/* Background Image with Dark Vignette & Color Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={slide.image} 
          alt="Jan Nirman Party Uttarakhand" 
          className="w-full h-full object-cover object-center filter brightness-40 transition-all duration-1000 scale-105"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-85 mix-blend-multiply`}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
      </div>

      {/* Decorative Tricolor Vertical Accent */}
      <div className="absolute left-0 top-0 bottom-0 w-2 flex flex-col z-10">
        <div className="flex-1 bg-[#0033A0]"></div>
        <div className="flex-1 bg-[#FF671F]"></div>
        <div className="flex-1 bg-[#046A38]"></div>
      </div>

      {/* Slide Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-12 w-full">
        <div className="max-w-3xl space-y-4 sm:space-y-6 animate-fadeIn">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-orange-300">
            <span className="w-2 h-2 rounded-full bg-[#FF671F] animate-ping"></span>
            <span>{slide.badge}</span>
          </div>

          {/* Slogan Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-devanagari tracking-tight leading-tight">
            <span>{slide.title} </span>
            <span className="text-[#FF671F] block sm:inline">
              {slide.highlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-gray-200 leading-relaxed font-medium max-w-2xl">
            {slide.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="pt-2 sm:pt-4 flex flex-wrap gap-3">
            <button
              onClick={slide.btn1Action}
              className="flex items-center space-x-2 bg-[#FF671F] hover:bg-[#e0530a] text-white px-6 py-3.5 rounded-full font-bold text-sm shadow-xl hover:shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <slide.btn1Icon className="w-5 h-5" />
              <span>{slide.btn1Text}</span>
            </button>

            <button
              onClick={slide.btn2Action}
              className="flex items-center space-x-2 bg-white/15 hover:bg-white/25 text-white px-6 py-3.5 rounded-full font-bold text-sm backdrop-blur-md border border-white/30 transition-all hover:border-white"
            >
              <slide.btn2Icon className="w-5 h-5 text-orange-300" />
              <span>{slide.btn2Text}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Slide Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition border border-white/20 hidden sm:flex"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center transition border border-white/20 hidden sm:flex"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all ${
              currentSlide === idx ? 'w-8 bg-[#FF671F]' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
