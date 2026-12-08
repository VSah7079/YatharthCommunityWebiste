import React, { useState } from 'react';

export default function JobsPage({ jobs = [], showToast, setActiveModal }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const defaultJobs = jobs.length > 0 ? jobs : [
    {
      title: "Senior Full-Stack Engineer (React / Node / Go)",
      company: "Purvanchal Tech Ventures",
      postedBy: "Saurabh Pandey",
      referrerRole: "Engineering Lead @ Google Cloud",
      location: "Bengaluru / Remote",
      salary: "₹24,00,000 - ₹35,00,000 / year",
      experience: "4-7 years",
      category: "Engineering & IT",
      type: "Full-Time",
      skills: ["React", "Node.js", "Go", "Kubernetes", "AWS"],
      description: "Looking for talented engineers to lead high-throughput microservices. Direct internal referral offered."
    },
    {
      title: "Resident Medical Officer / Junior Consultant",
      company: "Shree Krishna Memorial Hospital",
      postedBy: "Dr. Ananya Sharma",
      referrerRole: "Associate Professor @ AIIMS Patna",
      location: "Patna, Bihar",
      salary: "₹15,00,000 - ₹22,00,000 / year",
      experience: "2-5 years (MBBS / MD)",
      category: "Healthcare",
      type: "Full-Time",
      skills: ["Critical Care", "OPD", "Emergency Medicine"],
      description: "Prestigious multi-speciality hospital expanding critical care team. Immediate joining available with community referral."
    },
    {
      title: "Investment Banking Associate (M&A / Valuation)",
      company: "Magadh Capital Partners",
      postedBy: "Vikramaditya Rai",
      referrerRole: "Director of Infrastructure",
      location: "Mumbai / NCR",
      salary: "₹20,00,000 - ₹28,00,000 / year",
      experience: "3-5 years (CA / MBA)",
      category: "Finance",
      type: "Full-Time",
      skills: ["Financial Modeling", "Valuation", "Due Diligence"],
      description: "Boutique investment bank advising high-growth enterprises across India. Direct partner referral."
    }
  ];

  const categories = ['all', 'Engineering & IT', 'Healthcare', 'Finance'];
  const filteredJobs = defaultJobs.filter(j => selectedCategory === 'all' || j.category === selectedCategory);

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            💼 रेफ़रल-आधारित रोज़गार मंच • Community Job Board
          </span>
          <h1 className="text-2xl sm:text-4xl font-black font-serif text-white">
            समुदाय के वरिष्ठ पेशेवरों द्वारा डायरेक्ट एम्प्लॉई रेफ़रल
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            शीर्ष MNCs, AIIMS, अस्पतालों एवं कॉर्पोरेट कंपनियों में कार्यरत समाज के सदस्यों द्वारा सीधे आंतरिक रेफ़रल प्राप्त करें।
          </p>
        </div>

        <button
          onClick={() => setActiveModal('resume')}
          className="self-start md:self-auto px-5 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-bold transition flex items-center gap-2 shadow-lg shadow-orange-600/25 flex-shrink-0"
        >
          <span>🎙️</span>
          <span>AI Resume & Bio Builder</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <span className="text-slate-500 py-1">श्रेणी (Category):</span>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`px-4 py-2 rounded-xl transition ${selectedCategory === c ? 'bg-orange-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-orange-50'}`}
          >
            {c === 'all' ? 'सभी नौकरियां (All Jobs)' : c}
          </button>
        ))}
      </div>

      {/* Jobs Listing */}
      <div className="space-y-4 sm:space-y-5">
        {filteredJobs.map((j, i) => (
          <div key={i} className="group bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200/60 text-[10px] font-bold">
                  {j.category}
                </span>
                <span className="text-xs font-semibold text-slate-500">• {j.type}</span>
                <span className="text-xs text-slate-400">• अनुभव: {j.experience}</span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{j.title}</h3>
                <p className="text-xs text-slate-600 font-medium mt-1">
                  🏢 <strong>{j.company}</strong> • 📍 {j.location} • 💰 <strong className="text-orange-700 text-sm font-bold">{j.salary}</strong>
                </p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{j.description}</p>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(j.skills || []).map((sk, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-lg text-[10px] font-medium">
                    {sk}
                  </span>
                ))}
              </div>

              {/* Referrer Champion Callout */}
              <div className="p-3 rounded-2xl bg-orange-50/50 border border-orange-100/70 text-xs flex items-center justify-between">
                <div>
                  <span className="text-slate-500">आंतरिक रेफ़रल प्रदाता: </span>
                  <strong className="text-slate-900">{j.postedBy}</strong>
                  <span className="text-slate-400 text-[11px] block sm:inline sm:ml-2">({j.referrerRole})</span>
                </div>
                <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-200 flex-shrink-0">✓ Verified Referrer</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-56 flex-shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
              <button
                onClick={() => showToast(`Referral request sent to ${j.postedBy} at ${j.company}!`, "success")}
                className="w-full px-5 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20 text-center"
              >
                Request Referral (रेफ़रल मांगें) →
              </button>
              <button
                onClick={() => showToast("Application submitted with verified Samaj Connect profile.", "success")}
                className="w-full px-5 py-2.5 rounded-2xl border border-slate-200 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300 text-slate-700 text-xs font-bold transition text-center"
              >
                1-Click Apply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
