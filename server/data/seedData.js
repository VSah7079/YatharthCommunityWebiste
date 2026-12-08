// ==========================================================================
// SAMAJ CONNECT - MERN Backend Initial Database Seed Data
// ==========================================================================

const seedData = {
  users: [
    {
      _id: "user_me",
      name: "Alok Kumar Sharma",
      phone: "+91 98765 43210",
      email: "alok.sharma@example.com",
      role: "member",
      isVerified: true,
      verificationTier: "Identity & Community Verified",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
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
    },
    {
      _id: "mem_1",
      name: "Dr. Ananya Sharma",
      phone: "+91 98110 12345",
      email: "ananya.sharma@aiims.edu",
      role: "member",
      isVerified: true,
      avatar: "https://images.unsplash.com/photo-1594824813589-fb5ff50b86a8?auto=format&fit=crop&w=200&q=80",
      cover: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      state: "Bihar",
      district: "Patna",
      village: "Mokama",
      gotra: "Kashyap",
      profession: "Associate Professor & Cardiologist",
      company: "AIIMS Patna",
      bio: "Dedicated medical practitioner & academician. Happy to provide medical guidance and student mentorship.",
      purposes: ["Community", "Education", "Help"],
      bloodGroup: "B+",
      isBloodDonor: true,
      badges: ["Distinguished Doctor", "Verified Academician"]
    },
    {
      _id: "mem_2",
      name: "Vikramaditya Rai",
      phone: "+91 94520 98765",
      email: "vikram@purvanchalinfra.com",
      role: "member",
      isVerified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      state: "Uttar Pradesh",
      district: "Varanasi",
      village: "Ghazipur Road, Varanasi",
      gotra: "Bharadwaj",
      profession: "Director of Infrastructure",
      company: "Purvanchal InfraTech Ltd.",
      bio: "Civil engineer turned entrepreneur. Developing high-quality commercial infrastructure.",
      purposes: ["Business", "Career", "Community"],
      bloodGroup: "O+",
      isBloodDonor: true,
      badges: ["Community Builder", "Top Employer"]
    },
    {
      _id: "mem_3",
      name: "Saurabh Pandey",
      phone: "+91 97412 11223",
      email: "saurabh.ai@gmail.com",
      role: "member",
      isVerified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      cover: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
      state: "Karnataka / Roots: Begusarai",
      district: "Bengaluru",
      village: "Teghra, Begusarai",
      gotra: "Shandilya",
      profession: "Engineering Lead (Cloud & AI)",
      company: "Google Cloud",
      bio: "Tech enthusiast, alumni of IIT Kharagpur. Mentoring community students for tech interviews.",
      purposes: ["Career", "Education", "Matrimonial"],
      bloodGroup: "A+",
      isBloodDonor: true,
      badges: ["FAANG Mentor", "Youth Guide"]
    }
  ],

  matrimonialProfiles: [
    {
      _id: "mat_1",
      name: "Ayush Kumar Sharma",
      gender: "groom",
      age: 28,
      height: "5' 11\"",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      profession: "Product Manager at Fintech Unicorn",
      income: "₹38 LPA",
      education: "B.Tech (IIT Kanpur), MBA (IIM Lucknow)",
      gotra: "Shandilya",
      nativePlace: "Patna, Bihar",
      currentCity: "Mumbai / Bengaluru",
      familyBackground: "Father is Retired Joint Secretary (Bihar Govt), Mother is Senior Educator, sister is Doctor at AIIMS.",
      preferences: "Looking for an educated, cultured partner from a respectable family. Believes in modern family values.",
      isVerified: true,
      shielded: true
    },
    {
      _id: "mat_2",
      name: "Pooja Rai",
      gender: "bride",
      age: 26,
      height: "5' 5\"",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      profession: "Assistant Commissioner (State Taxes - BPSC)",
      income: "₹14 LPA + Govt Perks",
      education: "M.A. Economics (Delhi School of Economics)",
      gotra: "Bharadwaj",
      nativePlace: "Begusarai, Bihar",
      currentCity: "Patna, Bihar",
      familyBackground: "Father is Civil Contractor & Landowner, Mother is Homemaker, Brother is Software Architect.",
      preferences: "Seeking a well-educated partner with good family values. Open to working professionals.",
      isVerified: true,
      shielded: true
    }
  ],

  jobs: [
    {
      _id: "job_1",
      title: "Senior Full-Stack Engineer (React / Node / Go)",
      company: "Purvanchal Tech Ventures",
      postedBy: "Saurabh Pandey (Community Referral)",
      location: "Bengaluru / Remote",
      salary: "₹24,00,000 - ₹35,00,000 / year",
      experience: "4-7 years",
      category: "Engineering & IT",
      type: "Full-Time",
      description: "Looking for talented engineers to lead high-throughput microservices. Direct internal referral offered by community members.",
      postedDate: "2 days ago",
      openings: 3,
      referralIncentive: "Fast-track VIP Interview"
    },
    {
      _id: "job_2",
      title: "Resident Medical Officer / Junior Consultant",
      company: "Shree Krishna Memorial Hospital",
      postedBy: "Dr. Ananya Sharma",
      location: "Patna, Bihar",
      salary: "₹15,00,000 - ₹22,00,000 / year",
      experience: "2-5 years (MBBS / MD)",
      category: "Healthcare",
      type: "Full-Time",
      description: "Prestigious multi-speciality hospital expanding critical care team. Immediate joining available.",
      postedDate: "Yesterday",
      openings: 4,
      referralIncentive: "Direct HR Connect"
    }
  ],

  helpCases: [
    {
      _id: "help_1",
      title: "Urgent: Medical Assistance for Liver Transplant of Master Priyanshu (Age 11)",
      category: "Emergency Medical Aid",
      beneficiary: "Priyanshu (Son of Late Rajesh Sharma, Farmer from Teghra, Begusarai)",
      hospital: "ILBS Hospital, New Delhi",
      targetAmount: 450000,
      raisedAmount: 325000,
      donorsCount: 168,
      urgency: "HIGH / URGENT",
      verifiedBy: "Verification Team (Patna & Delhi Chapter)",
      proofDocuments: ["Hospital Estimate Certificate #ILBS-8821", "BPL Ration Card"],
      story: "11-year-old Priyanshu has acute liver failure requiring immediate transplant. Community fund is bridging the remaining treatment costs.",
      status: "active"
    }
  ],

  bloodDonors: [
    { _id: "bd_1", name: "Rajat Sharma", bloodGroup: "O+", district: "Patna", phone: "+91 98350 11223", lastDonated: "4 months ago", available: true },
    { _id: "bd_2", name: "Amitabh Rai", bloodGroup: "B+", district: "Patna", phone: "+91 94310 99881", lastDonated: "2 months ago", available: true },
    { _id: "bd_3", name: "Manish Pandey", bloodGroup: "O-", district: "Begusarai", phone: "+91 97712 33445", lastDonated: "6 months ago", available: true },
    { _id: "bd_4", name: "Alok Kumar Sharma (You)", bloodGroup: "O+", district: "Patna", phone: "+91 98765 43210", lastDonated: "3 months ago", available: true }
  ],

  businesses: [
    {
      _id: "biz_1",
      name: "Magadh Diagnostic & Multispeciality Clinic",
      owner: "Dr. R.K. Sharma & Partners",
      category: "Healthcare & Diagnostics",
      city: "Patna, Bihar",
      address: "Boring Road, Near Crossing, Patna",
      phone: "+91 612 254****",
      rating: 4.9,
      reviewsCount: 148,
      verified: true,
      description: "State-of-the-art MRI, CT Scan, Pathology and OPD consultations. 15% discount for Samaj Connect members.",
      tags: ["Hospital", "Pathology", "Cardiology"]
    },
    {
      _id: "biz_2",
      name: "Kashi Heritage Builders & Infrastructures",
      owner: "Vikramaditya Rai",
      category: "Construction & Real Estate",
      city: "Varanasi, UP",
      address: "Rathyatra Crossing, Mahmoorganj, Varanasi",
      phone: "+91 542 222****",
      rating: 4.8,
      reviewsCount: 96,
      verified: true,
      description: "RERA registered residential towers and commercial complexes in Varanasi.",
      tags: ["Real Estate", "Villas", "Commercial"]
    }
  ],

  events: [
    {
      _id: "evt_1",
      title: "All India Bhumihar-Brahmin Maha-Sammelan 2026",
      date: "Sunday, 20 December 2026",
      time: "10:00 AM - 5:00 PM IST",
      venue: "Bapu Sabhagar, Gyan Parisar, Gandhi Maidan, Patna",
      mode: "In-Person + Live Webcast",
      registeredCount: 1420,
      maxSeats: 3000,
      speakers: ["Justice (Retd.) B.N. Singh", "Dr. A.K. Sharma (AIIMS)", "Leading Industrialists & IAS Officers"],
      agenda: "Keynote on digital empowerment, recognition of meritorious students, launching community education fund."
    }
  ],

  posts: [
    {
      _id: "post_1",
      authorId: "mem_3",
      authorName: "Saurabh Pandey",
      authorRole: "Engineering Lead @ Google Cloud",
      authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      district: "Bengaluru / Begusarai",
      tag: "Career & Tech",
      content: "Namaste Samaj Bandhu! I am opening up 5 free mentorship slots this weekend for community students and junior software engineers preparing for system design & coding interviews. Send a request under 'Career' with your resume.",
      likesCount: 84,
      comments: [
        { author: "Alok Kumar Sharma", text: "Brilliant initiative Saurabh ji!", time: "2 hours ago" }
      ]
    }
  ],

  connections: [
    {
      _id: "conn_1",
      requesterId: "mem_2",
      recipientId: "user_me",
      memberName: "Vikramaditya Rai",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      profession: "Director, Purvanchal Infra",
      district: "Varanasi",
      purpose: "Business Collaboration",
      note: "Namaste Alok ji, saw your tech profile. Would love to connect regarding smart building IoT solutions.",
      status: "pending"
    }
  ],

  messages: [
    {
      conversationId: "conv_1",
      withMemberId: "mem_3",
      withMemberName: "Saurabh Pandey",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      purposeBadge: "Career & Mentorship",
      lastMessage: "I reviewed the resume you shared. Looks very solid! Let's do a mock tech screen on Saturday.",
      thread: [
        { sender: "Saurabh Pandey", text: "Namaste Alok ji! Hope you are doing great.", time: "Yesterday, 4:10 PM", isMe: false },
        { sender: "You", text: "Namaste Saurabh ji, thanks for connecting!", time: "Yesterday, 4:30 PM", isMe: true }
      ]
    }
  ]
};

module.exports = seedData;
