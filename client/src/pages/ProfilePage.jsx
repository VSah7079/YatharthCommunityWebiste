import React, { useState } from 'react';
import SmartImage from '../components/SmartImage';

export default function ProfilePage({ user, showToast, setActiveModal, navigate }) {
  const [activeTab, setActiveTab] = useState('about');
  const [isEditing, setIsEditing] = useState(false);
  
  // Local profile state
  const [profileData, setProfileData] = useState({
    name: user.name || "Alok Kumar Sharma",
    profession: user.profession || "Senior Cloud Solutions Architect",
    company: user.company || "Google Cloud Partner Ecosystem",
    district: user.district || "Patna",
    state: user.state || "Bihar",
    village: user.village || "Mokama / Barh",
    gotra: user.gotra || "Shandilya (शांडिल्य)",
    mool: "Dighwa",
    phone: user.phone || "+91 98765 •••••",
    email: user.email || "alok.sharma@community.org",
    bio: user.bio || "Senior Cloud Solutions Architect with 8+ years designing high-throughput distributed microservices. Dedicated to guiding community students from Bihar in coding, system design, and FAANG referrals.",
    education: user.education || "B.Tech Computer Science, NIT Patna (2018)",
    skills: ["Cloud Architecture", "Go & React", "Distributed Systems", "UPSC Tech Advisor"],
    badges: ["Verified Member", "Active Blood Donor (O+)", "UPSC & Tech Mentor", "Founding Patron"]
  });

  const handleSaveProfile = () => {
    setIsEditing(false);
    showToast("Profile details updated successfully!", "success");
  };

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6">
      
      {/* Profile Card Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Cover Graphic Banner */}
        <div className="h-36 sm:h-48 bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 relative p-4 flex items-end justify-between overflow-hidden">
          {user.cover && (
            <SmartImage
              src={user.cover}
              alt="Profile Cover"
              isCover={true}
              className="absolute inset-0 w-full h-full opacity-45"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent"></div>
          <span className="relative z-10 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-orange-300 text-[10px] font-black uppercase tracking-wider">
            🏛️ SAMAJ CONNECT VERIFIED MEMBER
          </span>
          <span className="relative z-10 text-white/85 text-xs font-medium hidden sm:inline">
            Member ID: SC-2026-0814
          </span>
        </div>

        {/* Profile Info & Header Strip */}
        <div className="px-4 sm:px-8 pb-6 sm:pb-8 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-16 mb-6">
            
            {/* Avatar & Basic Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
              <div className="relative flex-shrink-0">
                <SmartImage
                  src={user.avatar}
                  alt={profileData.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl ring-4 ring-white shadow-xl bg-white"
                />
                <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-xs text-white font-bold" title="Verified Member">
                  ✓
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-serif">
                    {profileData.name}
                  </h1>
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    ✓ 100% Verified
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-orange-600">
                  {profileData.profession} @ {profileData.company}
                </p>
                <p className="text-xs text-slate-500">
                  📍 {profileData.district}, {profileData.state} • Ancestral: {profileData.village} • गोत्र: {profileData.gotra}
                </p>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div className="flex flex-wrap gap-2 w-full sm:w-auto pt-2 sm:pt-0">
              <button
                onClick={() => setActiveModal('privacy')}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition shadow-2xs whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <span>🔒</span>
                <span>Privacy Controls</span>
              </button>
              
              <button
                onClick={() => navigate('admin')}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition shadow-xs whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <span>🛡️</span>
                <span>Admin Hub</span>
              </button>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/20 whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <span>✏️</span>
                <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
              </button>
            </div>
          </div>

          {/* Edit Mode Inline Drawer */}
          {isEditing && (
            <div className="mb-6 p-5 rounded-2xl bg-orange-50/60 border border-orange-200 space-y-4 text-xs animate-fadeIn">
              <h3 className="font-bold text-slate-900 text-sm">Quick Edit Profile Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Profession</label>
                  <input
                    type="text"
                    value={profileData.profession}
                    onChange={(e) => setProfileData({ ...profileData, profession: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={profileData.company}
                    onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Ancestral Village</label>
                  <input
                    type="text"
                    value={profileData.village}
                    onChange={(e) => setProfileData({ ...profileData, village: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Bio / Mentorship Statement</label>
                <textarea
                  rows="2"
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 outline-none"
                ></textarea>
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold">Cancel</button>
                <button onClick={handleSaveProfile} className="px-5 py-2 rounded-xl bg-orange-600 text-white font-bold shadow-sm">Save Changes</button>
              </div>
            </div>
          )}

          {/* Profile Navigation Tabs */}
          <div className="flex gap-2 border-b border-slate-200 pb-2 text-xs font-bold overflow-x-auto scrollbar-none whitespace-nowrap">
            {[
              { id: 'about', label: '👤 About & Ancestry (परिचय एवं गोत्र)' },
              { id: 'career', label: '💼 Career & Mentorship (करियर)' },
              { id: 'matrimonial', label: '💍 Matrimonial Profile (वैवाहिक विवरण)' },
              { id: 'badges', label: '🏅 Community Badges (सम्मान)' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl transition ${
                  activeTab === tab.id
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: ABOUT & ANCESTRY */}
          {activeTab === 'about' && (
            <div className="pt-6 space-y-6 text-xs">
              
              {/* Bio */}
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">Community Introduction</h3>
                <p className="text-slate-700 leading-relaxed text-xs sm:text-sm bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  {profileData.bio}
                </p>
              </div>

              {/* Ancestral Roots Grid */}
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">Heritage & Roots (पारिवारिक पृष्ठभूमि)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">गोत्र (Gotra)</span>
                    <p className="font-bold text-slate-900 text-sm mt-0.5">{profileData.gotra}</p>
                    <p className="text-[10px] text-slate-500">Rishi Shandilya Lineage</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">मूल (Mool / Branch)</span>
                    <p className="font-bold text-slate-900 text-sm mt-0.5">{profileData.mool}</p>
                    <p className="text-[10px] text-slate-500">Ancestral Gram Registry</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">मूल स्थान (Ancestral Place)</span>
                    <p className="font-bold text-slate-900 text-sm mt-0.5">{profileData.village}</p>
                    <p className="text-[10px] text-slate-500">{profileData.district}, {profileData.state}</p>
                  </div>
                </div>
              </div>

              {/* Verified Contact Details with Privacy Shield */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm">Contact & Communication</h3>
                  <span className="text-[10px] font-bold text-slate-400">Protected by Samaj Privacy Shield</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-slate-400 text-[10px] font-bold uppercase">Mobile Number</span>
                      <p className="font-bold text-slate-800 text-sm mt-0.5">{profileData.phone}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold">Connections Only</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-slate-400 text-[10px] font-bold uppercase">Email Address</span>
                      <p className="font-bold text-slate-800 text-sm mt-0.5">{profileData.email}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold">Connections Only</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CAREER & MENTORSHIP */}
          {activeTab === 'career' && (
            <div className="pt-6 space-y-6 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-orange-600">Higher Education</span>
                  <p className="font-bold text-slate-900 text-sm">{profileData.education}</p>
                  <p className="text-slate-500">Graduated with Distinction • Computer Science</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-orange-600">Current Engagement</span>
                  <p className="font-bold text-slate-900 text-sm">{profileData.profession}</p>
                  <p className="text-slate-500">{profileData.company}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">Professional Competencies</h3>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((sk, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 font-bold text-xs">
                      #{sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="font-bold text-emerald-900 text-sm">Available for Community Mentorship</p>
                  <p className="text-emerald-700 text-xs">Offers weekend 1:1 guidance for college students & junior engineers.</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white font-bold text-xs">Active Mentor</span>
              </div>
            </div>
          )}

          {/* TAB 3: MATRIMONIAL PROFILE */}
          {activeTab === 'matrimonial' && (
            <div className="pt-6 space-y-6 text-xs">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 flex items-center gap-2">
                <span>🔒</span>
                <span>Matrimonial data is only accessible to verified parents and members with mutual interest requests.</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Height</span>
                  <p className="font-bold text-slate-800 text-sm mt-0.5">5' 11" (180 cm)</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Manglik Status</span>
                  <p className="font-bold text-slate-800 text-sm mt-0.5">Non-Manglik (अमांगलिक)</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Annual Package</span>
                  <p className="font-bold text-orange-600 text-sm mt-0.5">₹32,00,000 / yr</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Horoscope / Kundli</span>
                  <p className="font-bold text-slate-800 text-sm mt-0.5">Available on Request</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                <p className="font-bold text-slate-800">Family Background:</p>
                <p className="text-slate-600 leading-relaxed">
                  Father is a retired Senior Executive Engineer (PWD Bihar), Mother is a homemaker. Younger sister is an MBBS doctor at PMCH Patna. Respectful traditional values with modern progressive outlook.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: RECOGNITION BADGES */}
          {activeTab === 'badges' && (
            <div className="pt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profileData.badges.map((b, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50/60 border border-orange-200 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center text-lg flex-shrink-0">
                      🏅
                    </span>
                    <div>
                      <p className="font-bold text-slate-900 text-xs sm:text-sm">{b}</p>
                      <p className="text-[10px] text-slate-500">Verified by Central Committee</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}