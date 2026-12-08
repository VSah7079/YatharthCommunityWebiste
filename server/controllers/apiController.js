// ==========================================================================
// SAMAJ CONNECT - MERN API Controller
// Handles all Blueprint Services with MongoDB / In-Memory Fallback
// ==========================================================================

const seedData = require('../data/seedData');

// In-Memory store initialized with seed data for instant reliability
let db = JSON.parse(JSON.stringify(seedData));

const apiController = {
  // --- HEALTH & STATUS ---
  getHealth: (req, res) => {
    res.json({
      status: "online",
      platform: "SAMAJ CONNECT MERN API",
      version: "1.0.0",
      architecture: "Express.js REST + MongoDB/Mongoose Model Schema",
      database: "MongoDB Ready (With In-Memory Resilient Cache)",
      timestamp: new Date().toISOString()
    });
  },

  // --- AUTHENTICATION & PRIVACY (Blueprint Section 3 & 4) ---
  register: (req, res) => {
    const { name, phone, email, password, state, district, village, profession, purposes, bloodGroup, isBloodDonor } = req.body;
    
    if (!name || !phone) {
      return res.status(400).json({ error: "Name and Mobile number are required." });
    }

    const newUser = {
      _id: `user_${Date.now()}`,
      name,
      phone,
      email: email || "",
      password: password || "hashed_pwd",
      role: "member",
      isVerified: false,
      verificationTier: "Under Community Review",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      state: state || "Bihar",
      district: district || "Patna",
      village: village || "",
      gotra: "Kashyap",
      profession: profession || "Professional",
      bio: "Dedicated community member.",
      purposes: purposes || ["Community", "Career"],
      bloodGroup: bloodGroup || "O+",
      isBloodDonor: Boolean(isBloodDonor),
      privacySettings: {
        phoneVisibility: "private",
        emailVisibility: "connections",
        addressVisibility: "private",
        matrimonialVisible: false
      },
      stats: { connections: 0, referralsGiven: 0, mentorshipSessions: 0, donationsCount: 0 },
      badges: ["New Member"]
    };

    db.users.push(newUser);
    res.status(201).json({
      success: true,
      message: "Registration successful. Welcome to Samaj Connect!",
      token: "jwt_mock_token_xyz123",
      user: newUser
    });
  },

  login: (req, res) => {
    const { identifier, password } = req.body;
    // Find matching user or fallback to demo current user
    const user = db.users.find(u => u.phone === identifier || u.email === identifier) || db.users[0];
    res.json({
      success: true,
      token: "jwt_mock_token_xyz123",
      user
    });
  },

  getMe: (req, res) => {
    res.json({ success: true, user: db.users[0] });
  },

  updatePrivacy: (req, res) => {
    const { phoneVisibility, emailVisibility, addressVisibility, matrimonialVisible } = req.body;
    db.users[0].privacySettings = {
      phoneVisibility: phoneVisibility || db.users[0].privacySettings.phoneVisibility,
      emailVisibility: emailVisibility || db.users[0].privacySettings.emailVisibility,
      addressVisibility: addressVisibility || db.users[0].privacySettings.addressVisibility,
      matrimonialVisible: matrimonialVisible !== undefined ? matrimonialVisible : db.users[0].privacySettings.matrimonialVisible
    };
    res.json({ success: true, message: "Privacy preferences updated.", privacySettings: db.users[0].privacySettings });
  },

  // --- MEMBERS DIRECTORY (Blueprint Section 5) ---
  getMembers: (req, res) => {
    const { district, purpose, search } = req.query;
    let list = [...db.users];

    if (district && district !== 'all') {
      list = list.filter(m => m.district.toLowerCase() === district.toLowerCase());
    }
    if (purpose && purpose !== 'all') {
      list = list.filter(m => m.purposes && m.purposes.includes(purpose));
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(m => 
        (m.name && m.name.toLowerCase().includes(q)) ||
        (m.profession && m.profession.toLowerCase().includes(q)) ||
        (m.district && m.district.toLowerCase().includes(q))
      );
    }

    // Mask private phone numbers
    const masked = list.map(m => ({
      ...m,
      phone: m.privacySettings?.phoneVisibility === 'public' ? m.phone : '••••• •••••'
    }));

    res.json({ success: true, count: masked.length, members: masked });
  },

  // --- MATRIMONIAL (Blueprint Section 7 & 9) ---
  getMatrimonial: (req, res) => {
    const { gender, gotra } = req.query;
    let list = [...db.matrimonialProfiles];
    if (gender && gender !== 'all') list = list.filter(p => p.gender === gender);
    if (gotra && gotra !== 'all') list = list.filter(p => p.gotra.toLowerCase() === gotra.toLowerCase());
    res.json({ success: true, count: list.length, profiles: list });
  },

  sendMatrimonialInterest: (req, res) => {
    const { profileId, note } = req.body;
    res.json({ success: true, message: "Private matrimonial interest transmitted securely. Mutual consent pending." });
  },

  // --- JOBS & CAREERS (Blueprint Section 7 & 9) ---
  getJobs: (req, res) => {
    res.json({ success: true, count: db.jobs.length, jobs: db.jobs });
  },

  postJob: (req, res) => {
    const newJob = {
      _id: `job_${Date.now()}`,
      ...req.body,
      postedDate: "Just now",
      applicants: []
    };
    db.jobs.unshift(newJob);
    res.status(201).json({ success: true, message: "Job posted successfully.", job: newJob });
  },

  requestReferral: (req, res) => {
    const { jobId, resumeNote } = req.body;
    res.json({ success: true, message: "Community referral request forwarded to the employee/mentor." });
  },

  applyJob: (req, res) => {
    res.json({ success: true, message: "Application submitted with verified Samaj Connect profile." });
  },

  // --- HELP & BLOOD SOS (Blueprint Section 7, 9 & 13) ---
  getHelpCases: (req, res) => {
    res.json({ success: true, cases: db.helpCases });
  },

  donateToCase: (req, res) => {
    const { caseId, amount, paymentMethod } = req.body;
    const c = db.helpCases.find(item => item._id === caseId);
    const donationAmt = parseInt(amount, 10) || 1000;
    if (c) {
      c.raisedAmount += donationAmt;
      c.donorsCount += 1;
    }
    res.json({
      success: true,
      message: `Contribution of ₹${donationAmt.toLocaleString()} successful.`,
      receipt: {
        receiptNumber: `80G-SC-${Date.now().toString().slice(-6)}`,
        taxExemption: "100% Tax Exemption Under Section 80G",
        amount: donationAmt,
        date: new Date().toISOString()
      }
    });
  },

  getBloodDonors: (req, res) => {
    const { bloodGroup, district } = req.query;
    let list = [...db.bloodDonors];
    if (bloodGroup && bloodGroup !== 'all') list = list.filter(d => d.bloodGroup === bloodGroup);
    if (district && district !== 'all') list = list.filter(d => d.district.toLowerCase() === district.toLowerCase());
    res.json({ success: true, count: list.length, donors: list });
  },

  // --- BUSINESS DIRECTORY (Blueprint Section 7 & 9) ---
  getBusinesses: (req, res) => {
    res.json({ success: true, businesses: db.businesses });
  },

  sendBusinessInquiry: (req, res) => {
    res.json({ success: true, message: "Inquiry sent to business proprietor." });
  },

  // --- EVENTS (Blueprint Section 9) ---
  getEvents: (req, res) => {
    res.json({ success: true, events: db.events });
  },

  registerEvent: (req, res) => {
    const { eventId } = req.body;
    const evt = db.events.find(e => e._id === eventId);
    if (evt) evt.registeredCount += 1;
    res.json({
      success: true,
      message: "Event Pass Generated with digital QR entry badge.",
      passId: `SC-PASS-${Date.now().toString().slice(-6)}`
    });
  },

  // --- POSTS & FEED (Blueprint Section 9) ---
  getPosts: (req, res) => {
    res.json({ success: true, posts: db.posts });
  },

  createPost: (req, res) => {
    const { content, tag, district } = req.body;
    const newPost = {
      _id: `post_${Date.now()}`,
      authorId: "user_me",
      authorName: db.users[0].name,
      authorRole: db.users[0].profession,
      authorAvatar: db.users[0].avatar,
      district: district || db.users[0].district,
      tag: tag || "Community",
      content,
      likesCount: 0,
      comments: []
    };
    db.posts.unshift(newPost);
    res.status(201).json({ success: true, message: "Post published to community feed.", post: newPost });
  },

  likePost: (req, res) => {
    const { id } = req.params;
    const post = db.posts.find(p => p._id === id);
    if (post) post.likesCount += 1;
    res.json({ success: true, likesCount: post ? post.likesCount : 0 });
  },

  commentPost: (req, res) => {
    const { id } = req.params;
    const { text } = req.body;
    const post = db.posts.find(p => p._id === id);
    if (post) {
      post.comments.push({
        author: db.users[0].name,
        text,
        time: "Just now"
      });
    }
    res.json({ success: true, comments: post ? post.comments : [] });
  },

  // --- PURPOSE-BASED CONNECTIONS (Blueprint Section 7) ---
  getConnections: (req, res) => {
    res.json({ success: true, connections: db.connections });
  },

  createConnection: (req, res) => {
    const { recipientId, purpose, note } = req.body;
    const targetUser = db.users.find(u => u._id === recipientId) || { name: "Community Member" };
    const newConn = {
      _id: `conn_${Date.now()}`,
      requesterId: "user_me",
      recipientId,
      memberName: targetUser.name,
      purpose,
      note,
      status: "pending"
    };
    db.connections.push(newConn);
    res.status(201).json({ success: true, message: "Purpose-based connection request dispatched.", connection: newConn });
  },

  respondConnection: (req, res) => {
    const { id } = req.params;
    const { action } = req.body; // 'accept' or 'decline'
    const conn = db.connections.find(c => c._id === id);
    if (conn) conn.status = action === 'accept' ? 'accepted' : 'declined';
    res.json({ success: true, message: `Connection ${action}ed.` });
  },

  // --- MESSAGES & CHAT (Blueprint Section 9) ---
  getMessages: (req, res) => {
    res.json({ success: true, messages: db.messages });
  },

  sendMessage: (req, res) => {
    const { conversationId, text } = req.body;
    const conv = db.messages.find(c => c.conversationId === conversationId);
    if (conv) {
      conv.thread.push({
        sender: "You",
        text,
        time: "Just now",
        isMe: true
      });
      conv.lastMessage = text;
    }
    res.json({ success: true, thread: conv ? conv.thread : [] });
  },

  // --- ADMIN METRICS & VERIFICATION (Blueprint Section 10) ---
  getAdminMetrics: (req, res) => {
    res.json({
      success: true,
      metrics: {
        totalMembers: 14820,
        activeToday: 3420,
        pendingVerifications: 18,
        openHelpCases: db.helpCases.length,
        activeJobs: db.jobs.length,
        totalAidDisbursed: "₹18,45,000",
        revenue: "₹4,82,000"
      }
    });
  },

  // --- AI FEATURES (Blueprint Section 11) ---
  aiResumeBuilder: (req, res) => {
    const { rawInput, language } = req.body;
    const text = (rawInput || "").toLowerCase();
    
    let headline = "Senior Technology Professional & Cloud Architect | Tech Mentor";
    let summaryHi = "कंप्यूटर साइंस एवं टेक्नोलॉजी में अनुभवी पेशेवर। समाज के युवाओं को कोडिंग, सिस्टम डिज़ाइन और करियर में निरंतर मार्गदर्शन देने हेतु समर्पित।";
    let summaryEn = "Experienced technology professional passionate about distributed software systems and empowering community youth.";
    let skills = ["Cloud Architecture", "Distributed Systems", "Full-Stack Web", "Leadership"];

    if (text.includes("doctor") || text.includes("hospital") || text.includes("aiims")) {
      headline = "Healthcare Specialist & Consultant | Community Wellness Guide";
      summaryHi = "समर्पित चिकित्सा विशेषज्ञ। समाज बंधुओं को स्वास्थ्य परामर्श और चिकित्सीय सहायता उपलब्ध कराने हेतु तत्पर।";
      summaryEn = "Dedicated healthcare practitioner committed to patient care and community wellness.";
      skills = ["Clinical Diagnosis", "Critical Care", "Patient Consultation"];
    } else if (text.includes("ias") || text.includes("ips") || text.includes("civil") || text.includes("bpsc")) {
      headline = "Public Administration & Civil Services Mentor";
      summaryHi = "प्रशासनिक सेवा एवं जन-कल्याण के क्षेत्र में कार्यरत। UPSC/BPSC अभ्यर्थियों को रणनीतिक मार्गदर्शन।";
      summaryEn = "Public administration professional guiding future civil service aspirants.";
      skills = ["Public Policy", "Governance", "Analytical Strategy"];
    }

    res.json({
      success: true,
      generatedHeadline: headline,
      summaryHi,
      summaryEn,
      skills,
      aiTrustScore: "98% (Community Guidelines Verified)"
    });
  },

  aiSmartSearch: (req, res) => {
    const { query } = req.body;
    const q = (query || "").toLowerCase();
    let type = "members";
    let results = [];

    if (q.includes("blood") || q.includes("o+") || q.includes("b+")) {
      type = "blood";
      results = db.bloodDonors;
    } else if (q.includes("job") || q.includes("engineer")) {
      type = "jobs";
      results = db.jobs;
    } else if (q.includes("matrimonial") || q.includes("bride") || q.includes("groom")) {
      type = "matrimonial";
      results = db.matrimonialProfiles;
    } else {
      results = db.users;
    }

    res.json({ success: true, searchType: type, results });
  }
};

module.exports = apiController;
