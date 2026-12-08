import React from 'react';
import SmartImage from '../components/SmartImage';

export default function EducationPage({ showToast }) {
  const mentors = [
    { 
      name: "Prerna Thakur, IAS", 
      role: "UPSC Civil Services Guidance", 
      rank: "AIR 24, CSE • Assistant Collector", 
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      sessions: "140+ Aspirants Mentored",
      desc: "Monthly answer writing review sessions, optional subject selection strategy and personality test orientation for youth." 
    },
    { 
      name: "Saurabh Pandey", 
      role: "FAANG & Tech Career Mentorship", 
      rank: "Engineering Lead @ Google Cloud", 
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      sessions: "210+ Students Guided",
      desc: "System design mock interviews, Data Structures & Algorithms roadmap, and direct referral guidance for CS students." 
    },
    { 
      name: "Dr. Ananya Sharma", 
      role: "NEET & Medical Research Career", 
      rank: "AIIMS Patna • Cardiologist", 
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      sessions: "95+ Doctors Mentored",
      desc: "Pre-medical NEET strategy, career specialization pathways after MBBS, and public health research fellowships." 
    },
    { 
      name: "Abhishek Kumar Mishra", 
      role: "Judiciary & Law Mentorship", 
      rank: "Senior Advocate • Patna High Court", 
      avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80",
      sessions: "60+ Law Students Mentored",
      desc: "Bihar Judicial Services (BJS) preparation, CLAT guidance, and court internship opportunities for community students." 
    }
  ];

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-3">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/20 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider backdrop-blur-md">
          🎓 शिक्षा एवं मार्गदर्शन • Education & Mentors
        </span>
        <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">
          UPSC, IIT, मेडिकल एवं उच्च शिक्षा में युवाओं का मार्गदर्शन
        </h1>
        <p className="text-xs sm:text-sm text-orange-50 max-w-2xl leading-relaxed">
          समाज के प्रतिष्ठित IAS, IPS, प्रोफेसर, चिकित्सक और शीर्ष सॉफ्टवेयर इंजीनियर्स द्वारा निःशुल्क 1:1 मार्गदर्शन एवं करियर परामर्श।
        </p>
      </div>

      {/* Mentors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {mentors.map((m, i) => (
          <div key={i} className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <SmartImage src={m.avatar} alt={m.name} className="w-14 h-14 rounded-2xl ring-2 ring-orange-100 shadow-sm flex-shrink-0" />
                <div className="min-w-0">
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-orange-600 transition-colors truncate">{m.name}</h4>
                  <p className="text-[11px] text-orange-700 font-semibold truncate">{m.role}</p>
                  <p className="text-[10px] text-slate-400 truncate">{m.rank}</p>
                </div>
              </div>

              <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                ✓ {m.sessions}
              </span>

              <p className="text-xs text-slate-600 leading-relaxed pt-1">{m.desc}</p>
            </div>

            <button
              onClick={() => showToast(`1:1 Mentorship session requested with ${m.name}.`, "success")}
              className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition shadow-md shadow-orange-600/20 text-center"
            >
              मार्गदर्शन सत्र बुक करें (Book 1:1) →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
