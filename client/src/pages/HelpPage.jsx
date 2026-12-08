import React, { useState } from 'react';

export default function HelpPage({ helpCases = [], showToast, setActiveModal }) {
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('all');

  const defaultCases = helpCases.length > 0 ? helpCases : [
    {
      title: "Urgent: Medical Assistance for Liver Transplant of Master Priyanshu (Age 11)",
      category: "Emergency Medical Aid",
      beneficiary: "Priyanshu (Son of Late Rajesh Sharma, Farmer from Teghra, Begusarai)",
      hospital: "ILBS Hospital, New Delhi",
      targetAmount: 450000,
      raisedAmount: 345000,
      urgency: "HIGH / URGENT",
      story: "11-year-old Priyanshu has acute liver failure requiring immediate transplant. Samaj Connect community fund is bridging remaining treatment costs directly to hospital."
    },
    {
      title: "Cardiac Surgery Support for Meritorious Student Saurav Mishra (Age 19)",
      category: "Critical Cardiac Aid",
      beneficiary: "Saurav Mishra (B.Tech 2nd Year, Patna)",
      hospital: "AIIMS Patna",
      targetAmount: 250000,
      raisedAmount: 185000,
      urgency: "CRITICAL",
      story: "Emergency valve replacement surgery required. Family has exhausted local resources; community contribution ensures surgery proceeds without delay."
    }
  ];

  const bloodDonors = [
    { name: "Rajat Sharma", bloodGroup: "O+", district: "Patna", phone: "+91 98350 11223", lastDonated: "4 months ago" },
    { name: "Amitabh Rai", bloodGroup: "B+", district: "Patna", phone: "+91 94310 99881", lastDonated: "Ready" },
    { name: "Manish Pandey", bloodGroup: "O-", district: "Begusarai", phone: "+91 97712 33445", lastDonated: "Rare Donor" },
    { name: "Siddharth Mishra", bloodGroup: "AB+", district: "Varanasi", phone: "+91 98721 55667", lastDonated: "Ready" },
    { name: "Alok Kumar", bloodGroup: "A+", district: "Muzaffarpur", phone: "+91 94301 77889", lastDonated: "6 months ago" },
    { name: "Dr. Vikas Sharma", bloodGroup: "O+", district: "Darbhanga", phone: "+91 98352 44332", lastDonated: "Ready" }
  ];

  const bloodGroups = ['all', 'O+', 'B+', 'A+', 'AB+', 'O-'];
  const filteredDonors = bloodDonors.filter(d => selectedBloodGroup === 'all' || d.bloodGroup === selectedBloodGroup);

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-8 sm:space-y-12">
      
      {/* Emergency Blood SOS Box */}
      <div className="relative overflow-hidden bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
              <span>EMERGENCY BLOOD NETWORK (रक्तदाता नेटवर्क)</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-serif leading-snug text-white">
              तत्काल रक्त आवश्यकता? अपने ज़िले के दाताओं से तुरंत जुड़ें
            </h2>
            <p className="text-xs sm:text-sm text-rose-100 max-w-2xl leading-relaxed">
              1,200+ पंजीकृत एवं सक्रिय समुदाय रक्तदाता। आपात स्थिति में बिना किसी बिचौलिए के सीधे संपर्क करें।
            </p>
          </div>

          <button
            onClick={() => showToast("Blood donor registration form opened.", "info")}
            className="self-start sm:self-auto px-5 py-3 rounded-2xl bg-white text-red-700 font-bold text-xs sm:text-sm hover:bg-rose-50 transition shadow-lg flex-shrink-0"
          >
            + रक्तदाता बनें (Register as Donor)
          </button>
        </div>

        {/* Blood Group Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/20 text-xs font-bold">
          <span className="text-rose-100 py-1">रक्त समूह (Blood Group):</span>
          {bloodGroups.map((bg) => (
            <button
              key={bg}
              onClick={() => setSelectedBloodGroup(bg)}
              className={`px-3.5 py-1.5 rounded-xl transition text-xs ${selectedBloodGroup === bg ? 'bg-white text-red-700 font-extrabold shadow-sm' : 'bg-white/20 hover:bg-white/30 text-white'}`}
            >
              {bg === 'all' ? 'समस्त रक्त समूह (All)' : bg}
            </button>
          ))}
        </div>

        {/* Blood Donors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 pt-2">
          {filteredDonors.map((d, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between border border-white/20 gap-3 hover:bg-white/15 transition">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-white text-red-700 font-black flex items-center justify-center text-xs shadow-xs">
                    {d.bloodGroup}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{d.name}</p>
                    <p className="text-[11px] text-rose-100 truncate">📍 {d.district} • {d.lastDonated}</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => showToast(`Emergency contact for ${d.name}: ${d.phone}`, "info")}
                className="px-3.5 py-2 rounded-xl bg-white text-red-700 font-bold text-xs hover:bg-rose-50 transition flex-shrink-0 shadow-xs whitespace-nowrap"
              >
                Call / SOS
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Aid Cases */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] sm:text-xs uppercase font-extrabold text-orange-700 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/80">
              Audited Medical Aid
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif mt-2">
              सत्यापित सहयोग एवं आपातकालीन चिकित्सा सहायता
            </h3>
            <p className="text-xs text-slate-500 mt-1">प्रत्येक प्रकरण का सत्यापन मेडिकल रसीदों एवं अस्पताल आईडी के आधार पर किया जाता है।</p>
          </div>
          <span className="text-xs text-slate-500 font-medium">100% डायरेक्ट अस्पताल भुगतान • 80G आयकर छूट</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
          {defaultCases.map((c, i) => {
            const pct = Math.min(100, Math.round((c.raisedAmount / c.targetAmount) * 100));
            return (
              <div key={i} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 hover:border-orange-300 hover:shadow-xl transition-all flex flex-col justify-between space-y-5">
                <div className="space-y-3.5">
                  <div className="flex justify-between items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-[10px] sm:text-xs font-bold border border-rose-200/70">
                      ⚡ {c.urgency}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      ✓ अस्पताल द्वारा सत्यापित
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">{c.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{c.story}</p>
                  <p className="text-xs text-slate-700 font-medium">
                    <strong>संस्थान / अस्पताल:</strong> {c.hospital}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-orange-50/40 border border-orange-100/60 space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-orange-700">₹{c.raisedAmount.toLocaleString()} एकत्र ({pct}%)</span>
                      <span className="text-slate-500">लक्ष्य: ₹{c.targetAmount.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-200/80 overflow-hidden">
                      <div className="h-full bg-orange-600 rounded-full transition-all duration-500" style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500">पारदर्शी बैंक रसीद उपलब्ध</span>
                  <button
                    onClick={() => setActiveModal('donation')}
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-600/20 text-center transition"
                  >
                    सहयोग करें / Donate (80G Tax Free) →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
