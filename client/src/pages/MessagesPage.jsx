import React, { useState } from 'react';
import SmartImage from '../components/SmartImage';

export default function MessagesPage({ showToast }) {
  const [activeConvId, setActiveConvId] = useState(1);
  const [input, setInput] = useState('');
  const [showMobileChat, setShowMobileChat] = useState(true);

  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Saurabh Pandey",
      role: "Engineering Lead @ Google Cloud",
      district: "Bengaluru / Begusarai",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      purpose: "Career & Mentorship",
      status: "Online",
      unread: 0,
      messages: [
        { id: 1, sender: "Saurabh Pandey", text: "Namaste Alok ji! I reviewed the resume you shared for the Senior Cloud Architect role at our team.", isMe: false, time: "11:42 AM" },
        { id: 2, sender: "You", text: "Namaste Saurabh ji! Thank you so much for taking time out. Did the microservices design section look comprehensive?", isMe: true, time: "11:45 AM" },
        { id: 3, sender: "Saurabh Pandey", text: "Yes, it looks strong. I will submit the direct employee referral tomorrow morning through our internal portal.", isMe: false, time: "11:48 AM" }
      ]
    },
    {
      id: 2,
      name: "Dr. Ananya Sharma",
      role: "Cardiologist @ AIIMS Patna",
      district: "Patna, Bihar",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      purpose: "Emergency Blood SOS",
      status: "Offline",
      unread: 1,
      messages: [
        { id: 1, sender: "Dr. Ananya Sharma", text: "Alok ji, thank you for verifying the 2 donor contacts in PMCH blood bank. The patient is stable.", isMe: false, time: "Yesterday" },
        { id: 2, sender: "You", text: "Very glad to hear that Dr. Ananya. Community is always ready to support.", isMe: true, time: "Yesterday" }
      ]
    },
    {
      id: 3,
      name: "Vikramaditya Rai",
      role: "Founder, Purvanchal Agrotech",
      district: "Muzaffarpur, Bihar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      purpose: "Business Collaboration",
      status: "Online",
      unread: 0,
      messages: [
        { id: 1, sender: "Vikramaditya Rai", text: "Pranam Alok ji. We are setting up cold chain storage across 4 districts. Wanted advice on IoT sensor telemetry.", isMe: false, time: "2 days ago" }
      ]
    }
  ]);

  const activeConv = conversations.find(c => c.id === activeConvId) || conversations[0];

  const handleSend = () => {
    if (!input.trim()) return;
    const msgText = input;
    setInput('');

    const newMsg = {
      id: Date.now(),
      sender: "You",
      text: msgText,
      isMe: true,
      time: "Just now"
    };

    setConversations(prev => prev.map(c => {
      if (c.id === activeConvId) {
        return {
          ...c,
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    }));

    // Auto reply simulation for demo
    setTimeout(() => {
      const replyMsg = {
        id: Date.now() + 1,
        sender: activeConv.name,
        text: "Thank you for the update! Let's stay in touch.",
        isMe: false,
        time: "Just now"
      };
      setConversations(prev => prev.map(c => {
        if (c.id === activeConvId) {
          return {
            ...c,
            messages: [...c.messages, replyMsg]
          };
        }
        return c;
      }));
    }, 1200);
  };

  const handleQuickChip = (text) => {
    setInput(text);
  };

  return (
    <div className="py-6 sm:py-10 px-3 sm:px-6 max-w-7xl mx-auto space-y-5 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200 text-[10px] font-bold uppercase tracking-wider">
              💬 Verified Community Inbox
            </span>
            <span className="text-xs text-slate-400 font-medium">3 Active Channels</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-serif mt-1">
            Community Messages & Chats
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Mutual consent-based discussions protected by community privacy guidelines.
          </p>
        </div>

        <button
          onClick={() => setShowMobileChat(!showMobileChat)}
          className="md:hidden self-start px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-white shadow-xs"
        >
          {showMobileChat ? "← View Conversations" : "Open Active Chat →"}
        </button>
      </div>

      {/* Main Chat Interface Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-[560px] sm:h-[620px]">
        
        {/* Left: Conversations Sidebar (4 cols) */}
        <div className={`md:col-span-4 border-r border-slate-200 flex flex-col bg-slate-50/50 ${showMobileChat ? 'hidden md:flex' : 'flex'}`}>
          
          {/* Search Bar */}
          <div className="p-3.5 border-b border-slate-200 bg-white">
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs outline-none focus:border-orange-500 focus:bg-white transition"
            />
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {conversations.map(conv => (
              <div
                key={conv.id}
                onClick={() => {
                  setActiveConvId(conv.id);
                  setShowMobileChat(true);
                }}
                className={`p-4 cursor-pointer transition flex items-start gap-3 ${
                  activeConvId === conv.id 
                    ? 'bg-orange-50/70 border-l-4 border-orange-600' 
                    : 'hover:bg-slate-100/70 bg-white'
                }`}
              >
                <div className="relative flex-shrink-0">
                  <SmartImage src={conv.avatar} alt={conv.name} className="w-11 h-11 rounded-2xl ring-2 ring-orange-100" />
                  {conv.status === 'Online' && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"></span>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-xs text-slate-900 truncate">{conv.name}</h4>
                    <span className="text-[10px] text-slate-400">
                      {conv.messages[conv.messages.length - 1]?.time || '11:45 AM'}
                    </span>
                  </div>

                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-orange-100/70 text-orange-800 inline-block">
                    🎯 {conv.purpose}
                  </span>

                  <p className="text-[11px] text-slate-500 truncate">
                    {conv.messages[conv.messages.length - 1]?.text || 'No messages yet'}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Security Note */}
          <div className="p-3 bg-white border-t border-slate-200 text-[10px] text-slate-400 text-center">
            🔒 End-to-end encrypted • Verified community identities
          </div>
        </div>

        {/* Right: Active Chat Window (8 cols) */}
        <div className={`md:col-span-8 flex flex-col justify-between h-full bg-white ${!showMobileChat ? 'hidden md:flex' : 'flex'}`}>
          
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white shadow-2xs">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setShowMobileChat(false)}
                className="md:hidden text-orange-600 font-bold text-sm mr-1"
              >
                ←
              </button>
              <SmartImage src={activeConv.avatar} alt={activeConv.name} className="w-10 h-10 rounded-2xl ring-2 ring-orange-100 flex-shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{activeConv.name}</h4>
                  <span className="text-emerald-600 text-xs font-bold" title="Verified">✓</span>
                </div>
                <p className="text-[10px] text-slate-500 truncate">{activeConv.role} • {activeConv.district}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="hidden sm:inline-block text-[10px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-800 border border-orange-200">
                🎯 {activeConv.purpose}
              </span>
              <button
                onClick={() => showToast(`Opening profile for ${activeConv.name}`, "info")}
                className="px-2.5 py-1 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                Profile
              </button>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/40">
            
            {/* System Purpose Notice */}
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-600 text-[10px] font-bold">
                🔒 Purpose: {activeConv.purpose} • Channel Opened
              </span>
            </div>

            {activeConv.messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-[70%] p-3.5 rounded-2xl ${
                  msg.isMe 
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-br-xs shadow-md shadow-orange-600/10' 
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-sm'
                }`}>
                  <p className="text-xs leading-relaxed break-words">{msg.text}</p>
                  <span className={`block text-[9px] text-right mt-1 ${msg.isMe ? 'text-white/80' : 'text-slate-400'}`}>
                    {msg.time} {msg.isMe && '✓✓'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input & Suggestion Chips */}
          <div className="p-3 sm:p-4 border-t border-slate-200 bg-white space-y-2.5">
            
            {/* Quick Action Suggestion Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">Quick:</span>
              <button
                onClick={() => handleQuickChip("Namaste ji, can we schedule a 15-minute guidance call?")}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-600 text-[10px] font-semibold whitespace-nowrap transition"
              >
                🗓️ Schedule Call
              </button>
              <button
                onClick={() => handleQuickChip("Sharing my updated resume and GitHub portfolio.")}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-600 text-[10px] font-semibold whitespace-nowrap transition"
              >
                📄 Send Resume
              </button>
              <button
                onClick={() => handleQuickChip("बहुत-बहुत धन्यवाद एवं सादर प्रणाम!")}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-700 text-slate-600 text-[10px] font-semibold whitespace-nowrap transition"
              >
                🙏 सादर प्रणाम
              </button>
            </div>

            {/* Input & Send Button */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={`Message ${activeConv.name} under ${activeConv.purpose}...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
              />
              <button
                onClick={handleSend}
                className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition shadow-md shadow-orange-600/20 whitespace-nowrap"
              >
                Send →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}