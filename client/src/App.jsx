import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import AppRoutes from './routes/AppRoutes';
import AdminPage from './pages/AdminPage';
import SmartImage from './components/SmartImage';

// Initial seed state for instant hydration
const INITIAL_USER = {
  id: "user_me",
  name: "Alok Kumar Sharma",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  role: "member",
  isVerified: true,
  verificationTier: "Identity & Community Verified",
  phone: "+91 98765 43210",
  email: "alok.sharma@example.com",
  state: "Bihar",
  district: "Patna",
  village: "Bihta / Ancestral: Begusarai",
  gotra: "Shandilya",
  profession: "Senior Software Architect",
  company: "TechNova Systems",
  education: "B.Tech (Computer Science), NIT Patna",
  bio: "Passionate technologist, active community volunteer. Guiding youth for tech careers and civil preparation.",
  purposes: ["Community", "Career", "Education", "Blood Donation"],
  bloodGroup: "O+",
  isBloodDonor: true,
  privacySettings: {
    phoneVisibility: "private",
    emailVisibility: "connections",
    addressVisibility: "private",
    matrimonialVisible: false
  },
  stats: { connections: 142, referralsGiven: 12, mentorshipSessions: 8, donationsCount: 5 },
  badges: ["Community Mentor 2026", "Verified Contributor", "Star Blood Donor"]
};

export default function App() {
  const [route, setRoute] = useState('home');
  const [lang, setLang] = useState('en');
  const [user, setUser] = useState(INITIAL_USER);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeModal, setActiveModal] = useState(null); // 'auth', 'connect', 'post', 'resume', 'donation', 'privacy', 'pricing'
  const [authTab, setAuthTab] = useState('signin'); // 'signin' | 'signup'
  const [regStep, setRegStep] = useState(1); // 1, 2, 3, 4 (Blueprint Section 4)
  const [selectedItem, setSelectedItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  // Data states
  const [members, setMembers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [matrimonial, setMatrimonial] = useState([]);
  const [helpCases, setHelpCases] = useState([]);
  const [posts, setPosts] = useState([]);
  // Load data from Express API
  useEffect(() => {
    async function loadData() {
      await api.checkHealth();

      const memRes = await api.getMembers();
      if (memRes.success) setMembers(memRes.members);

      const jobRes = await api.getJobs();
      if (jobRes.success) setJobs(jobRes.jobs);

      const matRes = await api.getMatrimonial();
      if (matRes.success) setMatrimonial(matRes.profiles);

      const helpRes = await api.getHelpCases();
      if (helpRes.success) setHelpCases(helpRes.cases);

      const postRes = await api.getPosts();
      if (postRes.success) setPosts(postRes.posts);
    }
    loadData();
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = (newRoute, param = null) => {
    setRoute(newRoute);
    setMobileMenuOpen(false);
    setMoreMenuOpen(false);
    if (param) setSelectedItem(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Primary navigation items (Directly visible on all Desktop & Tablet screens >= 768px)
  const primaryNavItems = [
    { id: 'home', labelEn: 'Home', labelHi: 'होम', icon: '🏠', count: 'Main' },
    { id: 'directory', labelEn: 'Directory', labelHi: 'निर्देशिका', icon: '👥', count: '14.8k+' },
    { id: 'matrimonial', labelEn: 'Matrimonial', labelHi: 'वैवाहिक', icon: '💍', count: '2.4k+' },
    { id: 'jobs', labelEn: 'Jobs', labelHi: 'रोज़गार', icon: '💼', count: '380+' },
    { id: 'help', labelEn: 'Help & SOS', labelHi: 'मदद व SOS', icon: '🩸', isEmergency: true, count: 'SOS' }
  ];

  // Secondary navigation items (Inline on xl+ >= 1280px, in 'More ▾' on md/lg 768px-1279px)
  const secondaryNavItems = [
    { id: 'business', labelEn: 'Business', labelHi: 'व्यापार', icon: '🏢', count: '640+' },
    { id: 'education', labelEn: 'Education', labelHi: 'शिक्षा', icon: '🎓', count: '190+' },
    { id: 'events', labelEn: 'Events', labelHi: 'आयोजन', icon: '🗓️', count: '18 Upcoming' },
    { id: 'achievements', labelEn: 'Hall of Fame', labelHi: 'प्रतिभा व गौरव', icon: '🏆', count: '95+ Honored' }
  ];

  // All 9 navigation services for Drawer and references
  const navItems = [...primaryNavItems, ...secondaryNavItems];

  // ==========================================================================
  // DEDICATED ISOLATED ADMIN PORTAL (100% Separate Layout: No public header/footer)
  // ==========================================================================
  if (route === 'admin') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
        <AdminPage
          user={user}
          navigate={navigate}
          showToast={showToast}
          members={members}
          helpCases={helpCases}
        />
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-semibold border border-slate-700 animate-fadeIn max-w-[92vw]">
            {toast.msg}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 selection:bg-orange-500 selection:text-white w-full max-w-full overflow-x-hidden">

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">

            {/* Brand Logo & Title */}
            <div
              className="flex items-center gap-2 sm:gap-2.5 cursor-pointer flex-shrink-0 select-none group"
              onClick={() => navigate('home')}
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-rose-600 flex items-center justify-center text-white shadow-md font-bold text-base flex-shrink-0 group-hover:scale-105 transition-transform">
                ॐ
              </div>
              <div className="flex-shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 font-serif leading-none whitespace-nowrap">
                    SAMAJ<span className="text-orange-600">CONNECT</span>
                  </span>
                  <span className="text-[9px] uppercase font-bold tracking-wider bg-orange-50 text-orange-800 px-1.5 py-0.5 rounded border border-orange-200/80 hidden 2xl:inline whitespace-nowrap">
                    Bhumihar-Brahmin
                  </span>
                </div>
              </div>
            </div>
            {/* Desktop & Tablet Navigation (5 primary + More on md/lg 768-1279px; all 9 inline on xl+ >= 1280px) */}
            <nav className="hidden md:flex items-center justify-center gap-0.5 lg:gap-1 2xl:gap-1.5 flex-1 min-w-0 mx-1 lg:mx-2 text-xs font-semibold whitespace-nowrap">
              {/* Primary 5 Items: Visible on all screens >= 768px */}
              {primaryNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`px-2 lg:px-2.5 xl:px-3 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0 transition-all inline-flex items-center gap-1 lg:gap-1.5 text-xs ${route === item.id
                    ? (item.isEmergency
                      ? 'text-rose-700 bg-rose-50 border border-rose-200 font-bold shadow-xs'
                      : 'text-orange-700 bg-orange-50 border border-orange-200/80 font-bold shadow-xs')
                    : (item.isEmergency
                      ? 'text-rose-600 hover:bg-rose-50/80 hover:text-rose-700 border border-transparent font-medium'
                      : 'text-slate-600 hover:text-orange-600 hover:bg-slate-100/70 border border-transparent font-medium')
                    }`}
                >
                  <span className="text-sm flex-shrink-0">{item.icon}</span>
                  <span className="whitespace-nowrap">{lang === 'hi' ? item.labelHi : item.labelEn}</span>
                </button>
              ))}

              {/* Secondary 4 Items: Inline on xl+ screens (>= 1280px) so 1024px never clips */}
              {secondaryNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`hidden xl:inline-flex items-center gap-1.5 px-2.5 2xl:px-3 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0 transition-all text-xs ${route === item.id
                    ? 'text-orange-700 bg-orange-50 border border-orange-200/80 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-orange-600 hover:bg-slate-100/70 border border-transparent font-medium'
                    }`}
                >
                  <span className="text-sm flex-shrink-0">{item.icon}</span>
                  <span className="whitespace-nowrap">{lang === 'hi' ? item.labelHi : item.labelEn}</span>
                </button>
              ))}

              {/* "More ▾" Dropdown: Visible on md & lg (768px-1279px), Hidden on xl+ */}
              <div className="relative inline-flex xl:hidden">
                <button
                  onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                  className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap flex-shrink-0 transition-all inline-flex items-center gap-1 text-xs ${['business', 'education', 'events', 'achievements'].includes(route)
                    ? 'text-orange-700 bg-orange-50 border border-orange-200/80 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-orange-600 hover:bg-slate-100/70 border border-transparent font-medium'
                    }`}
                >
                  <span className="whitespace-nowrap">{lang === 'hi' ? 'अन्य' : 'More'}</span>
                  <span className="text-[10px] text-slate-400">▾</span>
                </button>

                {/* Dropdown Floating Card */}
                {moreMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setMoreMenuOpen(false)}></div>
                    <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200/80 py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-1 text-[10px] uppercase font-black tracking-wider text-slate-400">
                        {lang === 'hi' ? 'अतिरिक्त समुदाय सेवाएं' : 'Additional Services'}
                      </div>
                      {secondaryNavItems.map((sec) => (
                        <button
                          key={sec.id}
                          onClick={() => navigate(sec.id)}
                          className={`w-full px-4 py-2 text-left text-xs transition inline-flex items-center gap-2.5 ${route === sec.id ? 'bg-orange-50 text-orange-700 font-bold' : 'text-slate-700 hover:bg-slate-50 font-medium'
                            }`}
                        >
                          <span className="text-sm flex-shrink-0">{sec.icon}</span>
                          <span className="whitespace-nowrap flex-1">{lang === 'hi' ? sec.labelHi : sec.labelEn}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </nav>

            {/* Right Header Actions (Distinctly Separated with Vertical Divider) */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 whitespace-nowrap pl-2 sm:pl-3 border-l border-slate-200">
              {/* Language Switch */}
              <button
                onClick={() => {
                  const nextLang = lang === 'en' ? 'hi' : 'en';
                  setLang(nextLang);
                  showToast(`Language switched to ${nextLang === 'en' ? 'हिन्दी' : 'English'}`);
                }}
                className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 border border-slate-200 transition whitespace-nowrap flex-shrink-0"
                title="Switch Language / भाषा बदलें"
              >
                <span className="text-sm">🌐</span>
                <span className="hidden sm:inline whitespace-nowrap">{lang === 'en' ? 'हिन्दी' : 'English'}</span>
                <span className="sm:hidden whitespace-nowrap text-[11px]">{lang === 'en' ? 'HI' : 'EN'}</span>
              </button>

              {/* User Profile / Sign In */}
              {isLoggedIn ? (
                <button
                  onClick={() => navigate('dashboard')}
                  className="inline-flex items-center gap-1.5 py-1 pl-1 pr-1 sm:pr-2.5 rounded-full bg-slate-100 hover:bg-orange-50 text-slate-800 hover:text-orange-900 border border-slate-200 hover:border-orange-200 transition whitespace-nowrap flex-shrink-0 shadow-xs"
                  title="My Dashboard"
                >
                  <SmartImage src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full ring-2 ring-orange-500 flex-shrink-0" />
                  <span className="text-xs font-bold leading-none hidden sm:inline whitespace-nowrap">
                    {user.name.split(" ")[0]}
                  </span>
                  <span className="text-[10px] text-slate-400 hidden sm:inline leading-none">▾</span>
                </button>
              ) : (
                <button
                  onClick={() => setActiveModal('auth')}
                  className="px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 shadow-sm transition whitespace-nowrap flex-shrink-0"
                >
                  Sign In
                </button>
              )}

              {/* Mobile Hamburger Button (Strictly mobile < 768px, Hidden on Desktop & Tablet) */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl text-slate-700 hover:bg-orange-50 hover:text-orange-700 border border-slate-200 transition flex-shrink-0"
                aria-label="Open Navigation Menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MOBILE SLIDE-OUT DRAWER OVERLAY (< 768px md)                         */}
      {/* ==================================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end animate-fadeIn">
          {/* Blurred Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div className="relative w-80 sm:w-96 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              {/* Drawer Header */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-sm">ॐ</span>
                  <span className="font-black text-slate-900 font-serif">SAMAJ<span className="text-orange-600">CONNECT</span></span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center text-base font-bold"
                >
                  ✕
                </button>
              </div>

              {/* User Profile Strip */}
              {isLoggedIn && (
                <div className="p-4 bg-orange-50/50 border-b border-orange-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <SmartImage src={user.avatar} alt={user.name} className="w-11 h-11 rounded-2xl ring-2 ring-orange-500 shadow-sm flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 text-xs truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{user.profession}</p>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded inline-block mt-0.5">✓ Verified</span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('profile')}
                    className="px-2.5 py-1 rounded-lg border border-orange-200 text-orange-700 font-bold text-[10px] hover:bg-orange-100 flex-shrink-0"
                  >
                    Profile
                  </button>
                </div>
              )}

              {/* All 9 Community Services List */}
              <div className="p-3 space-y-1">
                <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 px-3 py-1.5">
                  {lang === 'hi' ? 'समुदाय सेवाएं' : 'Community Services'}
                </p>

                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs font-bold transition flex items-center justify-between ${route === item.id
                      ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                      : (item.isEmergency ? 'text-rose-600 hover:bg-rose-50' : 'text-slate-700 hover:bg-slate-50')
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base">{item.icon}</span>
                      <span>{lang === 'hi' ? item.labelHi : item.labelEn}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${route === item.id
                      ? 'bg-white/20 text-white'
                      : (item.isEmergency ? 'bg-rose-100 text-rose-800 font-black' : 'bg-slate-100 text-slate-500')
                      }`}>
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-2">
              <button
                onClick={() => navigate('admin')}
                className="w-full py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-800 text-xs font-bold hover:bg-orange-100 transition flex items-center justify-center gap-2"
              >
                <span>🛡️</span>
                <span>Admin & Moderation Portal</span>
              </button>

              <button
                onClick={() => setActiveModal('resume')}
                className="w-full py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 transition flex items-center justify-center gap-2 shadow-xs"
              >
                <span>🎙️</span>
                <span>AI Voice-to-Resume Builder</span>
              </button>

              <div className="flex items-center justify-between pt-2 text-xs">
                <button
                  onClick={() => { setLang(lang === 'en' ? 'hi' : 'en'); showToast(`Language switched to ${lang === 'en' ? 'हिन्दी' : 'English'}`); }}
                  className="font-bold text-slate-600 hover:text-orange-600 flex items-center gap-1"
                >
                  <span>🌐</span>
                  <span>{lang === 'en' ? 'Switch to हिन्दी' : 'Switch to English'}</span>
                </button>
                <button
                  onClick={() => setActiveModal('privacy')}
                  className="font-bold text-slate-500 hover:text-slate-800"
                >
                  🔒 Privacy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Routed Content */}
      <main className="flex-1 pb-24 md:pb-12">
        <AppRoutes
          currentRoute={route}
          navigate={navigate}
          lang={lang}
          user={user}
          members={members}
          jobs={jobs}
          matrimonial={matrimonial}
          helpCases={helpCases}
          posts={posts}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          setActiveModal={setActiveModal}
          showToast={showToast}
        />
      </main>

      {/* Mobile Bottom Navigation Bar (Visible on mobile phones < 768px md) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 md:hidden shadow-2xl px-1 py-1.5 safe-bottom">
        <div className="grid grid-cols-5 items-center max-w-md mx-auto">
          <button
            onClick={() => navigate('dashboard')}
            className={`flex flex-col items-center justify-center p-1 text-[10px] font-bold leading-tight ${route === 'dashboard' ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className="text-lg">🏠</span>
            <span>Home</span>
          </button>

          <button
            onClick={() => navigate('directory')}
            className={`flex flex-col items-center justify-center p-1 text-[10px] font-bold leading-tight ${route === 'directory' ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className="text-lg">👥</span>
            <span>Network</span>
          </button>

          {/* Highlighted Central Post Button */}
          <button
            onClick={() => setActiveModal('post')}
            className="flex flex-col items-center justify-center -mt-4"
          >
            <div className="w-11 h-11 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 flex items-center justify-center text-white text-xl shadow-lg shadow-orange-600/40 ring-4 ring-white">
              +
            </div>
            <span className="text-[10px] font-bold text-slate-700 mt-0.5 leading-tight">Post</span>
          </button>

          <button
            onClick={() => navigate('messages')}
            className={`flex flex-col items-center justify-center p-1 text-[10px] font-bold relative leading-tight ${route === 'messages' ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className="text-lg">💬</span>
            <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-orange-600"></span>
            <span>Chats</span>
          </button>

          <button
            onClick={() => navigate('profile')}
            className={`flex flex-col items-center justify-center p-1 text-[10px] font-bold leading-tight ${route === 'profile' ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className="text-lg">👤</span>
            <span>Profile</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 pt-12 pb-24 md:pb-12 border-t border-slate-900 mt-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-slate-800/80">
            {/* Col 1: Brand & Moto (2 cols on lg) */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-base shadow-sm">
                  ॐ
                </span>
                <span className="text-white font-serif font-black text-lg tracking-tight">
                  SAMAJ<span className="text-orange-500">CONNECT</span>
                </span>
              </div>
              <p className="text-orange-400 font-serif font-medium text-xs">
                हर शहर में अपना कोई • One Member, One Verified Profile
              </p>
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-light">
                The premier digital ecosystem for the Bhumihar-Brahmin community worldwide. Fostering mutual assistance, career advancement, blood donor emergencies, and heritage preservation.
              </p>
              <div className="flex items-center gap-2 pt-1 text-slate-400 text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Audited & verified community trust network</span>
              </div>
            </div>

            {/* Col 2: Core Services */}
            <div className="space-y-3">
              <p className="text-white font-bold text-xs uppercase tracking-wider">Services</p>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => navigate('directory')} className="hover:text-orange-400 transition">👥 Global Directory</button></li>
                <li><button onClick={() => navigate('matrimonial')} className="hover:text-orange-400 transition">💍 Matrimonial Alliances</button></li>
                <li><button onClick={() => navigate('jobs')} className="hover:text-orange-400 transition">💼 Jobs & Referrals</button></li>
                <li><button onClick={() => navigate('help')} className="hover:text-rose-400 transition">🩸 Emergency Blood SOS</button></li>
                <li><button onClick={() => navigate('business')} className="hover:text-orange-400 transition">🏢 Business Network</button></li>
                <li><button onClick={() => navigate('education')} className="hover:text-orange-400 transition">🎓 Youth Mentorship</button></li>
              </ul>
            </div>

            {/* Col 3: Heritage & Conclaves */}
            <div className="space-y-3">
              <p className="text-white font-bold text-xs uppercase tracking-wider">Heritage & Conclaves</p>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => navigate('achievements')} className="hover:text-amber-400 transition">👑 Hall of Fame Luminaries</button></li>
                <li><button onClick={() => navigate('events')} className="hover:text-amber-400 transition">🏛️ Maha-Sammelan 2026</button></li>
                <li><button onClick={() => showToast("Rashtrakavi Dinkar literary archive.", "info")} className="hover:text-amber-400 transition">✒️ Dinkar & Sahajanand Legacy</button></li>
                <li><button onClick={() => showToast("Gotra & Mool genealogy directory.", "info")} className="hover:text-amber-400 transition">📜 Gotra & Mool Registry</button></li>
              </ul>
            </div>

            {/* Col 4: Trust & Support */}
            <div className="space-y-3">
              <p className="text-white font-bold text-xs uppercase tracking-wider">Trust & Helpline</p>
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <p className="text-[10px] text-slate-400">24x7 Emergency SOS</p>
                  <p className="font-bold text-white text-xs">+91 1800-419-SAMAJ</p>
                </div>
                <button
                  onClick={() => setActiveModal('privacy')}
                  className="block text-slate-400 hover:text-white transition"
                >
                  🔒 Per-Field Privacy Charter
                </button>
                <button
                  onClick={() => navigate('admin')}
                  className="block text-slate-400 hover:text-white transition"
                >
                  🛡️ Moderator & Admin Hub
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
            <p>© 2026 SAMAJ CONNECT Network. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button onClick={() => showToast("Privacy Policy: End-to-end user privacy protected.", "info")} className="hover:text-slate-300 transition">Privacy Policy</button>
              <span>•</span>
              <button onClick={() => showToast("Terms of Use: Respectful community conduct mandatory.", "info")} className="hover:text-slate-300 transition">Terms of Service</button>
              <span>•</span>
              <button onClick={() => showToast("Community Guidelines: One member, one verified profile.", "info")} className="hover:text-slate-300 transition">Guidelines</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-50 bg-slate-900 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl shadow-2xl text-xs font-semibold border border-slate-700 animate-fadeIn max-w-[92vw]">
          {toast.msg}
        </div>
      )}

      {/* ==================================================================== */}
      {/* RESPONSIVE MODALS                                                    */}
      {/* ==================================================================== */}

      {/* Purpose Connect Modal */}
      {activeModal === 'connect' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-md w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">🎯 Purpose-Based Connection</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 text-lg font-bold">✕</button>
            </div>
            <p className="text-xs text-slate-500">Connecting with <strong>{selectedItem?.name}</strong>. Choose exact purpose:</p>
            <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold outline-none">
              <option>Career Referral & Guidance (करियर रेफ़रल)</option>
              <option>Education & Exam Mentorship (UPSC/IIT)</option>
              <option>Business Collaboration (व्यापार)</option>
              <option>Urgent Help & Blood Support (मदद)</option>
              <option>Matrimonial Alliance Inquiry (वैवाहिक रिश्ते)</option>
            </select>
            <textarea rows="3" placeholder="Brief note / introduction..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none"></textarea>
            <div className="flex gap-2 pt-1">
              <button onClick={() => setActiveModal(null)} className="w-1/3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold">Cancel</button>
              <button
                onClick={() => { setActiveModal(null); showToast("Purpose-based connection request sent!", "success"); }}
                className="w-2/3 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs"
              >
                Send Request →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Resume Builder Modal */}
      {activeModal === 'resume' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">🎙️ AI Voice-to-Resume & Bio Builder</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 text-lg font-bold">✕</button>
            </div>
            <p className="text-xs text-slate-600">Type or dictate in Hindi, Bhojpuri, or English:</p>
            <textarea
              rows="3"
              defaultValue="Mera naam Alok Sharma hai, maine NIT Patna se computer science me B.Tech kiya hai. 8 saal se cloud computing me architect hu. Youth ko FAANG referrals me help karna chahta hu."
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none"
            ></textarea>
            <div className="flex gap-2">
              <button onClick={() => setActiveModal(null)} className="w-1/3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold hover:bg-slate-50 transition">Cancel</button>
              <button
                onClick={() => { setActiveModal(null); showToast("AI formatted community bio generated & applied to profile!", "success"); }}
                className="w-2/3 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-600/20 transition"
              >
                Generate Polished Bio →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Post Modal */}
      {activeModal === 'post' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">✍️ Create Community Post</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 text-lg font-bold">✕</button>
            </div>
            <textarea rows="4" placeholder="Share job openings, local news, or civil prep guidance..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none"></textarea>
            <div className="flex gap-2">
              <button onClick={() => setActiveModal(null)} className="w-1/3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold">Cancel</button>
              <button
                onClick={() => { setActiveModal(null); showToast("Post published to community feed!", "success"); }}
                className="w-2/3 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs"
              >
                Publish Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Donation Modal */}
      {activeModal === 'donation' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-md w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">🤝 Verified Aid Contribution</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 text-lg font-bold">✕</button>
            </div>
            <p className="text-xs text-slate-500">100% direct hospital disbursement with 80G tax receipt.</p>
            <div className="grid grid-cols-3 gap-2 text-xs font-bold">
              <button className="p-2 rounded-xl border border-slate-200 hover:bg-orange-50 hover:border-orange-300 transition">₹500</button>
              <button className="p-2 rounded-xl border-2 border-orange-600 bg-orange-50 text-orange-800 shadow-xs">₹1,100</button>
              <button className="p-2 rounded-xl border border-slate-200 hover:bg-orange-50 hover:border-orange-300 transition">₹2,100</button>
            </div>
            <button
              onClick={() => { setActiveModal(null); showToast("Contribution of ₹1,100 successful! 80G receipt issued.", "success"); }}
              className="w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-600/20 transition"
            >
              Pay via UPI / QR Code →
            </button>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {activeModal === 'privacy' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 max-w-md w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">🔒 Per-Field Privacy Settings</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 text-lg font-bold">✕</button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50">
                <span>Phone Visibility:</span>
                <select className="p-1 rounded-lg border border-slate-200 font-semibold outline-none">
                  <option>Private</option>
                  <option>Connections Only</option>
                  <option>Public</option>
                </select>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-slate-50">
                <span>Email Visibility:</span>
                <select className="p-1 rounded-lg border border-slate-200 font-semibold outline-none">
                  <option>Connections Only</option>
                  <option>Private</option>
                  <option>Public</option>
                </select>
              </div>
            </div>
            <button
              onClick={() => { setActiveModal(null); showToast("Privacy preferences saved!", "success"); }}
              className="w-full py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs"
            >
              Save Settings
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* AUTH MODAL: SIGN IN & FOUR-STEP REGISTRATION (BLUEPRINT SEC 3 & 4)   */}
      {/* ==================================================================== */}
      {activeModal === 'auth' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl p-5 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-sm">ॐ</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-none">SAMAJ CONNECT</h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">Bhumihar-Brahmin Community Access</p>
                </div>
              </div>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-700 text-xl font-bold">✕</button>
            </div>

            {/* Tab Switcher: Sign In vs 4-Step Sign Up */}
            <div className="flex rounded-2xl bg-slate-100 p-1 text-xs font-bold">
              <button
                onClick={() => setAuthTab('signin')}
                className={`flex-1 py-2 rounded-xl transition ${authTab === 'signin' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-600'}`}
              >
                Sign In (प्रवेश)
              </button>
              <button
                onClick={() => { setAuthTab('signup'); setRegStep(1); }}
                className={`flex-1 py-2 rounded-xl transition ${authTab === 'signup' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-600'}`}
              >
                Sign Up (4-Step पंजीकरण)
              </button>
            </div>

            {/* TAB 1: SIGN IN (Blueprint Section 3) */}
            {authTab === 'signin' ? (
              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Mobile Number or Email</label>
                  <input
                    type="text"
                    defaultValue="+91 98765 43210"
                    placeholder="Enter 10-digit mobile or email"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Password</label>
                  <input
                    type="password"
                    defaultValue="••••••••"
                    placeholder="Enter account password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-orange-600" />
                    <span>Remember me on this device</span>
                  </label>
                  <button
                    onClick={() => showToast("Password reset OTP sent to registered mobile.", "info")}
                    className="text-orange-600 font-bold hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsLoggedIn(true);
                    setActiveModal(null);
                    showToast("Signed in successfully as Alok Kumar Sharma!", "success");
                  }}
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-lg shadow-orange-600/30 transition"
                >
                  Sign In to Dashboard →
                </button>

                <div className="text-center pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      showToast("OTP sent: 482910 (auto-verified for demonstration).", "info");
                      setIsLoggedIn(true);
                      setActiveModal(null);
                    }}
                    className="text-xs font-bold text-slate-600 hover:text-orange-600"
                  >
                    📲 Alternative: Sign in with One-Time Password (OTP)
                  </button>
                </div>
              </div>
            ) : (
              /* TAB 2: FOUR-STEP REGISTRATION (Blueprint Section 4) */
              <div className="space-y-4 text-xs">

                {/* Stepper Indicator */}
                <div className="flex items-center justify-between px-2">
                  {[
                    { s: 1, label: "Personal" },
                    { s: 2, label: "Location" },
                    { s: 3, label: "Purpose" },
                    { s: 4, label: "Account" }
                  ].map((st) => (
                    <div key={st.s} className="flex flex-col items-center gap-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[11px] ${regStep === st.s ? 'bg-orange-600 text-white shadow-md' : regStep > st.s ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                        {regStep > st.s ? '✓' : st.s}
                      </div>
                      <span className="text-[10px] font-bold text-slate-500">{st.label}</span>
                    </div>
                  ))}
                </div>

                {/* STEP 1: PERSONAL DETAILS */}
                {regStep === 1 && (
                  <div className="space-y-3">
                    <p className="font-bold text-slate-800 text-sm">Step 1: Personal Information</p>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Full Name (पूरा नाम) *</label>
                      <input type="text" placeholder="e.g. Alok Kumar Sharma" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" defaultValue="Alok Kumar Sharma" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-slate-600 font-semibold mb-1">Mobile Number *</label>
                        <input type="text" placeholder="+91 98765 43210" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" defaultValue="+91 98765 43210" />
                      </div>
                      <div>
                        <label className="block text-slate-600 font-semibold mb-1">Email (Optional)</label>
                        <input type="email" placeholder="alok@example.com" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" defaultValue="alok@example.com" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-slate-600 font-semibold mb-1">Gender</label>
                        <select className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none font-semibold">
                          <option>Male (पुरुष)</option>
                          <option>Female (महिला)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-600 font-semibold mb-1">Date of Birth</label>
                        <input type="date" defaultValue="1995-04-18" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none font-semibold" />
                      </div>
                    </div>
                    <button
                      onClick={() => setRegStep(2)}
                      className="w-full py-2.5 rounded-xl bg-orange-600 text-white font-bold"
                    >
                      Continue to Step 2 (Location) →
                    </button>
                  </div>
                )}

                {/* STEP 2: LOCATION & PROFESSION */}
                {regStep === 2 && (
                  <div className="space-y-3">
                    <p className="font-bold text-slate-800 text-sm">Step 2: Location & Profession</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-slate-600 font-semibold mb-1">State (राज्य) *</label>
                        <select className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none font-semibold">
                          <option>Bihar</option>
                          <option>Uttar Pradesh</option>
                          <option>Delhi NCR</option>
                          <option>Jharkhand</option>
                          <option>Maharashtra</option>
                          <option>Karnataka</option>
                          <option>Global / Diaspora</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-600 font-semibold mb-1">District (ज़िला) *</label>
                        <input type="text" placeholder="e.g. Patna, Begusarai, Varanasi" defaultValue="Patna" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Ancestral City / Village (मूल गांव / शहर)</label>
                      <input type="text" placeholder="e.g. Bihta / Begusarai" defaultValue="Bihta" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Gotra (गोत्र)</label>
                      <input type="text" placeholder="e.g. Shandilya, Kashyap, Bharadwaj" defaultValue="Shandilya" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Profession (व्यवसाय) *</label>
                      <input type="text" placeholder="e.g. Senior Software Architect" defaultValue="Senior Software Architect" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setRegStep(1)} className="w-1/3 py-2.5 rounded-xl border border-slate-200 font-bold">← Back</button>
                      <button onClick={() => setRegStep(3)} className="w-2/3 py-2.5 rounded-xl bg-orange-600 text-white font-bold">Continue to Step 3 →</button>
                    </div>
                  </div>
                )}

                {/* STEP 3: PURPOSE-BASED CONNECTIONS */}
                {regStep === 3 && (
                  <div className="space-y-3">
                    <p className="font-bold text-slate-800 text-sm">Step 3: Purpose Tags (Multi-Select)</p>
                    <p className="text-[11px] text-slate-500">Choose all purposes you want to connect for (Blueprint Section 7):</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {[
                        { id: 'comm', label: "🤝 Community Social" },
                        { id: 'matr', label: "💍 Matrimonial Alliance" },
                        { id: 'job', label: "💼 Career & Referrals" },
                        { id: 'biz', label: "🏢 Business Collab" },
                        { id: 'edu', label: "🎓 Education & Mentorship" },
                        { id: 'help', label: "🩸 Help & Blood SOS" },
                        { id: 'evt', label: "🗓️ Community Events" }
                      ].map((item, idx) => (
                        <label key={item.id} className="p-2 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-2 cursor-pointer hover:bg-orange-50">
                          <input type="checkbox" defaultChecked={idx < 4} className="rounded text-orange-600" />
                          <span className="font-semibold">{item.label}</span>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button onClick={() => setRegStep(2)} className="w-1/3 py-2.5 rounded-xl border border-slate-200 font-bold">← Back</button>
                      <button onClick={() => setRegStep(4)} className="w-2/3 py-2.5 rounded-xl bg-orange-600 text-white font-bold">Continue to Step 4 →</button>
                    </div>
                  </div>
                )}

                {/* STEP 4: ACCOUNT SECURITY & OTP VERIFICATION */}
                {regStep === 4 && (
                  <div className="space-y-3">
                    <p className="font-bold text-slate-800 text-sm">Step 4: Password, Consent & OTP</p>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Set Account Password *</label>
                      <input type="password" defaultValue="SamajConnect@2026" className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none" />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Enter 6-Digit Mobile OTP *</label>
                      <div className="flex gap-2">
                        <input type="text" defaultValue="591024" maxLength="6" className="w-2/3 px-3 py-2 rounded-xl border border-orange-300 bg-orange-50/50 text-orange-950 font-mono font-bold tracking-widest text-center outline-none focus:ring-2 focus:ring-orange-500" />
                        <button onClick={() => showToast("New OTP sent via SMS.", "info")} className="w-1/3 py-2 rounded-xl border border-slate-200 font-bold text-[11px]">Resend</button>
                      </div>
                    </div>
                    <label className="flex items-start gap-2 pt-1 text-[11px] text-slate-600 cursor-pointer">
                      <input type="checkbox" defaultChecked className="mt-0.5 rounded text-orange-600" />
                      <span>I agree to Community Code of Conduct, Privacy Charter and Consent-First communication rules.</span>
                    </label>
                    <div className="flex gap-2 pt-2">
                      <button onClick={() => setRegStep(3)} className="w-1/3 py-2.5 rounded-xl border border-slate-200 font-bold">← Back</button>
                      <button
                        onClick={() => {
                          setIsLoggedIn(true);
                          setActiveModal(null);
                          showToast("Registration Complete! Welcome to Samaj Connect network.", "success");
                        }}
                        className="w-2/3 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold shadow-lg"
                      >
                        Complete Registration ✓
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
