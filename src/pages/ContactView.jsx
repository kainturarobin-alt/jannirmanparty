import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { partyInfo } from '../data/partyData';
import { translations } from '../data/translations';

export default function ContactView({ lang }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    district: 'हरिद्वार',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const t = translations[lang];

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('jnp_inquiries_db') || '[]');
      existing.unshift({
        ...formData,
        date: new Date().toLocaleDateString('en-GB')
      });
      localStorage.setItem('jnp_inquiries_db', JSON.stringify(existing));
    } catch (err) {}

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', district: 'हरिद्वार', subject: '', message: '' });
    }, 5000);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#0033A0] via-blue-900 to-[#046A38] text-white p-8 sm:p-12 rounded-3xl shadow-xl">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-orange-500/20 px-3 py-1 rounded-full text-xs font-bold text-orange-300 border border-orange-400/30">
              <Phone className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'सीधा संवाद एवं कार्यालय संपर्क' : 'Contact & Headquarters'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-devanagari">
              {lang === 'hi' ? 'जन निर्माण पार्टी से संपर्क करें' : 'Contact Jan Nirman Party'}
            </h1>
            <p className="text-sm sm:text-base text-blue-100">
              {lang === 'hi' 
                ? 'देहरादून मुख्यालय, खानपुर कैंप कार्यालय या हमारी 24x7 हेल्पलाइन के माध्यम से संपर्क स्थापित करें।' 
                : 'Connect with our Dehradun State HQ, Khanpur Camp office, or our 24/7 dedicated helpline.'}
            </p>
          </div>
        </div>

        {/* Contact Information Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Registered HQ Dehradun */}
          <div className="bg-white p-6 rounded-2xl border-t-4 border-[#0033A0] shadow-sm hover:shadow-lg transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0033A0] flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 text-base font-devanagari">
              {lang === 'hi' ? 'पंजीकृत राज्य मुख्यालय (देहरादून)' : 'Registered State HQ (Dehradun)'}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {partyInfo.headquarters.registered[lang]}
            </p>
            <a 
              href="https://maps.google.com/?q=Old+Survey+Road+Dehradun+Uttarakhand" 
              target="_blank" 
              rel="noreferrer"
              className="text-xs font-bold text-[#0033A0] hover:underline inline-flex items-center gap-1"
            >
              <span>Google Maps पर देखें</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Card 2: Khanpur Camp Office */}
          <div className="bg-white p-6 rounded-2xl border-t-4 border-[#FF671F] shadow-sm hover:shadow-lg transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#FF671F] flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 text-base font-devanagari">
              {lang === 'hi' ? 'खानपुर जन सेवा कैंप कार्यालय' : 'Khanpur Public Service Camp Office'}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {partyInfo.headquarters.khanpurCamp[lang]}
            </p>
            <div className="text-xs text-gray-500 font-semibold pt-1">
              प्रत्येक रविवार: पूर्व विधायक उमेश कुमार द्वारा जन सुनवाई
            </div>
          </div>

          {/* Card 3: Helplines & WhatsApp */}
          <div className="bg-white p-6 rounded-2xl border-t-4 border-[#046A38] shadow-sm hover:shadow-lg transition space-y-3">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-[#046A38] flex items-center justify-center">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 text-base font-devanagari">
              {lang === 'hi' ? 'आधिकारिक फोन व ईमेल' : 'Helplines & Email'}
            </h3>
            <div className="text-xs text-gray-600 space-y-1">
              <div>हेल्पलाइन: <strong className="text-gray-900">{partyInfo.contacts.helpline}</strong></div>
              <div>टोल-फ्री: <strong className="text-gray-900">{partyInfo.contacts.tollFree}</strong></div>
              <div>ईमेल: <span className="text-[#0033A0]">{partyInfo.contacts.email}</span></div>
            </div>
            <a 
              href={`https://wa.me/${partyInfo.contacts.whatsapp.replace(/\D/g,'')}`}
              target="_blank" 
              rel="noreferrer"
              className="text-xs font-bold text-[#046A38] hover:underline inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp चैट शुरू करें</span>
            </a>
          </div>

        </div>

        {/* Send Direct Message Form */}
        <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-200 max-w-3xl mx-auto space-y-6">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="text-xl font-bold text-gray-900 font-devanagari">
              {lang === 'hi' ? 'सीधा संदेश भेजें (Direct Inquiry)' : 'Send Direct Message'}
            </h3>
            <p className="text-xs text-gray-500">
              {lang === 'hi' ? 'पार्टी नेतृत्व या राज्य कार्यालय को सुझाव अथवा संदेश प्रेषित करें।' : 'Send your feedback or suggestions directly to state office.'}
            </p>
          </div>

          {submitted ? (
            <div className="p-6 bg-green-50 text-green-900 rounded-xl text-center space-y-2 border border-green-200">
              <CheckCircle2 className="w-10 h-10 text-[#046A38] mx-auto" />
              <h4 className="font-bold text-sm">आपका संदेश सफलतापूर्वक प्राप्त हो गया है!</h4>
              <p className="text-xs text-gray-600">पार्टी कार्यालय द्वारा यथाशीघ्र आपसे संपर्क किया जाएगा।</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-gray-700">{t.fullName} *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="उदा. राहुल सिंह"
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">{t.mobileNumber} *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                    placeholder="98XXXXXXXX"
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">{t.emailAddress}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@email.com"
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-gray-700">जनपद (District)</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="हरिद्वार / देहरादून आदि"
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700">विषय (Subject) *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="संदेश का संक्षिप्त विषय"
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-gray-700">संदेश (Message) *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="अपना संदेश या सुझाव यहां लिखें..."
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF671F] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#0033A0] hover:bg-blue-800 text-white py-3 px-8 rounded-xl font-bold shadow transition flex items-center space-x-2"
              >
                <Send className="w-4 h-4 text-orange-300" />
                <span>संदेश भेजें</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
