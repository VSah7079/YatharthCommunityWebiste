import React, { useState } from 'react';

export default function AchievementsPage({ showToast }) {
  const [filter, setFilter] = useState('all');
  const [nominateModal, setNominateModal] = useState(false);

  const luminaries = [
    {
      id: 1,
      name: "Dr. Sachchidananda Sinha",
      era: "1871 – 1950",
      title: "First President, Constituent Assembly of India",
      domain: "Nation Building & Constitution",
      category: "history",
      quote: "A distinguished jurist, parliamentarian, and pioneer whose advocacy created the state of Bihar.",
      desc: "Inaugural President of the Constituent Assembly that drafted the Constitution of India. Vice Chancellor of Patna University, editor of Hindustan Review, and respected legal luminary who shaped modern Indian constitutionalism.",
      tags: ["Constituent Assembly", "Patna University", "Legal Luminary"],
      symbol: "⚖️"
    },
    {
      id: 2,
      name: "Swami Sahajanand Saraswati",
      era: "1889 – 1950",
      title: "Founder, All India Kisan Sabha & Freedom Fighter",
      domain: "Peasant Rights & Agrarian Justice",
      category: "history",
      quote: "क्रांति की धुरी किसान और मजदूर हैं। (The fulcrum of revolution is the peasant and worker).",
      desc: "Fearless ascetic, intellectual powerhouse, and mass leader who mobilized millions of farmers against feudal atrocities. Authored groundbreaking texts on peasant rights and social equity that guided India's post-independence land reforms.",
      tags: ["Kisan Sabha", "Freedom Movement", "Agrarian Reforms"],
      symbol: "🌾"
    },
    {
      id: 3,
      name: "Ramdhari Singh 'Dinkar'",
      era: "1908 – 1974",
      title: "Rashtrakavi • Jnanpith & Padma Bhushan Awardee",
      domain: "Nationalist Literature & Poetry",
      category: "literature",
      quote: "सिंहासन खाली करो कि जनता आती है! (Vacate the throne, for the people arrive!)",
      desc: "Iconic poet of national awakening and valor. Masterpieces like 'Rashmirathi', 'UrVashi', and 'Kurukshetra' voiced timeless moral questions, national pride, and democratic courage. Nominated to the Rajya Sabha for three successive terms.",
      tags: ["Rashtrakavi", "Rashmirathi", "Jnanpith Award"],
      symbol: "✒️"
    },
    {
      id: 4,
      name: "Sir Ganesh Dutt Singh",
      era: "1868 – 1943",
      title: "Statesman & Educational Philanthropist",
      domain: "Higher Education & Public Health",
      category: "history",
      quote: "Donated his entire ministerial salary to create trusts for underprivileged students.",
      desc: "Minister of Local Self-Government in Bihar and Orissa. Established Patna Medical College & Hospital (PMCH) and donated over ₹3 Lakhs in the 1920s to fund scholarships for thousands of underprivileged students in higher education.",
      tags: ["PMCH Patna", "Endowment Trust", "Education Pioneer"],
      symbol: "🏛️"
    },
    {
      id: 5,
      name: "Alok Kumar (IAS - 2025)",
      era: "Modern Trailblazer",
      title: "Rank 14, UPSC Civil Services Examination",
      domain: "Public Administration & Governance",
      category: "civil",
      quote: "True empowerment begins when community education reaches the most remote village.",
      desc: "Born in a farming family in Begusarai. After graduating from NIT Patna, cleared the prestigious UPSC Civil Services in his second attempt. Actively conducts free weekend answer-writing guidance for youth on Samaj Connect.",
      tags: ["AIR 14 UPSC", "Begusarai", "Youth Mentorship"],
      symbol: "⭐"
    },
    {
      id: 6,
      name: "Dr. Ananya Sharma (MD, DM)",
      era: "Modern Trailblazer",
      title: "Lead Interventional Cardiologist @ AIIMS",
      domain: "Medical Sciences & Healthcare",
      category: "tech",
      quote: "Dedicated to preventive cardiac care and zero-delay emergency community medical response.",
      desc: "Gold medalist from KGMC and AIIMS. Has performed over 1,500 complex coronary angioplasties and authored 40+ international research papers. Mentors medical students and spearheads the Samaj Emergency Blood SOS network.",
      tags: ["AIIMS", "Cardiology", "Emergency SOS Lead"],
      symbol: "🩺"
    }
  ];

  const filteredLuminaries = filter === 'all'
    ? luminaries
    : luminaries.filter(l => l.category === filter);

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white p-6 sm:p-10 border border-slate-800 shadow-2xl">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] sm:text-xs font-black tracking-wide uppercase">
              👑 Hall of Fame • प्रतिभा एवं गौरव
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-orange-600/30 text-orange-300 border border-orange-500/30 text-[10px] font-bold">
              Living Heritage
            </span>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight">
              Community Luminaries & Achievers
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              Celebrating our historic nation-builders, freedom fighters, litterateurs, civil servants, and scientists who inspire generations of Bhumihar-Brahmin youth.
            </p>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-amber-400">100+ Years</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Legacy of Nation Building</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-white">400+ Civil</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Servants & Magistrates</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-orange-400">Rashtrakavi</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Immortal Literary Heritage</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-emerald-400">Mentorship</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Active Guidance to Youth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Nomination CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'All Luminaries (सभी विभूतियां)' },
            { id: 'history', label: '🏛️ Nation Builders & Kisan Sabha' },
            { id: 'literature', label: '✒️ Literature & Dinkar Legacy' },
            { id: 'civil', label: '⭐ Civil Services (IAS/IPS)' },
            { id: 'tech', label: '🔬 Science, Medicine & Tech' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                filter === t.id
                  ? 'bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-600/20'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setNominateModal(true)}
          className="px-4 py-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold hover:bg-orange-100 transition whitespace-nowrap self-start sm:self-auto flex items-center gap-1.5"
        >
          <span>✨</span>
          <span>Nominate an Achiever</span>
        </button>
      </div>

      {/* Luminaries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredLuminaries.map(lum => (
          <div
            key={lum.id}
            className="bg-white rounded-3xl border border-slate-200 hover:border-orange-300 hover:shadow-xl transition flex flex-col justify-between overflow-hidden group"
          >
            <div className="p-5 sm:p-6 space-y-4">
              
              {/* Card Header */}
              <div className="flex justify-between items-start gap-2">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 border border-orange-200 flex items-center justify-center text-2xl group-hover:scale-110 transition flex-shrink-0">
                  {lum.symbol}
                </span>
                <div className="text-right">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold text-[10px]">
                    {lum.era}
                  </span>
                  <p className="text-[10px] text-orange-600 font-bold mt-1 uppercase tracking-wider">{lum.domain}</p>
                </div>
              </div>

              {/* Title & Name */}
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-orange-600 transition font-serif">
                  {lum.name}
                </h3>
                <p className="text-xs font-bold text-slate-700">{lum.title}</p>
              </div>

              {/* Quote Highlight */}
              <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-100 italic text-xs text-orange-950 font-serif leading-relaxed">
                "{lum.quote}"
              </div>

              {/* Bio Summary */}
              <p className="text-xs text-slate-600 leading-relaxed font-light">
                {lum.desc}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {lum.tags.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-600 font-medium">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="p-4 sm:p-5 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => showToast(`Inspiring tribute for ${lum.name} shared to community feed!`, "success")}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 transition flex items-center gap-1"
              >
                <span>↗ Share Legacy</span>
              </button>
              <button
                onClick={() => showToast(`Full biographical archive for ${lum.name} opened.`, "info")}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-bold text-slate-700 transition shadow-2xs"
              >
                Read Biography →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Legacy Preservation Note */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-3xl p-6 sm:p-8 border border-orange-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <h4 className="text-base font-bold text-slate-900">
            Digital Archival & Oral History Project
          </h4>
          <p className="text-xs text-slate-600">
            Have historic photographs, rare letters, or family records of community leaders and freedom fighters? Help us preserve our community heritage for future generations.
          </p>
        </div>
        <button
          onClick={() => showToast("Oral History submission form opened.", "info")}
          className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-600/20 whitespace-nowrap transition flex-shrink-0"
        >
          Contribute Archive Data →
        </button>
      </div>

      {/* Nomination Modal */}
      {nominateModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl relative">
            <button
              onClick={() => setNominateModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg font-bold"
            >
              ✕
            </button>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">Nominate a Community Achiever</h3>
              <p className="text-xs text-slate-500">Nominate civil service rankers, distinguished scholars, doctors, or grassroots champions.</p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Nominee Full Name *</label>
                <input type="text" placeholder="e.g. Dr. Rameshwar Sharma" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Field / Achievement *</label>
                <input type="text" placeholder="e.g. UPSC AIR 25 / Padma Shri / AIIMS Director" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">District / Hometown</label>
                <input type="text" placeholder="e.g. Begusarai, Muzaffarpur, Patna" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Brief Summary of Contribution</label>
                <textarea rows="3" placeholder="Key contributions and public service..." className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none"></textarea>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setNominateModal(false)}
                className="w-1/2 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setNominateModal(false);
                  showToast("Nomination submitted to Central Editorial Committee!", "success");
                }}
                className="w-1/2 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20"
              >
                Submit Nomination →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}