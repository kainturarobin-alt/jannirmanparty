import React from 'react';

export default function LeaderAvatar({ 
  src, 
  name = "नेता", 
  role = "पदाधिकारी", 
  className = "w-full h-full", 
  isPrimary = false,
  gender = "male" 
}) {
  // If a valid custom photo exists (like Umesh Kumar's real photo)
  if (src && !src.includes('unsplash.com')) {
    return (
      <img 
        src={src} 
        alt={name} 
        className={`${className} object-cover object-top`} 
      />
    );
  }

  // Get initials from name
  const initials = name
    .replace(/(श्री|श्रीमती|डॉ\.|एडवोकेट|चौधरी)/g, '')
    .trim()
    .slice(0, 2);

  return (
    <div className={`${className} bg-gradient-to-br from-slate-100 via-blue-50 to-orange-50 flex flex-col items-center justify-center relative overflow-hidden select-none border border-gray-200`}>
      {/* Subtle tricolor background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0033A0]/5 via-transparent to-[#FF671F]/5"></div>

      {/* Official Dignitary Silhouette Icon */}
      <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 rounded-full bg-white shadow-md border-2 border-orange-300 flex items-center justify-center mb-2 relative">
          <svg className="w-12 h-12 text-[#0033A0]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#FF671F] text-white flex items-center justify-center text-[10px] font-black border-2 border-white shadow">
            JNP
          </div>
        </div>

        <span className="text-xs font-bold text-gray-800 font-devanagari max-w-[120px] truncate block">
          {name}
        </span>
        <span className="text-[10px] text-orange-600 font-semibold max-w-[130px] truncate block">
          {role}
        </span>
        <span className="text-[9px] bg-blue-100 text-[#0033A0] px-2 py-0.5 rounded-full font-bold mt-1">
          आधिकारिक पदाधिकारी
        </span>
      </div>

      {/* Tricolor Bottom Accent Strip */}
      <div className="absolute bottom-0 inset-x-0 h-1.5 flex">
        <div className="flex-1 bg-[#0033A0]"></div>
        <div className="flex-1 bg-[#FF671F]"></div>
        <div className="flex-1 bg-[#046A38]"></div>
      </div>
    </div>
  );
}
