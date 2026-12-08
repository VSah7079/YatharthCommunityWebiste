import React from 'react';
import SmartImage from '../components/SmartImage';

export default function HomePage({ navigate, lang, showToast, setActiveModal }) {
  const isHi = lang === 'hi';

  const tiles = [
    { id: 'directory', title: 'Members Directory', titleHi: 'सदस्य निर्देशिका', count: '14,800+', desc: 'Connect with verified community professionals, doctors & officials worldwide.', icon: '👥', tag: 'Core Network' },
    { id: 'matrimonial', title: 'Matrimonial Hub', titleHi: 'वैवाहिक संबंध', count: '2,450+', desc: 'Consent-first, gotra-matched & privacy-shielded profiles with family verification.', icon: '💍', tag: 'Alliances' },
    { id: 'jobs', title: 'Jobs & Careers', titleHi: 'करियर एवं रोज़गार', count: '380+', desc: 'Direct employee job referrals at leading IT, medical & corporate enterprises.', icon: '💼', tag: 'Careers' },
    { id: 'help', title: 'Help & Blood SOS', titleHi: 'आपातकालीन मदद व रक्तदाता', count: '1,200+ Donors', desc: 'Instant local blood donors matching and audited 80G tax-free medical assistance.', icon: '🩸', isEmergency: true, tag: 'Urgent Aid' },
    { id: 'business', title: 'Business Directory', titleHi: 'व्यापार निर्देशिका', count: '640+', desc: 'Community-owned enterprises, wholesale deals, real estate & B2B partnerships.', icon: '🏢', tag: 'Commerce' },
    { id: 'education', title: 'Education & Mentors', titleHi: 'शिक्षा एवं मार्गदर्शन', count: '190+ Mentors', desc: '1:1 mentorship from IAS, IPS rankers, IIT professors and top medical faculty.', icon: '🎓', tag: 'Guidance' },
    { id: 'events', title: 'Community Events', titleHi: 'आयोजन एवं सम्मेलन', count: '18 Upcoming', desc: 'Conferences, youth conclaves, webinars & instant free digital QR entry passes.', icon: '🗓️', tag: 'Gatherings' },
    { id: 'directory', title: 'District Chapters', titleHi: 'ज़िला एवं स्थानीय मंडल', count: '48 Districts', desc: 'Active chapters in Patna, Begusarai, Varanasi, NCR, Mumbai and Global diaspora.', icon: '📍', tag: 'Regional' },
    { id: 'achievements', title: 'Hall of Fame', titleHi: 'प्रतिभा एवं गौरव', count: '95+ Honored', desc: 'Celebrating historical stalwarts, civil service toppers, and youth changemakers.', icon: '🏆', tag: 'Pride' }
  ];

  const impactStats = [
    { num: '14,800+', labelHi: 'सत्यापित सदस्य', labelEn: 'Verified Members', icon: '🛡️' },
    { num: '48+', labelHi: 'ज़िला मंडल', labelEn: 'District Chapters', icon: '📍' },
    { num: '₹18.4L+', labelHi: 'सहयोग राशि वितरित', labelEn: 'Medical Aid Disbursed', icon: '🤝' },
    { num: '1,200+', labelHi: 'आपातकालीन रक्तदाता', labelEn: 'Ready Blood Donors', icon: '🩸' }
  ];

  const trustPrinciples = [
    { titleHi: '100% सहमति-आधारित संपर्क', titleEn: 'Consent-First Connections', desc: 'Contact numbers and matrimonial details remain masked until both community members accept.', icon: '🔒' },
    { titleHi: 'सत्यापित पहचान बैज', titleEn: 'Verified Identity Badges', desc: 'Strict moderator verification with faculty ID, Bar council, or govt ID proof for trust.', icon: '✓' },
    { titleHi: 'शून्य व्यावसायिक स्पैम', titleEn: 'Zero Commercial Spam', desc: 'Purpose-tagged interactions exclusively for career, education, health and matrimonial alliances.', icon: '🛡️' },
    { titleHi: 'आपातकालीन त्वरित सहायता', titleEn: 'Emergency SOS Response', desc: 'Hyper-local district blood network connected within minutes in critical patient care.', icon: '⚡' }
  ];

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-orange-50/50 via-white to-slate-50 border border-orange-100/80 p-6 sm:p-10 lg:p-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/80 text-orange-900 border border-orange-200/80 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span>
              <span className="text-[11px] sm:text-xs font-bold tracking-wide">
                भूमिहार–ब्राह्मण सामाजिक नेटवर्क • 14,800+ Verified Members
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 font-serif leading-[1.18] sm:leading-[1.15] tracking-tight">
              हर शहर में <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">अपना कोई</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
              {isHi 
                ? "एक सदस्य, एक प्रामाणिक प्रोफ़ाइल, और उद्देश्य-आधारित संबंध। समुदाय के बीच सामाजिक सहयोग, वैवाहिक रिश्ते, रोज़गार एवं करियर रेफ़रल, स्थानीय व्यापार व आकस्मिक रक्तदाता नेटवर्क।"
                : "One Member, One Profile, Multiple Purpose-Based Connections. A trusted community network combining social support, matrimonial, career referrals, mentorship and emergency aid."}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-1">
              <button
                onClick={() => navigate('dashboard')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-600/25 hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2"
              >
                <span>{isHi ? "समुदाय पोर्टल में प्रवेश करें" : "Enter Member Portal"}</span>
                <span>→</span>
              </button>
              <button
                onClick={() => navigate('directory')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white border border-slate-300 hover:border-orange-300 text-slate-800 hover:text-orange-700 font-bold text-xs sm:text-sm hover:bg-orange-50/50 shadow-sm transition text-center"
              >
                {isHi ? "सदस्य निर्देशिका खोजें (14,800+)" : "Explore Directory (14,800+)"}
              </button>
            </div>

            {/* Social Proof Avatars */}
            <div className="flex items-center gap-3 pt-2 text-xs text-slate-500 font-medium">
              <div className="flex -space-x-2 overflow-hidden flex-shrink-0">
                <SmartImage className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80" alt="Dr Ananya Sharma" />
                <SmartImage className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80" alt="Alok Sharma" />
                <SmartImage className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80" alt="Saurabh Pandey" />
                <span className="flex items-center justify-center h-8 w-8 rounded-full ring-2 ring-white bg-orange-100 text-orange-800 text-[10px] font-bold">+3.4k</span>
              </div>
              <span><strong>3,420+</strong> सदस्य आज सक्रिय हैं • 48 ज़िला मंडल</span>
            </div>
          </div>

          {/* Quick AI Search Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-7 shadow-xl border border-orange-200/70 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">✨</span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">AI Natural Search Engine</h3>
              </div>
              <span className="text-[10px] bg-orange-50 text-orange-800 border border-orange-200 font-bold px-2 py-0.5 rounded-full">AI Smart</span>
            </div>

            <p className="text-[11px] sm:text-xs text-slate-500">नाम, ज़िला, पेशा, गोत्र या आवश्यकता के अनुसार खोजें:</p>
            
            <div className="relative">
              <input
                type="text"
                placeholder="उदा. 'Patna me doctor', 'O+ blood', 'IAS mentor'..."
                className="w-full pl-4 pr-10 py-3 rounded-2xl border border-slate-200 text-xs focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    showToast(`AI Searching for: ${e.target.value}`, "info");
                    navigate('directory');
                  }
                }}
              />
              <button 
                onClick={() => navigate('directory')}
                className="absolute right-2 top-2 w-8 h-8 rounded-xl bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center text-xs transition shadow-xs"
              >
                🔍
              </button>
            </div>

            {/* Quick Intent Chips */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 py-0.5 text-[11px]">त्वरित:</span>
              <button onClick={() => navigate('directory')} className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 font-medium text-[11px] transition">📍 पटना</button>
              <button onClick={() => navigate('jobs')} className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 font-medium text-[11px] transition">💻 Tech रेफ़रल</button>
              <button onClick={() => navigate('help')} className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium text-[11px] transition border border-rose-200/60">🩸 O+ रक्तदाता</button>
              <button onClick={() => navigate('matrimonial')} className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-800 font-medium text-[11px] transition border border-orange-200/60">💍 वैवाहिक रिश्ते</button>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <button
                onClick={() => setActiveModal('resume')}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 text-orange-800 border border-orange-200 font-bold text-xs transition flex items-center justify-center gap-2 shadow-2xs"
              >
                <span>🎙️</span>
                <span>AI Voice-to-Resume & Bio Builder (बोलकर बायो बनाएं)</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Community Impact Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {impactStats.map((st, i) => (
          <div key={i} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs hover:border-orange-200 transition-all">
            <div className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl">{st.icon}</span>
              <div>
                <p className="text-xl sm:text-2xl font-black text-slate-900 font-serif leading-none">{st.num}</p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-1">{isHi ? st.labelHi : st.labelEn}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 9 Service Tiles Section */}
      <div>
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 px-2">
          <span className="text-[10px] sm:text-xs uppercase font-extrabold text-orange-700 bg-orange-50 px-3.5 py-1 rounded-full border border-orange-200/80">
            Complete Ecosystem
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 font-serif mt-2.5">
            {isHi ? "समुदाय की नौ प्रमुख सेवाएं" : "Nine Pillars of Samaj Connect"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">One Member, One Profile, Purpose-Based Connections</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tiles.map((tile, i) => (
            <div
              key={i}
              onClick={() => navigate(tile.id)}
              className="group p-5 sm:p-7 rounded-3xl bg-white border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all duration-300 transform sm:hover:-translate-y-1 cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">{tile.icon}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{tile.tag}</span>
                    <span className={`text-[11px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full ${tile.isEmergency ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-orange-50 text-orange-800 border border-orange-200/60'}`}>
                      {tile.count}
                    </span>
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                  {isHi ? tile.titleHi : tile.title}
                </h3>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">{isHi ? tile.title : tile.titleHi}</p>
                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">{tile.desc}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-orange-600">
                <span>{isHi ? "प्रवेश करें" : "Explore"}</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Safety Charter */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 text-white space-y-8 shadow-xl">
        <div className="max-w-2xl">
          <span className="text-[10px] sm:text-xs uppercase font-extrabold bg-orange-500/20 text-orange-400 px-3.5 py-1 rounded-full border border-orange-500/30">
            Trust & Security Charter
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-serif mt-3 text-white">
            गोपनीयता, प्रामाणिकता एवं गरिमा का संकल्प
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
            समाज कनेक्ट व्यावसायिक विज्ञापनों या अनचाहे संदेशों से पूरी तरह मुक्त है। प्रत्येक गतिविधि समुदाय की प्रतिष्ठा और सदस्यों की सुरक्षा को समर्पित है।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trustPrinciples.map((tp, i) => (
            <div key={i} className="p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <span className="text-2xl">{tp.icon}</span>
              <h4 className="font-bold text-sm text-white">{isHi ? tp.titleHi : tp.titleEn}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{tp.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
