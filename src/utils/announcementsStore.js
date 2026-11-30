// Centralized Announcements & Official Updates Store for Jan Nirman Party
// Allows party team to publish, edit, pin, and delete updates from CRM with live sync on main website.

export const initialAnnouncements = [
  {
    id: "ann-01",
    title: {
      hi: "उत्तराखंड में 'पहाड़ बचाओ-रोजगार लाओ' राज्यव्यापी रथ यात्रा 15 दिसंबर से शुरू",
      en: "'Save Hills, Bring Jobs' Statewide Rath Yatra to commence from December 15 across Uttarakhand"
    },
    category: "Rally & Yatra",
    categoryLabel: { hi: "जनसभा व रथ यात्रा", en: "Rally & Yatra" },
    tag: "🔥 महत्वपूर्ण घोषणा",
    tagColor: "bg-red-600 text-white",
    date: "30/11/2026",
    author: "राज्य केंद्रीय सचिवालय, देहरादून",
    authorRole: "केंद्रीय अभियान समिति",
    pinned: true,
    summary: {
      hi: "जन निर्माण पार्टी द्वारा राज्य के सभी 13 जनपदों एवं 70 विधानसभा क्षेत्रों में युवाओं के रोजगार, मूल निवास, सशक्त भू-कानून और रिवर्स पलायन के संकल्प के साथ ऐतिहासिक रथ यात्रा का शुभारंभ किया जा रहा है।",
      en: "Jan Nirman Party will launch a landmark statewide outreach yatra across all 13 districts demanding strict land laws, employment for hill youth, and reverse migration."
    },
    content: {
      hi: `जन निर्माण पार्टी की केंद्रीय समन्वय समिति की उच्चस्तरीय बैठक में सर्वसम्मति से निर्णय लिया गया है कि आगामी 15 दिसंबर 2026 से राज्यव्यापी 'पहाड़ बचाओ-रोजगार लाओ' रथ यात्रा प्रारंभ होगी।

मुख्य उद्देश्य:
1. उत्तराखंड के स्थानीय युवाओं के लिए 80% रोजगार सुनिश्चित करने का संवैधानिक संकल्प।
2. हिमाचल प्रदेश की तर्ज पर सशक्त व कठोर भू-कानून लागू करने की जन-मांग।
3. पर्वतीय क्षेत्रों में स्वास्थ्य एवं उच्च शिक्षा की आपातकालीन बदहाली को दूर करना।
4. भ्रष्टाचार-मुक्त पारदर्शी प्रशासन व सरकारी नौकरियों की भर्तियों में निष्पक्षता।

रथ यात्रा का प्रथम चरण देहरादून से शुरू होकर उत्तरकाशी, टिहरी गढ़वाल, रुद्रप्रयाग, चमोली और पौड़ी गढ़वाल होते हुए कुमाऊं मंडल में प्रवेश करेगा। पार्टी के मुख्य संरक्षक एवं पूर्व विधायक उमेश कुमार जी तथा राष्ट्रीय अध्यक्ष श्रीमती सोनिया शर्मा जी विभिन्न पड़ावों पर विशाल जनसभाओं को संबोधित करेंगे।

सभी जिला अध्यक्षों, विधानसभा संयोजकों एवं कार्यकर्ताओं को निर्देश दिया जाता है कि वे अपने-अपने क्षेत्रों में रूट चार्ट और जन-संवाद शिविरों की तैयारी पूर्ण करें।`,
      en: `Jan Nirman Party will embark on a historic statewide Rath Yatra starting December 15, 2026 covering Garhwal and Kumaon regions. Addressing unemployment, land security, and healthcare accessibility.`
    },
    location: "समस्त 13 जनपद, उत्तराखंड",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=800",
    status: "published"
  },
  {
    id: "ann-02",
    title: {
      hi: "खानपुर विधानसभा में 151 कन्या विवाह एवं विशाल निःशुल्क स्वास्थ्य महा-शिविर का आयोजन",
      en: "Mass Wedding of 151 Daughters & Mega Free Health Camp in Khanpur Constituency"
    },
    category: "Public Welfare",
    categoryLabel: { hi: "जन कल्याण एवं सेवा", en: "Public Welfare" },
    tag: "❤️ जन सेवा अभियान",
    tagColor: "bg-[#046A38] text-white",
    date: "29/11/2026",
    author: "पूर्व विधायक उमेश कुमार जन सेवा शिविर",
    authorRole: "खानपुर शिविर कार्यालय",
    pinned: true,
    summary: {
      hi: "जरूरतमंद परिवारों की 151 बेटियों के सामूहिक विवाह का संपूर्ण खर्च पूर्व विधायक उमेश कुमार जी द्वारा उठाया जाएगा। साथ ही एम्स ऋषिकेश व दून के विशेषज्ञ चिकित्सकों द्वारा निःशुल्क जांच व दवा वितरण।",
      en: "All expenses for the grand wedding of 151 daughters from underprivileged families to be sponsored by former MLA Umesh Kumar, alongside a multi-specialty health camp."
    },
    content: {
      hi: `माननीय मुख्य संरक्षक एवं पूर्व विधायक उमेश कुमार जी के संकल्प अनुसार, खानपुर विधानसभा क्षेत्र एवं आसपास के ग्रामीण अंचलों के निर्धन परिवारों की 151 कन्याओं के विवाह का भव्य आयोजन आगामी माह में किया जा रहा है।

शिविर की मुख्य विशेषताएं:
• प्रत्येक कन्या को जीवन उपयोगी सामग्री, वस्त्र एवं गृहस्थी उपहार स्वरूप भेंट किए जाएंगे।
• स्वास्थ्य महा-शिविर में नेत्र परीक्षण, मोतियाबिंद ऑपरेशन, ईसीजी, मधुमेह जांच एवं निःशुल्क जीवनरक्षक दवाइयों का वितरण होगा।
• पंजीकरण हेतु खानपुर कैंप कार्यालय या पार्टी के आधिकारिक हेल्पलाइन नंबर (+91 74550 55555) पर संपर्क करें।`,
      en: `Grand community service initiative organized by Former MLA Umesh Kumar supporting 151 underprivileged brides and providing specialized medical consultations.`
    },
    location: "खानपुर, हरिद्वार",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    status: "published"
  },
  {
    id: "ann-03",
    title: {
      hi: "संगठनात्मक विस्तार: 70 विधानसभाओं में बूथ स्तर पर नई समितियों के गठन का निर्देश",
      en: "Organizational Expansion: Directive to Form Booth Committees Across All 70 Constituencies"
    },
    category: "Organization",
    categoryLabel: { hi: "संगठन विस्तार", en: "Organization" },
    tag: "🏛️ संगठनात्मक आदेश",
    tagColor: "bg-[#0033A0] text-white",
    date: "28/11/2026",
    author: "राष्ट्रीय अध्यक्ष श्रीमती सोनिया शर्मा",
    authorRole: "केंद्रीय कार्यालय, देहरादून",
    pinned: false,
    summary: {
      hi: "पार्टी की राष्ट्रीय अध्यक्ष श्रीमती सोनिया शर्मा ने प्रदेश के सभी जिला अध्यक्षों को आगामी 20 दिनों के भीतर प्रत्येक मतदान केंद्र (बूथ) पर 11 सदस्यीय समिति गठित करने का स्पष्ट निर्देश दिया है।",
      en: "National President Smt. Sonia Sharma issues guidelines to establish 11-member booth committees at every polling center within 20 days."
    },
    content: {
      hi: `जन निर्माण पार्टी की संगठनात्मक मजबूती और जन-जन तक पार्टी की नीतियों को पहुंचाने के उद्देश्य से राष्ट्रीय अध्यक्षा श्रीमती सोनिया शर्मा जी द्वारा निम्न निर्देश जारी किए गए हैं:

1. प्रत्येक बूथ पर न्यूनतम 11 समर्पित कार्यकर्ताओं की समिति बनेगी जिसमें युवा, महिला और वरिष्ठ जनों का अनिवार्य प्रतिनिधित्व होगा।
2. डिजिटल सदस्यता अभियान के माध्यम से नए जुड़े सक्रिय सदस्यों को बूथ स्तर की जिम्मेदारी दी जाएगी।
3. सभी जिला प्रभारियों को 20 दिसंबर तक केंद्रीय कार्यालय में बूथ सत्यापन सूची जमा करने का आदेश है।`,
      en: `Mandate issued for completing booth-level grassroots networks across Uttarakhand.`
    },
    location: "समस्त उत्तराखंड",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
    status: "published"
  },
  {
    id: "ann-04",
    title: {
      hi: "पार्टी का कड़ा रुख: देवभूमि में सशक्त भू-कानून व मूल निवास 1950 ही उत्तराखंड का मूल अधिकार",
      en: "Party's Resolute Stand: Strict Land Laws & 1950 Domicile are Inviolable Rights of Devbhoomi"
    },
    category: "Press Release",
    categoryLabel: { hi: "प्रेस विज्ञप्ति", en: "Press Release" },
    tag: "📢 प्रेस विज्ञप्ति",
    tagColor: "bg-amber-600 text-white",
    date: "27/11/2026",
    author: "पार्टी मुख्य प्रवक्ता",
    authorRole: "मीडिया सेल",
    pinned: false,
    summary: {
      hi: "जन निर्माण पार्टी ने स्पष्ट किया कि उत्तराखंड के जल, जंगल और जमीन की अनियंत्रित खरीद-फरोख्त पर पूर्ण प्रतिबंध लगना चाहिए। बाहरी भू-माफियाओं के सामने नतमस्तक होने वाली नीतियों का पुरजोर विरोध होगा।",
      en: "Jan Nirman Party reiterates uncompromising opposition to uncurbed land acquisition by external lobbies, demanding strict land ownership frameworks."
    },
    content: {
      hi: `प्रेस नोट: जन निर्माण पार्टी मुख्यालय, देहरादून।

राज्य में लगातार हो रहे भूमि घोटालों और कृषि भूमि के अंधाधुंध व्यवसायीकरण पर पार्टी ने गहरा रोष व्यक्त किया है। पार्टी प्रवक्ता ने कहा:
"उत्तराखंड के शहीदों ने यह राज्य इसलिए नहीं बनाया था कि यहाँ की पुश्तैनी जमीनों को औने-पौने दामों में बेच दिया जाए। जन निर्माण पार्टी सत्ता में आने पर हिमाचल प्रदेश की धारा 118 से भी अधिक कठोर भू-कानून लागू करेगी।"

पार्टी इस मुद्दे को लेकर विधानसभा सत्र के दौरान विशाल जन प्रदर्शन करेगी।`,
      en: `Official party release emphasizing strict legal protection for agricultural and forest lands of Uttarakhand.`
    },
    location: "देहरादून, उत्तराखंड",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&q=80&w=800",
    status: "published"
  },
  {
    id: "ann-05",
    title: {
      hi: "किसान मोर्चा का आह्वान: गन्ने का राज्य परामर्शित मूल्य (SAP) ₹425 प्रति क्विंटल घोषित करे सरकार",
      en: "Kisan Morcha Call: Demand Government Declare Sugarcane SAP at ₹425 per Quintal"
    },
    category: "Kisan Morcha",
    categoryLabel: { hi: "किसान मोर्चा", en: "Kisan Morcha" },
    tag: "🌾 किसान आंदोलन",
    tagColor: "bg-emerald-700 text-white",
    date: "25/11/2026",
    author: "किसान मोर्चा प्रदेश अध्यक्ष",
    authorRole: "किसान प्रकोष्ठ",
    pinned: false,
    summary: {
      hi: "हरिद्वार व उधम सिंह नगर के गन्ना किसानों की बढ़ती लागत और चीनी मिलों द्वारा बकाये के भुगतान में देरी के खिलाफ 5 दिसंबर को जिला मुख्यालयों पर सांकेतिक धरना दिया जाएगा।",
      en: "Demanding immediate settlement of pending sugarcane dues and revision of cane procurement price to ₹425/quintal for state farmers."
    },
    content: {
      hi: `जन निर्माण पार्टी किसान मोर्चा की बैठक में प्रदेश के किसानों की समस्याओं पर गहन विचार-विमर्श हुआ।

मुख्य मांगें:
1. पेराई सत्र 2026-27 के लिए गन्ने का मूल्य अविलंब ₹425/क्विंटल निर्धारित हो।
2. पिछले सत्र का समस्त बकाया 14 दिनों के भीतर 12% ब्याज सहित किसानों के खातों में अंतरित किया जाए।
3. खाद, बीज और बिजली दरों में किसानों को 50% विशेष पर्वतीय एवं मैदानी अनुदान दिया जाए।`,
      en: `Kisan Morcha unit issues charter of farmer demands.`
    },
    location: "हरिद्वार एवं उधम सिंह नगर",
    image: "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&q=80&w=800",
    status: "published"
  }
];

const STORAGE_KEY = 'jnp_announcements_db';
const EVENT_NAME = 'jnp_announcements_updated';

export function getAnnouncements() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading announcements from storage:', e);
  }
  return initialAnnouncements;
}

export function saveAnnouncement(item) {
  const current = getAnnouncements();
  let updated;
  
  if (item.id) {
    const exists = current.some(a => a.id === item.id);
    if (exists) {
      updated = current.map(a => a.id === item.id ? { ...a, ...item } : a);
    } else {
      updated = [item, ...current];
    }
  } else {
    const newItem = {
      ...item,
      id: `ann-${Date.now()}`,
      date: item.date || new Date().toLocaleDateString('en-GB')
    };
    updated = [newItem, ...current];
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: updated }));
  } catch (e) {
    console.error('Error saving announcement to storage:', e);
  }
  return updated;
}

export function deleteAnnouncement(id) {
  const current = getAnnouncements();
  const updated = current.filter(a => a.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: updated }));
  } catch (e) {
    console.error('Error deleting announcement:', e);
  }
  return updated;
}

export function togglePinAnnouncement(id) {
  const current = getAnnouncements();
  const updated = current.map(a => {
    if (a.id === id) {
      return { ...a, pinned: !a.pinned };
    }
    return a;
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: updated }));
  } catch (e) {
    console.error('Error toggling pin:', e);
  }
  return updated;
}

export function resetAnnouncementsToDefault() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAnnouncements));
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: initialAnnouncements }));
  } catch (e) {}
  return initialAnnouncements;
}
