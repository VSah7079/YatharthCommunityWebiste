import React, { useState } from 'react';

export default function BusinessPage({ showToast }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const businesses = [
    {
      name: "Magadh Diagnostic & Multispeciality Clinic",
      owner: "Dr. R.K. Sharma & Partners",
      category: "Healthcare",
      city: "Patna, Bihar",
      address: "Boring Road, Near Crossing, Patna",
      discount: "15% Community Discount",
      rating: 4.9,
      reviews: 148,
      desc: "State-of-the-art MRI, CT Scan, Pathology and specialized OPD consultations. Dedicated helpline for community patients."
    },
    {
      name: "Kashi Heritage Builders & Infrastructures",
      owner: "Vikramaditya Rai",
      category: "Construction",
      city: "Varanasi, UP",
      address: "Rathyatra Crossing, Mahmoorganj, Varanasi",
      discount: "Preferential Allotment & Rebate",
      rating: 4.8,
      reviews: 96,
      desc: "RERA registered residential towers, luxury villas and commercial complexes across Purvanchal with transparent documentation."
    },
    {
      name: "Mithila Agro-Ventures & Cold Storage",
      owner: "Sanjay Kumar Mishra",
      category: "Agriculture",
      city: "Begusarai / Samastipur",
      address: "NH-31 Industrial Area, Begusarai",
      discount: "Direct Farmer Support",
      rating: 4.9,
      reviews: 82,
      desc: "Modern controlled-atmosphere cold storage, agro-processing and solar-powered grain storage facilities."
    },
    {
      name: "Chanakya Legal & Corporate Advisory",
      owner: "Abhishek Kumar Mishra & Associates",
      category: "Legal & Advisory",
      city: "Patna / NCR",
      address: "Bailey Road, Near High Court, Patna",
      discount: "Free Initial Legal Consultation",
      rating: 4.9,
      reviews: 110,
      desc: "Corporate compliance, property title search, commercial contracts and arbitration legal services."
    }
  ];

  const categories = ['all', 'Healthcare', 'Construction', 'Agriculture', 'Legal & Advisory'];
  const filtered = businesses.filter(b => activeCategory === 'all' || b.category === activeCategory);

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-3">
        <span className="inline-block px-3.5 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
          🏢 व्यापार एवं उद्योग निर्देशिका • Community Business Network
        </span>
        <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">
          समुदाय के उद्यमों को बढ़ावा दें एवं सहयोग करें
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          स्वास्थ्य, रियल एस्टेट, कृषि उद्योग और कॉर्पोरेट सेवाओं में समुदाय-स्वामित्व वाले 640+ व्यवसाय। सदस्यों के लिए विशेष छूट एवं सीधी पूछताछ।
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <span className="text-slate-500 py-1">श्रेणी (Category):</span>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className={`px-4 py-2 rounded-xl transition ${activeCategory === c ? 'bg-orange-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-orange-50'}`}
          >
            {c === 'all' ? 'सभी व्यवसाय (All)' : c}
          </button>
        ))}
      </div>

      {/* Business Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {filtered.map((b, i) => (
          <div key={i} className="group bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200/60 text-[10px] font-bold">
                  {b.category}
                </span>
                <span className="text-xs font-bold text-orange-700 bg-orange-50/60 px-2.5 py-0.5 rounded-full border border-orange-200/40">
                  ⭐ {b.rating} ({b.reviews} समीक्षाएं)
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{b.name}</h3>
                <p className="text-xs text-slate-500 font-semibold mt-1">
                  स्वामी: <strong className="text-slate-800">{b.owner}</strong> • 📍 {b.city}
                </p>
              </div>

              <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200">
                🎁 {b.discount}
              </span>

              <p className="text-xs text-slate-600 leading-relaxed">{b.desc}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500 truncate max-w-xs">{b.address}</span>
              <button
                onClick={() => showToast(`Business inquiry sent to ${b.name}!`, "success")}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20 text-center whitespace-nowrap"
              >
                सीधी पूछताछ भेजें (Send Inquiry) →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
