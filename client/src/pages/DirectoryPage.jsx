import React, { useState } from 'react';
import SmartImage from '../components/SmartImage';

export default function DirectoryPage({ navigate, members = [], setSelectedItem, setActiveModal, showToast }) {
  const [districtFilter, setDistrictFilter] = useState('all');
  const [purposeFilter, setPurposeFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const defaultMembers = members.length > 0 ? members : [
    {
      id: "mem_1",
      name: "Dr. Ananya Sharma",
      profession: "Associate Professor & Cardiologist",
      company: "AIIMS Patna",
      district: "Patna",
      state: "Bihar",
      gotra: "Kashyap",
      purposes: ["Community", "Education", "Help"],
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      bio: "Dedicated medical practitioner & academician. Happy to provide medical guidance and student mentorship."
    },
    {
      id: "mem_2",
      name: "Vikramaditya Rai",
      profession: "Director of Infrastructure",
      company: "Purvanchal InfraTech Ltd.",
      district: "Varanasi",
      state: "Uttar Pradesh",
      gotra: "Bharadwaj",
      purposes: ["Business", "Career", "Community"],
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      bio: "Civil engineer turned entrepreneur. Developing high-quality commercial infrastructure across Purvanchal."
    },
    {
      id: "mem_3",
      name: "Saurabh Pandey",
      profession: "Engineering Lead (Cloud & AI)",
      company: "Google Cloud",
      district: "Bengaluru",
      state: "Roots: Begusarai",
      gotra: "Shandilya",
      purposes: ["Career", "Education", "Matrimonial"],
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      bio: "Tech enthusiast, alumni of IIT Kharagpur. Mentoring community students for tech interviews and system design."
    },
    {
      id: "mem_4",
      name: "Prerna Thakur, IAS",
      profession: "Assistant Collector & SDM",
      company: "Govt of Bihar",
      district: "Muzaffarpur",
      state: "Bihar",
      gotra: "Vatsa",
      purposes: ["Education", "Community"],
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      bio: "AIR 24 UPSC CSE. Mentoring community youth in civil services answer writing and interview preparation."
    },
    {
      id: "mem_5",
      name: "Abhishek Kumar Mishra",
      profession: "Senior Advocate (Civil & Corporate)",
      company: "Patna High Court",
      district: "Patna",
      state: "Bihar",
      gotra: "Parashar",
      purposes: ["Community", "Business", "Help"],
      avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
      bio: "Legal advisor and community advocate. Assisting community members in legal compliance and property arbitration."
    },
    {
      id: "mem_6",
      name: "Pooja Rai",
      profession: "Assistant Commissioner (State Taxes)",
      company: "Bihar Finance Service",
      district: "Begusarai",
      state: "Bihar",
      gotra: "Bharadwaj",
      purposes: ["Matrimonial", "Community", "Education"],
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "M.A. Economics from Delhi School of Economics. Passionate about women empowerment and youth mentoring."
    }
  ];

  const filtered = defaultMembers.filter(m => {
    if (districtFilter !== 'all' && m.district.toLowerCase() !== districtFilter.toLowerCase()) return false;
    if (purposeFilter !== 'all' && m.purposes && !m.purposes.includes(purposeFilter)) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      return (
        m.name.toLowerCase().includes(q) ||
        m.profession.toLowerCase().includes(q) ||
        m.company.toLowerCase().includes(q) ||
        m.district.toLowerCase().includes(q) ||
        (m.gotra && m.gotra.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              👥 प्रामाणिक सदस्य निर्देशिका • Verified Directory
            </span>
            <h1 className="text-2xl sm:text-4xl font-black font-serif mt-2 text-white">
              समुदाय के प्रतिष्ठित एवं सत्यापित सदस्य
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              14,800+ सत्यापित प्रोफाइल्स। दोनों पक्षों की सहमति के बाद ही संपर्क विवरण साझा किए जाते हैं।
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15">
            <span className="text-2xl">🛡️</span>
            <div>
              <p className="text-xs font-bold text-white">100% Privacy Shield</p>
              <p className="text-[10px] text-slate-300">Masked Phone Numbers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Control Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 text-xs font-semibold">
        <div>
          <label className="block text-slate-700 font-bold mb-1.5">ज़िला चुनें (District)</label>
          <select 
            value={districtFilter} 
            onChange={(e) => setDistrictFilter(e.target.value)} 
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none text-xs focus:ring-2 focus:ring-orange-500 transition"
          >
            <option value="all">समस्त ज़िले (All Districts)</option>
            <option value="Patna">Patna (पटना)</option>
            <option value="Begusarai">Begusarai (बेगूसराय)</option>
            <option value="Varanasi">Varanasi (वाराणसी)</option>
            <option value="Muzaffarpur">Muzaffarpur (मुजफ्फरपुर)</option>
            <option value="Bengaluru">Bengaluru</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-700 font-bold mb-1.5">उद्देश्य फ़िल्टर (Purpose)</label>
          <select 
            value={purposeFilter} 
            onChange={(e) => setPurposeFilter(e.target.value)} 
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none text-xs focus:ring-2 focus:ring-orange-500 transition"
          >
            <option value="all">सभी उद्देश्य (All Purposes)</option>
            <option value="Career">Career & Jobs (करियर)</option>
            <option value="Education">Education & Mentors (शिक्षा)</option>
            <option value="Business">Business (व्यापार)</option>
            <option value="Help">Social Help & Blood (मदद)</option>
            <option value="Matrimonial">Matrimonial (वैवाहिक)</option>
          </select>
        </div>

        <div>
          <label className="block text-slate-700 font-bold mb-1.5">खोजें (Search Member)</label>
          <input
            type="text"
            placeholder="नाम, पेशा, गोत्र, कंपनी द्वारा खोजें..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none text-xs focus:ring-2 focus:ring-orange-500 transition"
          />
        </div>
      </div>

      {/* Results Header Counter */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
        <span>दिखा रहे हैं <strong>{filtered.length}</strong> सत्यापित सदस्य</span>
        <span className="text-[11px] text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200/60 font-bold">
          ⚡ रियल-टाइम सत्यापित
        </span>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filtered.map((m, i) => (
          <div key={i} className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4">
            <div className="space-y-3.5">
              <div className="flex items-start gap-3.5">
                <div className="relative flex-shrink-0">
                  <SmartImage src={m.avatar} alt={m.name} className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ring-2 ring-orange-100 shadow-sm" />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">✓</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate group-hover:text-orange-600 transition-colors">{m.name}</h4>
                  </div>
                  <p className="text-xs text-orange-700 font-semibold truncate mt-0.5">{m.profession}</p>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">{m.company} • 📍 {m.district}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                <span className="bg-orange-50 text-orange-800 font-bold px-2 py-0.5 rounded-full border border-orange-200/60">
                  गोत्र: {m.gotra || 'Kashyap'}
                </span>
                {(m.purposes || []).map((p, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-full">
                    {p}
                  </span>
                ))}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 pt-1">{m.bio}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex gap-2">
              <button
                onClick={() => { setSelectedItem(m); navigate('profile', m); }}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 text-xs font-bold transition text-center whitespace-nowrap"
              >
                प्रोफ़ाइल
              </button>
              <button
                onClick={() => { setSelectedItem(m); setActiveModal('connect'); }}
                className="flex-1 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20 text-center whitespace-nowrap"
              >
                उद्देश्य-आधारित जुड़ें →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
