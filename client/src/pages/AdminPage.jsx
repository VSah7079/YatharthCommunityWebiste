import React, { useState } from 'react';
import SmartImage from '../components/SmartImage';

export default function AdminPage({ user, navigate, showToast, members = [], helpCases = [] }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchMember, setSearchMember] = useState('');
  const [inspectDoc, setInspectDoc] = useState(null);
  
  // Broadcast states
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [broadcastAudience, setBroadcastAudience] = useState('All Verified Members (14,820)');
  const [broadcastPriority, setBroadcastPriority] = useState('High Priority (Banner + Email)');

  // 1. Verification Queue State
  const [queue, setQueue] = useState([
    {
      id: 1,
      name: "Amitabh Kumar Mishra",
      role: "Professor of Mathematics, Patna University",
      district: "Darbhanga / Patna",
      proofType: "Govt Faculty ID + Masked Aadhaar",
      docNumber: "PU-MATH-2018-092",
      appliedDate: "Today, 10:15 AM",
      status: "pending",
      village: "Keoti, Darbhanga",
      gotra: "Shandilya"
    },
    {
      id: 2,
      name: "Sunil Narayan Rai",
      role: "Sub-Divisional Magistrate (BPSC 68th Batch)",
      district: "Muzaffarpur",
      proofType: "Civil Service Identity Card",
      docNumber: "BIHAR-GAS-2024-118",
      appliedDate: "Yesterday, 4:20 PM",
      status: "pending",
      village: "Saraiya, Muzaffarpur",
      gotra: "Kashyap"
    },
    {
      id: 3,
      name: "Dr. Vivek Sharma",
      role: "Associate Professor, Department of Surgery, PMCH",
      district: "Patna",
      proofType: "MCI Registration & Hospital Staff ID",
      docNumber: "MCI-REG-84729",
      appliedDate: "2 days ago",
      status: "pending",
      village: "Mokama, Patna",
      gotra: "Vatsa"
    }
  ]);

  // 2. Members Directory for Governance
  const [membersList, setMembersList] = useState([
    { id: 101, name: "Alok Kumar Sharma", profession: "Senior Cloud Architect", district: "Patna", gotra: "Shandilya", verified: true, role: "Super Admin", status: "Active" },
    { id: 102, name: "Saurabh Pandey", profession: "Engineering Lead @ Google", district: "Begusarai", gotra: "Bharadwaj", verified: true, role: "Tech Moderator", status: "Active" },
    { id: 103, name: "Dr. Ananya Sharma", profession: "Lead Cardiologist @ AIIMS", district: "Patna", gotra: "Kashyap", verified: true, role: "Medical Lead", status: "Active" },
    { id: 104, name: "Pooja Mishra", profession: "IAS Aspirant & Scholar", district: "Muzaffarpur", gotra: "Gautam", verified: true, role: "Youth Member", status: "Active" },
    { id: 105, name: "Vikramaditya Rai", profession: "Agrotech Entrepreneur", district: "Samastipur", gotra: "Vatsa", verified: false, role: "Member", status: "Pending Verification" }
  ]);

  // 3. Medical Aid Cases
  const [aidCasesList, setAidCasesList] = useState([
    {
      id: 201,
      patient: "Rameshwar Singh (Elder, 68 yrs)",
      cause: "Emergency Cardiac Bypass & ICU Support",
      hospital: "AIIMS Patna • Cardiothoracic Ward",
      target: 250000,
      raised: 184000,
      verifiedDoctor: "Dr. Ananya Sharma (Cardiologist)",
      auditStatus: "Audited & Verified",
      isReleased: true
    },
    {
      id: 202,
      patient: "Priya Sharma (Student, 21 yrs)",
      cause: "Higher Education Merit Scholarship",
      hospital: "IIT Bombay M.Tech (Renewable Energy)",
      target: 120000,
      raised: 98000,
      verifiedDoctor: "Central Education Committee",
      auditStatus: "Pending Disbursement",
      isReleased: false
    }
  ]);

  // 4. System Security & Audit Log
  const [auditLogs] = useState([
    { id: 1, time: "Today, 11:20 AM", admin: "Alok Sharma", action: "Approved Member Badge: Saurabh Pandey", ip: "103.21.244.12", status: "SUCCESS" },
    { id: 2, time: "Today, 09:45 AM", admin: "System Daemon", action: "Automated Backup: MongoDB Cluster Primary", ip: "127.0.0.1", status: "SUCCESS" },
    { id: 3, time: "Yesterday, 06:12 PM", admin: "Dr. Ananya Sharma", action: "Disbursed ₹1,84,000 to AIIMS Patna Account", ip: "117.200.12.89", status: "VERIFIED" },
    { id: 4, time: "Yesterday, 02:30 PM", admin: "Alok Sharma", action: "Broadcast Conclave Notice: Patna Chapter", ip: "103.21.244.12", status: "DELIVERED" }
  ]);

  // Actions
  const handleApprove = (id, name) => {
    setQueue(prev => prev.filter(item => item.id !== id));
    setMembersList(prev => prev.map(m => m.name === name ? { ...m, verified: true, status: "Active" } : m));
    showToast(`Verification Approved for ${name}! Verified Member Badge granted.`, "success");
  };

  const handleRequestProof = (name) => {
    showToast(`Notice sent to ${name} requesting additional proof of residence.`, "info");
  };

  const handleToggleMemberVerify = (id) => {
    setMembersList(prev => prev.map(m => {
      if (m.id === id) {
        const nextState = !m.verified;
        showToast(`Verification status for ${m.name} set to ${nextState ? 'Verified' : 'Unverified'}.`, "info");
        return { ...m, verified: nextState, status: nextState ? "Active" : "Pending Verification" };
      }
      return m;
    }));
  };

  const handleReleaseFunds = (id, patient) => {
    setAidCasesList(prev => prev.map(c => c.id === id ? { ...c, isReleased: true, auditStatus: "Funds Released" } : c));
    showToast(`Community Aid funds authorized & released for ${patient}!`, "success");
  };

  const handleSendBroadcast = () => {
    if (!broadcastTitle.trim() || !broadcastBody.trim()) {
      showToast("Please enter broadcast title and announcement text.", "info");
      return;
    }
    setBroadcastTitle('');
    setBroadcastBody('');
    showToast(`Broadcast "${broadcastTitle}" pushed to ${broadcastAudience}!`, "success");
  };

  const filteredMembers = membersList.filter(m => 
    m.name.toLowerCase().includes(searchMember.toLowerCase()) ||
    m.district.toLowerCase().includes(searchMember.toLowerCase()) ||
    m.profession.toLowerCase().includes(searchMember.toLowerCase())
  );

  const navMenuItems = [
    { id: 'overview', label: 'Overview & Telemetry', icon: '📊' },
    { id: 'verifications', label: 'Identity Verification Queue', icon: '🪪', badge: queue.length },
    { id: 'members', label: 'Members & Roles', icon: '👥', badge: membersList.length },
    { id: 'aid', label: 'Medical Aid & SOS Audit', icon: '🩸' },
    { id: 'broadcast', label: 'Central Push Broadcast', icon: '📢' },
    { id: 'security', label: 'Security & Audit Logs', icon: '🔒' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row antialiased selection:bg-orange-500 selection:text-white">
      
      {/* ==================================================================== */}
      {/* DEDICATED ADMIN SIDEBAR                                              */}
      {/* ==================================================================== */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-5 space-y-6">
          
          {/* Admin Brand Strip */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-rose-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                ॐ
              </span>
              <div>
                <h2 className="font-serif font-black text-white text-base leading-none">
                  SAMAJ<span className="text-orange-500">CONNECT</span>
                </h2>
                <span className="text-[9px] uppercase font-bold tracking-widest text-amber-400 block mt-0.5">
                  CENTRAL ADMIN PORTAL
                </span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white text-lg font-bold p-1"
            >
              ✕
            </button>
          </div>

          {/* Navigation Links */}
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-3 py-1">
              Governance Modules
            </p>
            {navMenuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeTab === item.id
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    activeTab === item.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-orange-400 border border-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar Footer: Super Admin Profile & Exit Button */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60 space-y-3">
          <div className="flex items-center gap-3 px-2 py-1">
            <SmartImage 
              src={user?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80"} 
              alt={user?.name || "Alok Kumar Sharma"} 
              className="w-9 h-9 rounded-xl ring-2 ring-orange-500 flex-shrink-0" 
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || "Alok Kumar Sharma"}</p>
              <p className="text-[10px] text-emerald-400 font-semibold truncate">● Super Admin Access</p>
            </div>
          </div>

          {/* EXIT TO PUBLIC WEBSITE BUTTON */}
          <button
            onClick={() => navigate('home')}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-orange-600 hover:text-white text-slate-300 text-xs font-bold transition flex items-center justify-center gap-2 border border-slate-700 shadow-sm group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Exit to Public Website (मुख्य साइट)</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* ==================================================================== */}
      {/* MAIN ADMIN WORKSPACE (Top Bar + Dynamic Content Panes)               */}
      {/* ==================================================================== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Admin Header / Top Bar */}
        <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
            >
              ☰
            </button>
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Platform Administration
              </span>
              <h1 className="text-base sm:text-lg font-black text-white font-serif">
                {navMenuItems.find(i => i.id === activeTab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-[11px] text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Cluster Online (Atlas MERN)</span>
            </div>

            <button
              onClick={() => navigate('home')}
              className="px-3.5 py-1.5 rounded-xl bg-orange-600/20 hover:bg-orange-600 text-orange-400 hover:text-white border border-orange-500/30 text-xs font-bold transition flex items-center gap-1.5"
            >
              <span>🌐</span>
              <span className="hidden sm:inline">View Live Site</span>
            </button>
          </div>
        </header>

        {/* Content Container */}
        <main className="p-4 sm:p-8 space-y-6 flex-1">
          
          {/* ================================================================ */}
          {/* 1. OVERVIEW & TELEMETRY PANE                                     */}
          {/* ================================================================ */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Metric KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Members</p>
                  <p className="text-2xl font-black text-white">14,820</p>
                  <span className="text-[10px] text-emerald-400 font-semibold">+142 this week</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Daily Active</p>
                  <p className="text-2xl font-black text-emerald-400">3,420</p>
                  <span className="text-[10px] text-slate-400 font-semibold">23% engagement</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Pending Review</p>
                  <p className="text-2xl font-black text-amber-400">{queue.length}</p>
                  <span className="text-[10px] text-amber-400/80 font-semibold">Requires action</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Blood Donors</p>
                  <p className="text-2xl font-black text-rose-400">1,240</p>
                  <span className="text-[10px] text-rose-300 font-semibold">24x7 SOS Ready</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 col-span-2 sm:col-span-1">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Aid Disbursed</p>
                  <p className="text-2xl font-black text-orange-400">₹18.4L</p>
                  <span className="text-[10px] text-slate-400 font-semibold">100% Hospital direct</span>
                </div>
              </div>

              {/* System Telemetry & Server Diagnostics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm text-white">Backend Health</h3>
                    <span className="text-[10px] text-emerald-400 font-bold">Node v22.12.0</span>
                  </div>
                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">API Response Time:</span>
                      <span className="font-mono text-emerald-400">14 ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Database Engine:</span>
                      <span className="font-mono text-slate-300">MongoDB Atlas (M10)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Active Endpoints:</span>
                      <span className="font-mono text-slate-300">31 REST Routes</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm text-white">Trust & Security Shield</h3>
                    <span className="text-[10px] text-emerald-400 font-bold">TLS 1.3 Active</span>
                  </div>
                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">PII Data Masking:</span>
                      <span className="text-emerald-400 font-bold">100% Enforced</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Zero-Knowledge Proofs:</span>
                      <span className="text-emerald-400 font-bold">Enabled</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">CSRF & Rate Limiting:</span>
                      <span className="text-emerald-400 font-bold">Active</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm text-white">Quick Governance Actions</h3>
                    <span className="text-[10px] text-orange-400 font-bold">1-Click</span>
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveTab('verifications')}
                      className="w-full py-2 px-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition text-left flex justify-between items-center"
                    >
                      <span>Review ID Applications</span>
                      <span>({queue.length}) →</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('broadcast')}
                      className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition text-left flex justify-between items-center"
                    >
                      <span>Publish Emergency Alert</span>
                      <span>📢</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Audit Stream */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <h3 className="font-bold text-sm text-white">Recent Administrative Operations</h3>
                <div className="divide-y divide-slate-800 text-xs">
                  {auditLogs.slice(0, 3).map(log => (
                    <div key={log.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-slate-400">
                      <div>
                        <span className="font-bold text-slate-200">{log.action}</span>
                        <span className="text-[11px] text-slate-500 ml-2">by {log.admin}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="font-mono text-slate-500">{log.time}</span>
                        <span className="px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">{log.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* 2. IDENTITY VERIFICATIONS QUEUE                                  */}
          {/* ================================================================ */}
          {activeTab === 'verifications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-base">Pending Identity Applications</h3>
                  <p className="text-xs text-slate-400">Faculty proofs, civil servant credentials, and residential gazettes.</p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-bold">
                  {queue.length} Pending
                </span>
              </div>

              {queue.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <span className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl mx-auto">
                    ✓
                  </span>
                  <h4 className="font-bold text-white text-base">Queue Cleared!</h4>
                  <p className="text-xs text-slate-400">All member identity applications have been audited and verified.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {queue.map(item => (
                    <div key={item.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                            Review Required
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {item.appliedDate}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            गोत्र: {item.gotra} • पैतृक: {item.village}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-white text-base">{item.name}</h4>
                          <p className="text-xs text-orange-400 font-semibold">{item.role}</p>
                          <p className="text-xs text-slate-400">📍 {item.district}</p>
                        </div>

                        <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                          <span className="text-slate-500 text-[11px] font-bold">Proof Attached:</span>
                          <span className="px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300 font-medium text-[11px] border border-slate-700">
                            📎 {item.proofType} <span className="text-slate-500 font-mono">({item.docNumber})</span>
                          </span>
                          <button
                            onClick={() => setInspectDoc(item)}
                            className="px-2.5 py-1 rounded-xl bg-orange-600/20 hover:bg-orange-600 text-orange-300 hover:text-white border border-orange-500/30 text-xs font-bold transition"
                          >
                            Inspect Preview 🔍
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800 flex-shrink-0">
                        <button
                          onClick={() => handleRequestProof(item.name)}
                          className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-bold transition"
                        >
                          Request Proof
                        </button>
                        <button
                          onClick={() => handleApprove(item.id, item.name)}
                          className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-600/30 transition flex items-center gap-1.5"
                        >
                          <span>✓</span>
                          <span>Approve Badge</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* 3. MEMBERS DIRECTORY & ROLE MANAGEMENT                           */}
          {/* ================================================================ */}
          {activeTab === 'members' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-white text-base">Community Member Directory</h3>
                  <p className="text-xs text-slate-400">Audit user roles, verification statuses, and governance rights.</p>
                </div>
                <input
                  type="text"
                  placeholder="Filter by name, district, or role..."
                  value={searchMember}
                  onChange={(e) => setSearchMember(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs outline-none focus:border-orange-500 text-white w-full sm:w-72"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500 font-bold uppercase text-[10px]">
                      <th className="pb-3 px-3">Member</th>
                      <th className="pb-3 px-3">District / Gotra</th>
                      <th className="pb-3 px-3">Role</th>
                      <th className="pb-3 px-3">Status</th>
                      <th className="pb-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {filteredMembers.map(m => (
                      <tr key={m.id} className="hover:bg-slate-800/40 transition">
                        <td className="py-3 px-3">
                          <p className="font-bold text-white">{m.name}</p>
                          <p className="text-[11px] text-slate-400">{m.profession}</p>
                        </td>
                        <td className="py-3 px-3">
                          <p className="text-slate-300">📍 {m.district}</p>
                          <p className="text-[10px] text-slate-500">गोत्र: {m.gotra}</p>
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 font-semibold text-[10px]">
                            {m.role}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            m.verified ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {m.verified ? '✓ Verified' : 'Pending'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => handleToggleMemberVerify(m.id)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
                              m.verified ? 'border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800' : 'bg-orange-600 text-white'
                            }`}
                          >
                            {m.verified ? 'Revoke' : 'Verify'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* 4. MEDICAL AID & SOS DISBURSEMENT                                */}
          {/* ================================================================ */}
          {activeTab === 'aid' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-base">Audited Medical Aid Authorizations</h3>
                  <p className="text-xs text-slate-400">100% direct hospital disbursement cases with 80G tax certification.</p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                  Audited by Trust
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aidCasesList.map(c => {
                  const pct = Math.round((c.raised / c.target) * 100);
                  return (
                    <div key={c.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                      <div className="flex justify-between items-start">
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-bold">
                          Case #{c.id}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          c.isReleased ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}>
                          {c.auditStatus}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-white text-base">{c.patient}</h4>
                        <p className="text-xs text-slate-300 mt-0.5">🩺 {c.cause}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">🏥 {c.hospital}</p>
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between font-bold">
                          <span className="text-slate-400">Funding Progress ({pct}%)</span>
                          <span className="text-orange-400">₹{c.raised.toLocaleString('en-IN')} / ₹{c.target.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }}></div>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400">
                        <strong>Doctor Sign-off:</strong> {c.verifiedDoctor}
                      </p>

                      <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                        <button
                          onClick={() => showToast(`Hospital receipts downloaded for Case #${c.id}.`, "info")}
                          className="text-xs font-bold text-orange-400 hover:underline"
                        >
                          Hospital Invoices 📄
                        </button>
                        {!c.isReleased ? (
                          <button
                            onClick={() => handleReleaseFunds(c.id, c.patient)}
                            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-sm transition"
                          >
                            Authorize Fund Release →
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                            <span>✓</span>
                            <span>Funds Disbursed</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* 5. CENTRAL PUSH BROADCAST                                        */}
          {/* ================================================================ */}
          {activeTab === 'broadcast' && (
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
              <div>
                <h3 className="font-bold text-white text-base sm:text-lg">Publish Official Community Broadcast</h3>
                <p className="text-xs text-slate-400">Send high-priority notifications to members via web push, in-app feed, and SMS.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Announcement Headline *</label>
                  <input
                    type="text"
                    placeholder="e.g. Maha-Sammelan 2026 Registration Open / Urgent Patna Blood SOS"
                    value={broadcastTitle}
                    onChange={(e) => setBroadcastTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs outline-none focus:border-orange-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Target Audience</label>
                    <select
                      value={broadcastAudience}
                      onChange={(e) => setBroadcastAudience(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold outline-none"
                    >
                      <option>All Verified Members (14,820)</option>
                      <option>Patna & South Bihar Members (6,240)</option>
                      <option>Blood Donors Network Only (1,240)</option>
                      <option>Civil Services & Students (3,100)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-300 font-bold mb-1">Priority Level</label>
                    <select
                      value={broadcastPriority}
                      onChange={(e) => setBroadcastPriority(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold outline-none"
                    >
                      <option>Normal (Feed Alert)</option>
                      <option>High Priority (Banner + Email)</option>
                      <option>Emergency SOS (Immediate Push)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Announcement Message Body *</label>
                  <textarea
                    rows="4"
                    placeholder="Enter complete broadcast message here..."
                    value={broadcastBody}
                    onChange={(e) => setBroadcastBody(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs outline-none focus:border-orange-500"
                  ></textarea>
                </div>

                <button
                  onClick={handleSendBroadcast}
                  className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-md shadow-orange-600/30 transition flex items-center gap-2"
                >
                  <span>📢</span>
                  <span>Send Push Broadcast Now</span>
                </button>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* 6. SECURITY & AUDIT LOGS                                         */}
          {/* ================================================================ */}
          {activeTab === 'security' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-white text-base">Security Audit Trail & Governance Logs</h3>
                  <p className="text-xs text-slate-400">Immutable ledger of administrative actions and session events.</p>
                </div>
                <button
                  onClick={() => showToast("Database snapshot created and downloaded.", "success")}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <span>💾</span>
                  <span>Create DB Backup</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500 font-bold uppercase text-[10px]">
                      <th className="pb-3 px-3">Timestamp</th>
                      <th className="pb-3 px-3">Administrator</th>
                      <th className="pb-3 px-3">Action Description</th>
                      <th className="pb-3 px-3">IP Address</th>
                      <th className="pb-3 px-3 text-right">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 font-mono">
                    {auditLogs.map(log => (
                      <tr key={log.id} className="hover:bg-slate-800/40 transition">
                        <td className="py-3 px-3 text-slate-400">{log.time}</td>
                        <td className="py-3 px-3 text-white font-sans font-bold">{log.admin}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans">{log.action}</td>
                        <td className="py-3 px-3 text-slate-500">{log.ip}</td>
                        <td className="py-3 px-3 text-right">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==================================================================== */}
      {/* DOCUMENT INSPECTION MODAL                                             */}
      {/* ==================================================================== */}
      {inspectDoc && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl relative text-white">
            <button
              onClick={() => setInspectDoc(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400 bg-orange-500/20 px-2 py-0.5 rounded border border-orange-500/30">
                Official Credential Verification
              </span>
              <h3 className="font-bold text-white text-base sm:text-lg mt-1">
                Document Inspection: {inspectDoc.name}
              </h3>
              <p className="text-xs text-slate-400">{inspectDoc.role} • 📍 {inspectDoc.district}</p>
            </div>

            <div className="bg-slate-950 rounded-2xl p-5 text-white space-y-3 border border-slate-800">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="font-bold text-xs text-slate-300">Official Proof Document</span>
                <span className="text-[10px] text-emerald-400 font-mono">Digital Signature: VALID</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                <p><strong>Proof Type:</strong> {inspectDoc.proofType}</p>
                <p><strong>Registration ID:</strong> <span className="font-mono text-orange-400">{inspectDoc.docNumber}</span></p>
                <p><strong>Ancestral Lineage:</strong> {inspectDoc.village} (गोत्र: {inspectDoc.gotra})</p>
                <p><strong>Submission:</strong> {inspectDoc.appliedDate}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
                🔒 PII Privacy Shield: First 8 digits of Aadhaar/ID are cryptographically hashed and masked. Verified with official gazette directory.
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setInspectDoc(null)}
                className="w-1/3 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-bold transition"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleApprove(inspectDoc.id, inspectDoc.name);
                  setInspectDoc(null);
                }}
                className="w-2/3 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-md shadow-orange-600/30"
              >
                ✓ Approve & Grant Badge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}