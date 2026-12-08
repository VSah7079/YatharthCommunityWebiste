import React, { useState } from 'react';
import SmartImage from '../components/SmartImage';

export default function MatrimonialPage({ matrimonial = [], showToast, setActiveModal }) {
  const [genderFilter, setGenderFilter] = useState('all');

  const defaultProfiles = matrimonial.length > 0 ? matrimonial : [
    {
      name: "Ayush Kumar Sharma",
      gender: "groom",
      age: 28,
      height: "5' 11\"",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      profession: "Product Manager at Fintech Unicorn",
      income: "₹38 LPA",
      education: "B.Tech (IIT Kanpur), MBA (IIM Lucknow)",
      gotra: "Shandilya",
      nativePlace: "Patna, Bihar",
      currentCity: "Mumbai / Bengaluru",
      familyBackground: "Father is Retired Joint Secretary (Bihar Govt), Mother is Senior Educator.",
      preferences: "Looking for an educated, cultured partner from a respectable family with mutual values."
    },
    {
      name: "Pooja Rai",
      gender: "bride",
      age: 26,
      height: "5' 5\"",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      profession: "Assistant Commissioner (State Taxes - BPSC)",
      income: "₹14 LPA + Govt Perks",
      education: "M.A. Economics (Delhi School of Economics)",
      gotra: "Bharadwaj",
      nativePlace: "Begusarai, Bihar",
      currentCity: "Patna, Bihar",
      familyBackground: "Father is Civil Contractor & Landowner, Brother is Software Architect in London.",
      preferences: "Seeking a well-educated, ambitious partner with grounded family values."
    },
    {
      name: "Rohan Kumar Mishra",
      gender: "groom",
      age: 29,
      height: "6' 0\"",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      profession: "Senior AI Research Scientist",
      income: "₹45 LPA",
      education: "M.S. & Ph.D. (IISc Bangalore)",
      gotra: "Kashyap",
      nativePlace: "Varanasi, UP",
      currentCity: "Hyderabad / Pune",
      familyBackground: "Grandfather was Renowned Sanskrit Scholar, Father is Chief Medical Officer (Retd).",
      preferences: "Looking for a career-oriented, intellectually minded life partner."
    },
    {
      name: "Dr. Shweta Sharma",
      gender: "bride",
      age: 27,
      height: "5' 6\"",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      profession: "Radiologist / MD Resident",
      income: "₹22 LPA",
      education: "MBBS, MD Radio-diagnosis (AIIMS)",
      gotra: "Vatsa",
      nativePlace: "Darbhanga / Muzaffarpur",
      currentCity: "New Delhi",
      familyBackground: "Both parents are Doctors in Senior State Health Cadre.",
      preferences: "Seeking a respectful, broad-minded doctor or civil service/corporate professional."
    }
  ];

  const filtered = defaultProfiles.filter(p => genderFilter === 'all' || p.gender === genderFilter);

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      
      {/* Heritage Royal Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider backdrop-blur-md">
            💍 वैवाहिक संबंध • Consent-First Matrimonial
          </span>
          <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">
            गरिमापूर्ण, सुसंस्कृत एवं प्रामाणिक वैवाहिक रिश्ते
          </h1>
          <p className="text-xs sm:text-sm text-orange-50 leading-relaxed">
            गोत्र मिलान, सत्यापित पारिवारिक पृष्ठभूमि, और पूर्ण गोपनीयता संरक्षण। दोनों परिवारों की आपसी सहमति के बाद ही व्यक्तिगत संपर्क विवरण साझा किए जाते हैं।
          </p>
        </div>
      </div>

      {/* Filter Tabs & Privacy Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="text-slate-500 py-1">फ़िल्टर:</span>
          <button 
            onClick={() => setGenderFilter('all')} 
            className={`px-4 py-2 rounded-xl transition ${genderFilter === 'all' ? 'bg-orange-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-orange-50'}`}
          >
            सभी संबंध ({defaultProfiles.length})
          </button>
          <button 
            onClick={() => setGenderFilter('bride')} 
            className={`px-4 py-2 rounded-xl transition ${genderFilter === 'bride' ? 'bg-orange-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-orange-50'}`}
          >
            कन्या पक्ष / Brides
          </button>
          <button 
            onClick={() => setGenderFilter('groom')} 
            className={`px-4 py-2 rounded-xl transition ${genderFilter === 'groom' ? 'bg-orange-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-orange-50'}`}
          >
            वर पक्ष / Grooms
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <span>🔒 100% गोपनीयता सुरक्षित • गोत्र मिलान सत्यापन</span>
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {filtered.map((p, i) => (
          <div key={i} className="group bg-white rounded-3xl p-5 sm:p-8 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-5">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-6">
              <div className="relative flex-shrink-0">
                <SmartImage src={p.photo} alt={p.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl ring-4 ring-orange-100 shadow-md" />
                <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">✓ Verified</span>
              </div>
              <div className="space-y-1.5 w-full">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${p.gender === 'bride' ? 'bg-orange-50 text-orange-800 border border-orange-200' : 'bg-slate-100 text-slate-800 border border-slate-200'}`}>
                    {p.gender === 'bride' ? 'Bride (कन्या)' : 'Groom (वर)'} • {p.age} Yrs ({p.height})
                  </span>
                  <span className="text-[10px] font-bold text-orange-800 bg-orange-50/80 px-2.5 py-0.5 rounded-full border border-orange-200/60">
                    गोत्र: {p.gotra}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{p.name}</h3>
                <p className="text-xs text-orange-700 font-semibold">{p.profession}</p>
                <p className="text-xs text-slate-500">{p.education}</p>
                <p className="text-xs font-bold text-slate-800">पैकेज: <span className="text-orange-700">{p.income}</span></p>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-orange-50/40 border border-orange-100/70 text-xs grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div><span className="text-slate-400">मूल स्थान (Ancestral):</span> <strong className="text-slate-800">{p.nativePlace}</strong></div>
              <div><span className="text-slate-400">वर्तमान निवास:</span> <strong className="text-slate-800">{p.currentCity}</strong></div>
              <div className="sm:col-span-2 pt-1 border-t border-orange-100/50">
                <span className="text-slate-400">पारिवारिक पृष्ठभूमि:</span> <span className="text-slate-700 font-medium">{p.familyBackground}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3 rounded-2xl border border-slate-100">
              "{p.preferences}"
            </p>

            <button
              onClick={() => showToast(`Private matrimonial interest sent to family of ${p.name}.`, "success")}
              className="w-full py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition shadow-md shadow-orange-600/20 text-center"
            >
              सहमति-आधारित रुचि भेजें (Send Private Interest) →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
