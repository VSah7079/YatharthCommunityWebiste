import React, { useState } from 'react';

export default function EventsPage({ showToast }) {
  const [filter, setFilter] = useState('all');
  const [selectedPass, setSelectedPass] = useState(null);

  const events = [
    {
      id: 1,
      title: "All India Bhumihar-Brahmin Maha-Sammelan 2026",
      subtitle: "अखिल भारतीय भूमिहार-ब्राह्मण महासम्मेलन (राष्ट्रीय अधिवेशन)",
      category: "conference",
      categoryLabel: "National Conference",
      dateDay: "20",
      dateMonth: "DEC",
      dateYear: "2026",
      time: "10:00 AM – 5:00 PM IST",
      venue: "Bapu Sabhagar, Gyan Parisar, Gandhi Maidan, Patna, Bihar",
      mapHint: "Near Biscomaun Bhawan, Patna",
      mode: "In-Person + Live Webcast",
      capacity: 2500,
      registered: 1840,
      speakers: [
        { name: "Hon'ble Justice (Retd.) S. K. Sharma", role: "Keynote Speaker" },
        { name: "Prof. Arvind Kumar", role: "Former Vice Chancellor" },
        { name: "Alok Kumar (IAS)", role: "Youth Session Chair" }
      ],
      agenda: "Keynote on digital economic empowerment, felicitation of meritorious UPSC & IIT students, launching Samaj Higher Education Endowment Fund.",
      badge: "Flagship Annual Conclave"
    },
    {
      id: 2,
      title: "UPSC & BPSC Civil Services Strategy Masterclass",
      subtitle: "प्रशासनिक सेवा मार्गदर्शन एवं उत्तर-लेखन कार्यशाला",
      category: "webinar",
      categoryLabel: "Mentorship Webinar",
      dateDay: "28",
      dateMonth: "NOV",
      dateYear: "2026",
      time: "6:00 PM – 8:30 PM IST",
      venue: "Samaj Connect Virtual Auditorium (Zoom & YouTube Live)",
      mapHint: "Interactive Q&A Session Included",
      mode: "Online / Virtual Stream",
      capacity: 1500,
      registered: 1120,
      speakers: [
        { name: "Alok Kumar (IAS - AIR 14)", role: "Civil Services Mentor" },
        { name: "Rajnish Pandey (IPS)", role: "Guest Speaker" }
      ],
      agenda: "Comprehensive roadmap for GS answer writing, essay paper scoring, optional subject strategy, and interview preparation for community youth.",
      badge: "High Demand"
    },
    {
      id: 3,
      title: "Samaj Tech & Startups Conclave — Bengaluru Chapter",
      subtitle: "सॉफ्टवेयर इंजीनियर्स, फाउंडर्स एवं टेक प्रोफेशनल्स मीट",
      category: "meetup",
      categoryLabel: "Professional Conclave",
      dateDay: "12",
      dateMonth: "JAN",
      dateYear: "2027",
      time: "2:00 PM – 7:00 PM IST",
      venue: "Purvanchal Innovation Center, Outer Ring Road, Bellandur, Bengaluru",
      mapHint: "Near Ecospace Tech Park",
      mode: "In-Person Meetup & Dinner",
      capacity: 400,
      registered: 310,
      speakers: [
        { name: "Saurabh Pandey", role: "Engineering Lead @ Google" },
        { name: "Vikramaditya Rai", role: "Founder & Angel Investor" }
      ],
      agenda: "Direct internal job referrals, seed funding pitch circle for community startup founders, AI & cloud architecture panel discussion.",
      badge: "Networking Dinner"
    },
    {
      id: 4,
      title: "Vasant Utsav & Saraswati Vandana Cultural Gathering",
      subtitle: "सांस्कृतिक उत्सव, कवि सम्मेलन एवं प्रतिभा सम्मान",
      category: "cultural",
      categoryLabel: "Cultural & Heritage",
      dateDay: "14",
      dateMonth: "FEB",
      dateYear: "2027",
      time: "4:00 PM – 9:00 PM IST",
      venue: "Shri Krishna Memorial Hall, Lodipur, Patna, Bihar",
      mapHint: "Patna Central",
      mode: "In-Person Gathering",
      capacity: 1200,
      registered: 890,
      speakers: [
        { name: "Pt. Vidyadhar Sharma", role: "Vedic Scholar" },
        { name: "Kavi Dr. Shailesh Pandey", role: "Rashtrakavi Dinkar Tribute" }
      ],
      agenda: "Poetic recitations honoring Ramdhari Singh 'Dinkar', traditional folk classical sangeet, and youth cultural awards ceremony.",
      badge: "Family Gathering"
    }
  ];

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(e => e.category === filter);

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 text-white p-6 sm:p-10 border border-slate-800 shadow-2xl">
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-600/30 text-orange-300 border border-orange-500/30 text-[10px] sm:text-xs font-black tracking-wide uppercase">
              🏛️ Official Community Calendar 2026-27
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
              ✓ Verified Organizers
            </span>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight">
              Community Events & Conclaves
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              Connect in person and virtually. Attend national sammelans, civil services guidance workshops, corporate tech conclaves, and cultural gatherings across India.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-orange-400">4 Major</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Upcoming Gatherings</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-white">4,160+</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Confirmed Attendees</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-emerald-400">100% Free</p>
              <p className="text-[10px] sm:text-xs text-slate-400">Digital Entry Passes</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10">
              <p className="text-xl sm:text-2xl font-black text-amber-300">Live Webcast</p>
              <p className="text-[10px] sm:text-xs text-slate-400">For Outstation Members</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'all', label: 'All Conclaves & Events' },
          { id: 'conference', label: '🏛️ Conferences (महासम्मेलन)' },
          { id: 'webinar', label: '🎓 Webinars & Civil Prep' },
          { id: 'meetup', label: '💼 Tech & Founders Conclave' },
          { id: 'cultural', label: '🪔 Cultural & Saraswati Utsav' }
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

      {/* Events List */}
      <div className="space-y-5">
        {filteredEvents.map(evt => {
          const percentBooked = Math.round((evt.registered / evt.capacity) * 100);
          return (
            <div
              key={evt.id}
              className="bg-white rounded-3xl border border-slate-200 hover:border-orange-300 hover:shadow-xl transition overflow-hidden group"
            >
              <div className="p-5 sm:p-7 flex flex-col lg:flex-row gap-6 lg:items-center justify-between">
                
                {/* Left: Date Block & Details */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 flex-1">
                  
                  {/* Big Date Badge */}
                  <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-100/70 border border-orange-200/80 flex flex-col items-center justify-center text-center p-2 flex-shrink-0 group-hover:scale-105 transition">
                    <span className="text-[10px] font-black text-orange-600 tracking-wider uppercase">{evt.dateMonth} {evt.dateYear}</span>
                    <span className="text-3xl sm:text-4xl font-black text-slate-900 leading-none my-0.5">{evt.dateDay}</span>
                    <span className="text-[9px] font-bold text-slate-500">2026</span>
                  </div>

                  {/* Text Details */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-800 border border-orange-200 text-[10px] font-bold">
                        {evt.categoryLabel}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                        {evt.mode}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[9px] font-bold">
                        ⭐ {evt.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-orange-600 transition">
                        {evt.title}
                      </h3>
                      <p className="text-xs text-orange-700/90 font-medium font-serif">{evt.subtitle}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                      <p className="flex items-center gap-1.5">
                        <span className="text-orange-600">⏰</span>
                        <span className="font-medium">{evt.time}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <span className="text-orange-600">📍</span>
                        <span className="truncate" title={evt.venue}>{evt.venue}</span>
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-1">
                      {evt.agenda}
                    </p>

                    {/* Keynote Speakers */}
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-400">Dignitaries:</span>
                      {evt.speakers.map((sp, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] text-slate-700 font-semibold">
                          🎙️ {sp.name} <span className="text-slate-400">({sp.role})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Registration & CTA */}
                <div className="w-full lg:w-64 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-6 flex flex-col justify-between space-y-4 flex-shrink-0">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">Seat Capacity</span>
                      <span className="text-orange-600">{evt.registered} / {evt.capacity} booked</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" 
                        style={{ width: `${percentBooked}%` }}
                      ></div>
                    </div>
                    <p className="text-[10px] text-slate-400 text-right">{evt.capacity - evt.registered} seats remaining</p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedPass(evt);
                      showToast(`Digital Entry Pass generated for ${evt.title}!`, "success");
                    }}
                    className="w-full py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition shadow-md shadow-orange-600/20 text-center flex items-center justify-center gap-2 group-hover:scale-[1.02]"
                  >
                    <span>🎟️</span>
                    <span>Get Free Entry Pass (QR)</span>
                  </button>

                  <p className="text-[10px] text-slate-400 text-center">
                    Instant QR pass sent to registered email & WhatsApp
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Community Organizer Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-6 sm:p-8 border border-orange-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Want to Host a Samaj Gathering in Your District or City?
          </h3>
          <p className="text-xs text-slate-600">
            Submit your event proposal to the Central Moderation Committee for official verification, platform webcast, and RSVP management.
          </p>
        </div>
        <button
          onClick={() => showToast("Event proposal submission window opened.", "info")}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition shadow-sm whitespace-nowrap flex-shrink-0"
        >
          Propose Community Event →
        </button>
      </div>

      {/* Digital QR Entry Pass Modal */}
      {selectedPass && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedPass(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg font-bold"
            >
              ✕
            </button>

            <div className="text-center space-y-1">
              <span className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 font-bold inline-flex items-center justify-center text-xl mb-1">
                🎟️
              </span>
              <h3 className="font-black text-slate-900 text-base sm:text-lg">Digital Entry Pass (प्रवेश पास)</h3>
              <p className="text-xs text-slate-500">Official Pass verified for {selectedPass.title}</p>
            </div>

            {/* Ticket Card */}
            <div className="bg-gradient-to-b from-orange-50/60 to-amber-50/40 rounded-2xl p-5 border border-orange-200 space-y-4">
              <div className="flex justify-between items-start border-b border-orange-200/80 pb-3">
                <div>
                  <p className="text-[10px] font-bold text-orange-600 uppercase">Attendee Name</p>
                  <p className="font-black text-slate-900 text-sm">Alok Kumar Sharma</p>
                  <p className="text-[10px] text-slate-500">Verified Member • Patna, Bihar</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Pass Type</p>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">VIP Delegate</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <p><strong>🗓️ Date:</strong> {selectedPass.dateDay} {selectedPass.dateMonth} {selectedPass.dateYear} ({selectedPass.time})</p>
                <p><strong>📍 Venue:</strong> {selectedPass.venue}</p>
                <p><strong>🎟️ Pass ID:</strong> SC-EVT-2026-0982-A</p>
              </div>

              {/* QR Code Graphic Box */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 flex flex-col items-center justify-center space-y-2">
                <div className="w-36 h-36 bg-slate-900 rounded-lg flex items-center justify-center text-white p-2">
                  <div className="grid grid-cols-4 gap-1.5 w-full h-full p-2 bg-white rounded">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={`rounded-xs ${i % 3 === 0 || i % 5 === 0 ? 'bg-slate-900' : 'bg-orange-600'}`}
                      ></div>
                    ))}
                  </div>
                </div>
                <p className="text-[10px] font-mono text-slate-400">Scan at entrance gate terminal</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedPass(null)}
                className="w-1/2 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedPass(null);
                  showToast("Entry Pass PDF downloaded to device!", "success");
                }}
                className="w-1/2 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20"
              >
                Download PDF 📥
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}