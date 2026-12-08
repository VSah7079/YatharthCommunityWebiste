import React, { useState } from 'react';
import SmartImage from '../components/SmartImage';

export default function DashboardPage({ user, navigate, showToast, setActiveModal }) {
  const [activeTab, setActiveTab] = useState('all');
  const [newPostText, setNewPostText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Career & Tech');
  
  const [postsList, setPostsList] = useState([
    {
      id: 1,
      author: "Saurabh Pandey",
      role: "Engineering Lead @ Google Cloud",
      district: "Bengaluru / Begusarai",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      tag: "Career & Tech",
      category: "referrals",
      time: "2 hours ago",
      content: "Namaste Samaj Bandhu! I am opening up 5 free 1:1 mentorship slots this weekend for community students and junior software engineers preparing for system design & high-throughput coding interviews. Send a request under 'Career' with your resume.",
      likes: 84,
      isLiked: false,
      comments: [
        { author: "Abhishek Sharma", text: "Sent request Saurabh ji, thank you for this initiative!" },
        { author: "Pooja Mishra", text: "Shared with our college group in Patna." }
      ],
      showComments: false
    },
    {
      id: 2,
      author: "Dr. Ananya Sharma",
      role: "Cardiologist @ AIIMS Patna",
      district: "Patna",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      tag: "Healthcare & SOS",
      category: "sos",
      time: "4 hours ago",
      content: "🚨 URGENT: Require 2 units of O+ blood for an emergency bypass surgery at PMCH Patna for a community elder. Verified donor needed within 3 hours. Please connect or call directly through Help & Blood SOS.",
      likes: 112,
      isLiked: true,
      comments: [
        { author: "Manish Kumar", text: "I am O+ and 15 mins away from PMCH. Contacting now." }
      ],
      showComments: false
    },
    {
      id: 3,
      author: "Alok Kumar (IAS - 2025)",
      role: "Rank 14, UPSC Civil Services",
      district: "Begusarai / New Delhi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      tag: "Civil Services & Guidance",
      category: "district",
      time: "6 hours ago",
      content: "Reminder: This Saturday at 6:00 PM IST we are conducting the live GS Answer Writing Workshop on Samaj Connect. Focus will be on Ethics (GS-4) case studies and structured presentation.",
      likes: 168,
      isLiked: false,
      comments: [],
      showComments: false
    }
  ]);

  const [pendingRequests, setPendingRequests] = useState([
    { id: 101, name: "Vikramaditya Rai", role: "Founder, Purvanchal Agrotech", district: "Muzaffarpur", purpose: "Business Collaboration", time: "1 day ago" },
    { id: 102, name: "Pooja Mishra", role: "Software Engineer @ Oracle", district: "Patna / Pune", purpose: "Career Guidance", time: "2 days ago" }
  ]);

  const handleLike = (id) => {
    setPostsList(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          likes: p.isLiked ? p.likes - 1 : p.likes + 1,
          isLiked: !p.isLiked
        };
      }
      return p;
    }));
  };

  const toggleComments = (id) => {
    setPostsList(prev => prev.map(p => p.id === id ? { ...p, showComments: !p.showComments } : p));
  };

  const handlePublishPost = () => {
    if (!newPostText.trim()) {
      showToast("Please enter text for your post.", "info");
      return;
    }
    const newPost = {
      id: Date.now(),
      author: user.name || "Alok Kumar Sharma",
      role: user.profession || "Senior Cloud Solutions Architect",
      district: `${user.district || 'Patna'}, ${user.state || 'Bihar'}`,
      avatar: user.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      tag: selectedCategory,
      category: "all",
      time: "Just now",
      content: newPostText,
      likes: 1,
      isLiked: true,
      comments: [],
      showComments: false
    };
    setPostsList([newPost, ...postsList]);
    setNewPostText('');
    showToast("Post published successfully to community feed!", "success");
  };

  const handleAcceptRequest = (id, name) => {
    setPendingRequests(prev => prev.filter(r => r.id !== id));
    showToast(`Connection accepted with ${name}! Chat channel created.`, "success");
  };

  const handleDismissRequest = (id) => {
    setPendingRequests(prev => prev.filter(r => r.id !== id));
    showToast("Connection request dismissed.", "info");
  };

  const filteredPosts = activeTab === 'all'
    ? postsList
    : postsList.filter(p => p.category === activeTab || p.category === 'all');

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 sm:space-y-8">
      {/* Elevated Greeting & Profile Strip */}
      <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative flex-shrink-0">
            <SmartImage 
              src={user.avatar} 
              alt={user.name} 
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ring-4 ring-orange-100 shadow-md" 
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold" title="Verified Member">
              ✓
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 truncate">
                नमस्ते, {user.name}
              </h2>
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 whitespace-nowrap">
                ✓ Verified
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-orange-600 truncate mt-0.5">{user.profession}</p>
            <p className="text-[11px] sm:text-xs text-slate-500 truncate mt-0.5">
              📍 {user.district}, {user.state} • गोत्र: {user.gotra} • Ancestral: {user.village}
            </p>
          </div>
        </div>

        {/* Profile Completion Bar */}
        <div className="w-full md:w-64 space-y-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-slate-700">Profile Strength</span>
            <span className="text-orange-600">85% Complete</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="w-[85%] h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
          </div>
          <div className="flex justify-between items-center text-[10px] text-slate-400">
            <span>Add matrimonial or bio</span>
            <button onClick={() => navigate('profile')} className="font-bold text-orange-600 hover:underline">Complete →</button>
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <button
          onClick={() => navigate('directory')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-orange-300 hover:shadow-lg transition text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-lg mb-2 group-hover:scale-110 transition">
            🔍
          </div>
          <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition">Find Samaj Bandhu</p>
          <p className="text-[10px] text-slate-500">14,800+ verified members</p>
        </button>

        <button
          onClick={() => navigate('help')}
          className="p-4 rounded-2xl bg-white border border-rose-100 hover:border-rose-300 hover:shadow-lg transition text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-lg mb-2 group-hover:scale-110 transition">
            🩸
          </div>
          <p className="text-xs font-bold text-rose-700">Blood & Medical SOS</p>
          <p className="text-[10px] text-slate-500">1,240 verified donors</p>
        </button>

        <button
          onClick={() => navigate('jobs')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-orange-300 hover:shadow-lg transition text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center text-lg mb-2 group-hover:scale-110 transition">
            💼
          </div>
          <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition">Jobs & Referrals</p>
          <p className="text-[10px] text-slate-500">Direct employee referrals</p>
        </button>

        <button
          onClick={() => setActiveModal('post')}
          className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-orange-300 hover:shadow-lg transition text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg mb-2 group-hover:scale-110 transition">
            ✍️
          </div>
          <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition">Create Post</p>
          <p className="text-[10px] text-slate-500">Share with community</p>
        </button>
      </div>

      {/* Main Feed & Right Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        
        {/* Left: Feed (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Quick Post Box */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-3">
            <div className="flex gap-3 items-center">
              <SmartImage src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl ring-2 ring-orange-100 flex-shrink-0" />
              <input
                type="text"
                placeholder="Share news, guidance, or community updates with Samaj..."
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handlePublishPost()}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:border-orange-500 focus:bg-white transition"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
                <span className="text-[11px] font-bold text-slate-400">Tag:</span>
                {['Career & Tech', 'Healthcare & SOS', 'District News', 'Education'].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedCategory(tag)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                      selectedCategory === tag 
                        ? 'bg-orange-50 text-orange-700 border border-orange-200' 
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <button
                onClick={handlePublishPost}
                className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition shadow-sm"
              >
                Publish Post
              </button>
            </div>
          </div>

          {/* Feed Filter Tabs */}
          <div className="flex gap-2 border-b border-slate-200 pb-2 text-xs font-bold overflow-x-auto scrollbar-none whitespace-nowrap">
            {[
              { id: 'all', label: 'All Updates (समस्त संवाद)' },
              { id: 'district', label: '📍 My District (पटना)' },
              { id: 'referrals', label: '💼 Career Referrals' },
              { id: 'sos', label: '🩸 Emergency SOS' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl flex-shrink-0 transition ${
                  activeTab === tab.id
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {filteredPosts.map(p => (
              <div key={p.id} className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 hover:border-orange-200/80 shadow-sm transition space-y-4">
                
                {/* Author Info */}
                <div className="flex justify-between items-start gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SmartImage src={p.avatar} alt={p.author} className="w-11 h-11 rounded-2xl ring-2 ring-orange-100 flex-shrink-0" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-slate-900 text-sm truncate">{p.author}</h4>
                        <span className="text-emerald-600 text-xs" title="Verified">✓</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{p.role} • 📍 {p.district}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                      {p.tag}
                    </span>
                    <span className="text-[10px] text-slate-400">{p.time}</span>
                  </div>
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-light">
                  {p.content}
                </p>

                {/* Actions Bar */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <button
                    onClick={() => handleLike(p.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition ${
                      p.isLiked ? 'text-rose-600 bg-rose-50 font-bold' : 'hover:text-rose-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{p.isLiked ? '❤️' : '🤍'}</span>
                    <span>{p.likes} Likes</span>
                  </button>

                  <button
                    onClick={() => toggleComments(p.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:text-orange-600 hover:bg-orange-50 transition"
                  >
                    <span>💬</span>
                    <span>{p.comments.length} Comments</span>
                  </button>

                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      showToast("Post link copied to clipboard!", "success");
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:text-slate-800 hover:bg-slate-50 transition"
                  >
                    <span>↗</span>
                    <span>Share</span>
                  </button>
                </div>

                {/* Comments Section Drawer */}
                {p.showComments && (
                  <div className="pt-3 border-t border-slate-100 space-y-3 bg-slate-50/60 p-4 rounded-2xl">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Responses</p>
                    {p.comments.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No comments yet. Be the first to reply!</p>
                    ) : (
                      p.comments.map((c, i) => (
                        <div key={i} className="text-xs space-y-0.5">
                          <p className="font-bold text-slate-800">{c.author}:</p>
                          <p className="text-slate-600 pl-2 border-l-2 border-orange-200">{c.text}</p>
                        </div>
                      ))
                    )}
                    <div className="flex gap-2 pt-2">
                      <input 
                        type="text" 
                        placeholder="Write a supportive reply..." 
                        className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none bg-white" 
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && e.target.value.trim()) {
                            const val = e.target.value;
                            e.target.value = '';
                            setPostsList(prev => prev.map(item => item.id === p.id ? { ...item, comments: [...item.comments, { author: user.name, text: val }] } : item));
                            showToast("Comment added!", "success");
                          }
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          
          {/* Pending Connection Requests */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm">Connection Requests</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-700">
                {pendingRequests.length} Pending
              </span>
            </div>

            {pendingRequests.length === 0 ? (
              <p className="text-xs text-slate-400 py-3 text-center">No pending requests right now.</p>
            ) : (
              <div className="space-y-3">
                {pendingRequests.map(req => (
                  <div key={req.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-slate-800">{req.name}</p>
                        <p className="text-[11px] text-slate-500">{req.role} • {req.district}</p>
                      </div>
                      <span className="text-[9px] text-slate-400">{req.time}</span>
                    </div>
                    <p className="text-[10px] font-bold text-orange-700 bg-orange-50/80 px-2 py-0.5 rounded inline-block">
                      🎯 Purpose: {req.purpose}
                    </p>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => handleAcceptRequest(req.id, req.name)}
                        className="flex-1 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition shadow-sm"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleDismissRequest(req.id)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Daily Thought / Heritage Sankalp */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-5 border border-orange-200/80 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🪔</span>
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">आज का विचार (Daily Sankalp)</h4>
            </div>
            <p className="text-xs text-slate-700 italic font-serif leading-relaxed">
              "जाति, क्षेत्र और संकीर्णता से ऊपर उठकर जब समाज का प्रत्येक युवा ज्ञान, सेवा और परस्पर सहयोग को अपना ध्येय बनाएगा, तभी राष्ट्र का सच्चा निर्माण होगा।"
            </p>
            <p className="text-[10px] font-bold text-orange-800 text-right">— स्वामी सहजानंद सरस्वती</p>
          </div>

          {/* 24x7 Emergency Blood Assistance Hotline */}
          <div className="bg-slate-900 text-white rounded-3xl p-5 border border-slate-800 space-y-3 shadow-lg">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
              <h4 className="font-bold text-xs uppercase tracking-wider text-rose-300">24x7 Emergency Blood Help</h4>
            </div>
            <p className="text-xs text-slate-300">
              Need immediate blood donors or ambulance coordination in Bihar, Delhi NCR, or Bengaluru?
            </p>
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400">Emergency Helpline</p>
                <p className="text-sm font-black text-white">+91 1800-419-SAMAJ</p>
              </div>
              <button
                onClick={() => navigate('help')}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition"
              >
                Open SOS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}