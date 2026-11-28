import React from 'react';
import { Share2, Heart, MessageSquare, ExternalLink, Camera, Video } from 'lucide-react';
import { latestNews } from '../data/partyData';
import { translations } from '../data/translations';

export default function SocialMediaWall({ lang, setActiveTab }) {
  const t = translations[lang];

  const socialPosts = [
    {
      id: "tweet-umesh-wedding",
      platform: "X (Twitter) • @Umeshnni",
      author: "Umesh Kumar Sharma (पूर्व विधायक, खानपुर)",
      authorAvatar: "/images/umesh-kumar.webp",
      handle: "@Umeshnni",
      date: "21 Dec 2025",
      isOfficialLeader: true,
      tweetUrl: "https://x.com/Umeshnni/status/2002679857558548824",
      content: lang === 'hi'
        ? "अपने जन्मदिन पर 151 निर्धन कन्याओं का विवाह संपन्न कराया। महान संत बाबा भूरी वाले कश्मीर सिंह जी , हरियाणवी गायक भाई मासूम शर्मा , बॉलीवुड गायक फ़ाज़िलपुरिया और सभी मेरे साथी कार्यकर्ताओं का दिल से आभार जिन्होंने इस कार्यक्रम को ऐतिहासिक बनाया।"
        : "Solemnized the mass wedding of 151 underprivileged daughters on my birthday. Heartfelt gratitude to revered Saint Baba Bhuri Wale Kashmir Singh Ji, singer Masoom Sharma, Fazilpuria and karyakartas who made this historic.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
      likes: "18.4K",
      comments: "1,240",
      retweets: "3,890",
      badgeColor: "bg-black"
    },
    {
      id: 1,
      platform: "Facebook",
      author: "Jan Nirman Party Official",
      date: "2 घंटे पहले",
      content: lang === 'hi'
        ? "आज खानपुर में बाढ़ प्रभावित क्षेत्रों का स्थलीय निरीक्षण कर जल निकासी कार्यों की समीक्षा की। जनता के साथ हर सुख-दुख में जन निर्माण पार्टी का हर कार्यकर्ता 24 घंटे तत्पर है। #JanNirmanParty #UmeshKumar #Khanpur"
        : "Ground inspection of drainage and flood revetment works in Khanpur today. Jan Nirman Party karyakartas stand 24/7 with our citizens.",
      image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&q=80&w=600",
      likes: "3.4K",
      comments: "412",
      badgeColor: "bg-blue-600"
    },
    {
      id: 3,
      platform: "YouTube Reel",
      author: "Jan Nirman News",
      date: "1 दिन पहले",
      content: lang === 'hi'
        ? "🎥 देखिए: निःशुल्क सुपर-स्पेशियलिटी चिकित्सा शिविर में 2,000+ बुजुर्गों व माताओं-बहनों की जांच एवं मुफ्त चश्मे व दवाइयां वितरित। सेवा ही हमारा धर्म है।"
        : "Watch: Free medical and eye diagnosis camp serving over 2,000 rural elders with prescription spectacles and medicines.",
      image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600",
      likes: "8.7K",
      comments: "720",
      badgeColor: "bg-red-600"
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-[#046A38] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'सीधा जमीन से' : 'Direct From Ground'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-gray-900 font-devanagari tracking-tight">
              {t.socialWallTitle}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xl">
              {t.socialWallSubtitle}
            </p>
          </div>

          <button
            onClick={() => setActiveTab('media')}
            className="self-start md:self-end flex items-center space-x-1.5 text-sm font-bold text-[#FF671F] hover:text-orange-700 transition"
          >
            <span>{lang === 'hi' ? 'प्रेस विज्ञप्ति व पूरी फोटो गैलरी देखें' : 'View Full Media Archive & Releases'}</span>
            <span>›</span>
          </button>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialPosts.map((post) => (
            <div 
              key={post.id} 
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    src={post.image} 
                    alt={post.author} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow ${post.badgeColor}`}>
                    {post.platform}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center space-x-2">
                      {post.authorAvatar && (
                        <img 
                          src={post.authorAvatar} 
                          alt={post.author} 
                          className="w-7 h-7 rounded-full object-cover border border-orange-400 shadow-sm shrink-0" 
                        />
                      )}
                      <span className="font-bold text-gray-900">{post.author}</span>
                      {post.isOfficialLeader && (
                        <span className="w-3.5 h-3.5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[9px] font-black shrink-0" title="Verified Leader">✓</span>
                      )}
                    </div>
                    <span>{post.date}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-devanagari">
                    {post.content}
                  </p>
                  {post.tweetUrl && (
                    <div className="pt-1">
                      <a 
                        href={post.tweetUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        <span>𝕏 पर मूल पोस्ट देखें</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer / Likes */}
              <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                    <Heart className="w-3.5 h-3.5" />
                    <span>{post.likes}</span>
                  </span>
                  <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{post.comments}</span>
                  </span>
                </div>
                <Share2 className="w-3.5 h-3.5 hover:text-gray-800 cursor-pointer" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
