/* ═══════════════════════════════════════════
   SS INFO TVe — CENTRALIZED DATA LAYER
   ═══════════════════════════════════════════ */

// ─── TypeScript Interfaces ───

export interface Industry {
  name: string;
  slug: string;
  icon: string; // lucide icon name
  tagline: string;
  description: string;
  longDescription: string;
  stats: { label: string; value: string }[];
  featuredOrgs: string[];
  image: string;
}

export interface Network {
  name: string;
  slug: string;
  overview: string;
  audienceReach: string;
  language: string;
  founded: string;
  featuredPrograms: string[];
  stats: { label: string; value: string }[];
  image: string;
}

export interface Story {
  org: string;
  slug: string;
  industry: string;
  person: string;
  role: string;
  quote: string;
  summary: string;
  broadcastDetails: string;
  results: string[];
  image: string;
  network: string;
}

export interface Video {
  id: string;
  title: string;
  org: string;
  industry: string;
  network: string;
  year: string;
  thumbnail: string;
  youtubeUrl: string;
  duration?: string;
}

export interface CareerPosition {
  title: string;
  slug: string;
  department: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
}

export interface RecognitionEvent {
  title: string;
  description: string;
  year: string;
  category: string;
  image: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

// ─── Industries Data ───

export const industries: Industry[] = [
  {
    name: "Healthcare",
    slug: "healthcare",
    icon: "Heart",
    tagline: "Showcasing Medical Excellence on Television",
    description: "Hospitals, clinics, and medical organizations",
    longDescription: "We help hospitals, clinics, and healthcare organizations across Tamil Nadu gain statewide television visibility. From showcasing advanced medical infrastructure to featuring expert doctor interviews, SS Info TVe creates compelling television features that build patient trust and credibility.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/healthcare-editorial.png",
  },
  {
    name: "Education",
    slug: "education",
    icon: "GraduationCap",
    tagline: "Empowering Academic Institutions Through Television",
    description: "Universities, schools, and educational institutions",
    longDescription: "Educational institutions trust SS Info TVe to showcase their academic excellence, campus facilities, placement records, and research achievements. Our television features help universities, colleges, and schools attract students and build statewide recognition.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/education-editorial.png",
  },
  {
    name: "Agriculture",
    slug: "agriculture",
    icon: "Leaf",
    tagline: "Rural Innovation on Television",
    description: "Agribusiness, farming, and rural innovations",
    longDescription: "SS Info TVe brings rural innovation and agricultural success stories to statewide television audiences. From organic farming pioneers to agribusiness leaders, we help the agriculture sector gain the recognition it deserves.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/agriculture-editorial.png",
  },
  {
    name: "Industry",
    slug: "industry",
    icon: "Factory",
    tagline: "Industrial Leadership on Screen",
    description: "Manufacturing plants, engineering, and production",
    longDescription: "Tamil Nadu's industrial and manufacturing sector gains massive visibility through SS Info TVe television features. We document industrial innovation, production capabilities, and corporate leadership stories that reach millions of viewers across the state.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/industry-editorial.png",
  },
  {
    name: "Real Estate",
    slug: "real-estate",
    icon: "Building2",
    tagline: "Premium Property Showcases on Television",
    description: "Developers, builders, and modern developments",
    longDescription: "Real estate developers and builders leverage SS Info TVe to showcase premium property projects, residential complexes, and commercial developments to millions of potential buyers across Tamil Nadu through strategic television features.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/real-estate-editorial.png",
  },
  {
    name: "Beauty",
    slug: "beauty",
    icon: "Sparkles",
    tagline: "Beauty and Style Spotlights on Television",
    description: "Beauty brands, salons, and personal care",
    longDescription: "Salons, bridal makeup experts, and beauty brands leverage SS Info TVe to showcase bridal transformations, cosmetic products, and styling innovations. Reach clients across Tamil Nadu through cinematic TV showcases.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/beauty-editorial.png",
  },
  {
    name: "Hospitality",
    slug: "hospitality",
    icon: "Utensils",
    tagline: "Culinary and Tourism Excellence on Screen",
    description: "Hotels, resorts, and travel event venues",
    longDescription: "Hotels, restaurants, resorts, and tourism enterprises gain visibility through SS Info TVe's television features. We showcase culinary excellence, hospitality services, and tourist destinations to millions of viewers across Tamil Nadu.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/hospitality-editorial.png",
  },
  {
    name: "Startups & Entrepreneurs",
    slug: "startups-entrepreneurs",
    icon: "Rocket",
    tagline: "Startup Innovation and Founder Journeys on Television",
    description: "Founder journeys, startup brands, and business growth",
    longDescription: "SS Info TVe features visionary entrepreneurs and startup stories. Showcase your business innovation, product launch, and growth journey to investors and customers across the state through premium TV slots.",
    stats: [],
    featuredOrgs: [],
    image: "/assets/startups-editorial.png",
  },
];

// ─── Networks Data ───

export const networks: Network[] = [
  {
    name: "News 7 Tamil",
    slug: "news7-tamil",
    overview: "SS Info TVe currently collaborates with News7 Tamil to deliver television visibility and statewide audience reach.",
    audienceReach: "Broadcast Partner",
    language: "Tamil",
    founded: "2014",
    featuredPrograms: ["News Room", "Business Special", "Spotlight"],
    stats: [{ label: "Network Type", value: "Primary Partner" }, { label: "Coverage", value: "Statewide" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Puthuyugam TV",
    slug: "puthuyugam-tv",
    overview: "A popular Tamil general entertainment channel broadcasting variety shows, serials, and lifestyle content.",
    audienceReach: "Entertainment Network",
    language: "Tamil",
    founded: "2013",
    featuredPrograms: ["Entertainment Hour", "Lifestyle Specials"],
    stats: [{ label: "Network Type", value: "Entertainment" }, { label: "Reach", value: "Statewide" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Makkal TV",
    slug: "makkal-tv",
    overview: "A people-centric Tamil channel focusing on cultural heritage, public interest stories, and community affairs.",
    audienceReach: "Public Service Broadcaster",
    language: "Tamil",
    founded: "2006",
    featuredPrograms: ["Makkal Medai", "Nalla Seithigal"],
    stats: [{ label: "Network Type", value: "Public Service" }, { label: "Focus", value: "Community" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Thanthi TV",
    slug: "thanthi-tv",
    overview: "Tamil Nadu's premier 24-hour Tamil news channel, known for in-depth analysis and state-wide news coverage.",
    audienceReach: "News Network",
    language: "Tamil",
    founded: "2012",
    featuredPrograms: ["Ayutha Ezhuthu", "Kelvikkenna Bathil"],
    stats: [{ label: "Network Type", value: "News 24/7" }, { label: "Credibility", value: "High" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Jaya Plus",
    slug: "jaya-plus",
    overview: "A leading 24-hour news network offering comprehensive coverage of regional news, current events, and features.",
    audienceReach: "News Network",
    language: "Tamil",
    founded: "2008",
    featuredPrograms: ["News Flash", "Special Discussion"],
    stats: [{ label: "Network Type", value: "News Channel" }, { label: "Market", value: "Tamil Nadu" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Podhigai TV",
    slug: "podhigai-tv",
    overview: "Doordarshan's dedicated Tamil language channel, broadcasting public service updates, educational programs, and cultural shows.",
    audienceReach: "Public Service Broadcaster",
    language: "Tamil",
    founded: "1975",
    featuredPrograms: ["DD News Tamil", "Maanila Seithigal"],
    stats: [{ label: "Network Type", value: "Public Service" }, { label: "Heritage", value: "40+ Years" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Raj Digital Plus",
    slug: "raj-digital-plus",
    overview: "A popular music and movie entertainment network reaching households across Tamil Nadu with curated entertainment.",
    audienceReach: "Entertainment Network",
    language: "Tamil",
    founded: "1998",
    featuredPrograms: ["Hits & Melodies", "Movie Special"],
    stats: [{ label: "Network Type", value: "Entertainment" }, { label: "Coverage", value: "Statewide" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Sathiyam TV",
    slug: "sathiyam-tv",
    overview: "A Tamil 24/7 news channel broadcasting unbiased current affairs, public issues, and community interest segments.",
    audienceReach: "News Network",
    language: "Tamil",
    founded: "2010",
    featuredPrograms: ["Sathiyam Seithigal", "Public Debate"],
    stats: [{ label: "Network Type", value: "News" }, { label: "Focus", value: "Unbiased" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Tamilan TV",
    slug: "tamilan-tv",
    overview: "A regional television network catering to Tamil speaking audiences with community news and cultural programs.",
    audienceReach: "Regional Network",
    language: "Tamil",
    founded: "2002",
    featuredPrograms: ["Tamilan Seithigal", "Namma Ooru"],
    stats: [{ label: "Network Type", value: "Regional" }, { label: "Coverage", value: "Statewide" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Murasu TV",
    slug: "murasu-tv",
    overview: "A dedicated 24-hour classic cinema and entertainment network from the Kalaignar TV group.",
    audienceReach: "Entertainment Network",
    language: "Tamil",
    founded: "2012",
    featuredPrograms: ["Murasu Classics", "Thirai Vimarsanam"],
    stats: [{ label: "Network Type", value: "Movie & Music" }, { label: "Audience", value: "General" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Chithiram TV",
    slug: "chithiram-tv",
    overview: "Tamil Nadu's dedicated television network for kids, animations, educational content, and youth features.",
    audienceReach: "Entertainment Network",
    language: "Tamil",
    founded: "2010",
    featuredPrograms: ["Chithiram Specials", "Kids Time"],
    stats: [{ label: "Network Type", value: "Youth & Kids" }, { label: "Audience", value: "Family" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Win TV",
    slug: "win-tv",
    overview: "Reaches viewers across Tamil Nadu with entertainment, cultural, and lifestyle programming.",
    audienceReach: "Tamil Entertainment Channel",
    language: "Tamil",
    founded: "2009",
    featuredPrograms: ["Entertainment Specials", "Cultural Programs"],
    stats: [{ label: "Network Type", value: "Entertainment" }, { label: "Coverage", value: "Tamil Nadu" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Malai Murasu TV",
    slug: "malai-murasu-tv",
    overview: "Trusted regional television network delivering local news, community stories, and public interest content.",
    audienceReach: "Tamil News & Regional Channel",
    language: "Tamil",
    founded: "2016",
    featuredPrograms: ["Murasu Seithigal", "Public Interest Spotlight"],
    stats: [{ label: "Network Type", value: "News & Regional" }, { label: "Coverage", value: "Tamil Nadu" }],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Vasanth TV",
    slug: "vasanth-tv",
    overview: "Popular Tamil television channel featuring entertainment, culture, lifestyle, and informative programming.",
    audienceReach: "Tamil General Entertainment Channel",
    language: "Tamil",
    founded: "2008",
    featuredPrograms: ["Vasanth Specials", "Lifestyle Hour"],
    stats: [{ label: "Network Type", value: "General Entertainment" }, { label: "Coverage", value: "Tamil Nadu" }],
    image: "/assets/gallery-broadcast.png",
  },
];

// ─── Success Stories Data ───

export const stories: Story[] = [
  {
    org: "Apollo Hospitals", slug: "apollo-hospitals", industry: "Healthcare", person: "Dr. K. Ramachandran", role: "Managing Director", quote: "SS Info TVe transformed our hospital's visibility across Tamil Nadu. Within weeks of our television feature, patient inquiries from tier-2 cities increased by 40%.", summary: "A comprehensive television feature showcasing Apollo Hospitals' world-class healthcare infrastructure, advanced medical technology, and patient care excellence across multiple Tamil Nadu locations.", broadcastDetails: "Featured across Sun TV, Thanthi TV, and Puthiya Thalaimurai over a 4-week broadcast campaign.", results: ["40% increase in patient inquiries", "Statewide brand recognition boost", "3 follow-up feature requests"], image: "/assets/gallery-hospital.png", network: "Sun TV",
  },
  {
    org: "SRM University", slug: "srm-university", industry: "Education", person: "Prof. S. Venkatesh", role: "Principal", quote: "The production quality was outstanding. Our institution gained statewide recognition and applications for admissions saw a significant rise after the broadcast.", summary: "An in-depth campus feature highlighting SRM University's academic programs, research facilities, placement records, and student life across their Tamil Nadu campuses.", broadcastDetails: "Multi-episode series broadcast on Puthiya Thalaimurai and News7 Tamil.", results: ["25% rise in admission applications", "Enhanced institutional prestige", "Faculty recruitment improvement"], image: "/assets/gallery-campus.png", network: "Puthiya Thalaimurai",
  },
  {
    org: "TVS Industries", slug: "tvs-industries", industry: "Industry", person: "R. Doraiswamy", role: "Chairman", quote: "Being featured on multiple television networks gave our brand credibility that years of advertising could not achieve. SS Info TVe understands corporate storytelling.", summary: "A behind-the-scenes feature on TVS Industries' manufacturing excellence, innovation capabilities, and corporate leadership driving industrial growth in Tamil Nadu.", broadcastDetails: "Premium prime-time feature on Thanthi TV with repeat broadcasts on Sun TV.", results: ["Nationwide corporate visibility", "Investor confidence boost", "Industry award recognition"], image: "/assets/gallery-production.png", network: "Thanthi TV",
  },
  {
    org: "Casagrand Builders", slug: "casagrand-builders", industry: "Real Estate", person: "Arun M.N.", role: "CEO", quote: "The television coverage reached millions of potential homebuyers across Tamil Nadu. Our project inquiries tripled within the first month of broadcast.", summary: "Premium property showcase featuring Casagrand's luxury residential and commercial projects across Chennai and other Tamil Nadu cities.", broadcastDetails: "Featured on KTV and Zee Tamil prime-time property showcase segments.", results: ["3x increase in project inquiries", "Brand awareness across tier-2 cities", "Premium positioning established"], image: "/assets/gallery-event.png", network: "Zee Tamil",
  },
  {
    org: "Chennai Medical Foundation", slug: "chennai-medical-foundation", industry: "Healthcare", person: "Dr. P. Srinivasan", role: "Director", quote: "SS Info TVe's professional approach and deep understanding of healthcare storytelling helped us reach communities that needed our services the most.", summary: "A health awareness campaign broadcast featuring Chennai Medical Foundation's community health initiatives, free medical camps, and specialized treatment programs.", broadcastDetails: "Multi-channel broadcast across Jaya TV and Polimer TV.", results: ["Community health awareness increase", "Free camp participation doubled", "Government health partnership formed"], image: "/assets/gallery-interview.png", network: "Jaya TV",
  },
  {
    org: "Kumaraguru College of Technology", slug: "kumaraguru-college", industry: "Education", person: "Dr. S. Balasubramanian", role: "Director", quote: "Our television feature showcased our research capabilities and modern campus to a statewide audience. The impact on student enrollment was immediate and significant.", summary: "Campus excellence showcase highlighting Kumaraguru's engineering programs, incubation center, research labs, and placement achievements.", broadcastDetails: "Broadcast on News7 Tamil education special segment.", results: ["30% enrollment increase", "Research partnership inquiries", "Industry collaboration growth"], image: "/assets/gallery-campus.png", network: "News7 Tamil",
  },
];

// ─── Videos Data ───

export const videos: Video[] = [
  // Healthcare
  {
    id: "hc-6",
    title: "கொடைக்கானல் la 🦷 Ippadi oru Dental Clinic ah...? 😳🔥 |TVK - 👉 மருத்துவமனை 🏥|",
    org: "Hospital Infrastructure Spotlight",
    industry: "Healthcare",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/ch0LiRzali0/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/ch0LiRzali0",
    duration: "13:40"
  },
  {
    id: "hc-2",
    title: "Arya Vaidya Sala Kottakkal, Coimbatore Branch | Heal the world with Best Ayurvedic Treatment Centre",
    org: "Advanced Treatments Profile",
    industry: "Healthcare",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/_3OO-GJiPrQ/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/_3OO-GJiPrQ",
    duration: "14:30"
  },
  {
    id: "hc-3",
    title: "😱 முட்டி வலி இருந்தா இதை Skip பண்ணாதீங்க 💪 Bala Ortho Hospital 🔥 Best Ortho Care in Tiruppur🏥",
    org: "Hospital Infrastructure Feature",
    industry: "Healthcare",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/XNY4rYdqRKM/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/XNY4rYdqRKM",
    duration: "10:45"
  },
  {
    id: "hc-4",
    title: "Best Hospital in Pondicherry | No 1 Nephrologist | #Eastcoasthospital",
    org: "Healthcare Awareness Program",
    industry: "Healthcare",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/KiljUuXZyjg/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/KiljUuXZyjg",
    duration: "15:20"
  },
  {
    id: "hc-5",
    title: "Thagaval Ula - Inauguration of New Life Teja Hospital, Ambattur",
    org: "Medical Excellence Feature",
    industry: "Healthcare",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/LSdPNAEVRSg/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/LSdPNAEVRSg",
    duration: "11:55"
  },

  // Education
  {
    id: "edu-2",
    title: "Vellalar College for Women, Thindal, Erode | Best Women's College in Erode | Kalvichevai",
    org: "University Achievements Showcase",
    industry: "Education",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/DE3E2Qx98NI/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/DE3E2Qx98NI",
    duration: "12:50"
  },
  {
    id: "edu-1",
    title: "LIBA Campus-ல நடக்குறதெல்லாம் உங்க expectation-ஐ மிஞ்சும்! 😲MBA-na LIBA தான்📚 Hidden GEM of Chennai!",
    org: "SS Info TVe Academic Feature",
    industry: "Education",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/aexi6BQQQJ8/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/aexi6BQQQJ8",
    duration: "16:10"
  },
  {
    id: "edu-3",
    title: "😱 Kalvi International Public School-ல் 8 வயதில் Guinness World Record 🔥 Best School in Madurai 🎓",
    org: "Educational Excellence Spotlights",
    industry: "Education",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/egS1HyfS8s0/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/egS1HyfS8s0",
    duration: "14:15"
  },

  // Agriculture
  {
    id: "ag-1",
    title: "ஒரு கிலோ காளான் ₹1,80,000 ரூபாயா ? காளான் வளர்த்து நீங்களும் லட்சாதிபதி ஆகலாம்",
    org: "Mushroom Cultivation Success Story",
    industry: "Agriculture",
    network: "SS Info TVe",
    year: "2025",
    thumbnail: "https://img.youtube.com/vi/8DpJHFLrbUk/maxresdefault.jpg",
    youtubeUrl: "https://youtu.be/8DpJHFLrbUk",
    duration: "13:20"
  },
  {
    id: "ag-2",
    title: "ஒரு ஏக்கருக்கு ₹ 40 லட்சம் சம்பாதிக்கலாம் !!! Govt Subsidy 50% | Bank Loan 75%",
    org: "High-Yield Farming Business",
    industry: "Agriculture",
    network: "SS Info TVe",
    year: "2025",
    thumbnail: "https://img.youtube.com/vi/iisvrCKQCwQ/maxresdefault.jpg",
    youtubeUrl: "https://youtu.be/iisvrCKQCwQ",
    duration: "15:45"
  },

  // Industry
  {
    id: "ind-2",
    title: "Best Business Idea | Idiyappam Manufacturing Company in Chennai | MM Foods & Beverages",
    org: "Industrial Development Story",
    industry: "Industry",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/RxcF4r_dyvI/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/RxcF4r_dyvI",
    duration: "11:20"
  },
  {
    id: "ind-1",
    title: "🔧 உங்கள் Industry-க்கு Best💡 Hydraulic & Pneumatic Seals Manufacturer Chennai | Seal Tech 🏭",
    org: "Industrial Production Feature",
    industry: "Industry",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/kIX-uVLKjWQ/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/kIX-uVLKjWQ",
    duration: "15:30"
  },
  {
    id: "ind-3",
    title: "Conversion of any petrol/diesel vehicle into Electric vehicle | AR4Tech | Tamil |",
    org: "Industrial Entrepreneur Highlight",
    industry: "Industry",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/1KwjfYYDU7A/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/1KwjfYYDU7A",
    duration: "14:10"
  },
  {
    id: "ind-4",
    title: "அட்டை பெட்டி தயாரிப்பில் முன்னனி நிறுவனம் | Best Carton Box Manufacturing Company in Chennai",
    org: "Industrial Infrastructure Spotlight",
    industry: "Industry",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/_EkU7IxeJlI/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/_EkU7IxeJlI",
    duration: "13:50"
  },

  // Real Estate
  {
    id: "re-1",
    title: "வெறும் 3 லட்சத்திலிருந்து  Container வீடுகளா !!    | Container Homes",
    org: "Architecture Showcase Segment",
    industry: "Real Estate",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/h5Oy146MAWw/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/h5Oy146MAWw",
    duration: "16:45"
  },
  {
    id: "re-2",
    title: "சென்னையில் Best Interior Fittings Shop 😍 | அனைத்து Interior Materials ஒரே இடத்தில்  ",
    org: "Modern Construction Profile",
    industry: "Real Estate",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/1tKXSEUjER4/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/1tKXSEUjER4",
    duration: "12:30"
  },
  {
    id: "re-3",
    title: "Best Builders in Chennai | Award Winning Builder | DR Builders & Contractors, Velachery | Tamil |",
    org: "Award Winning Builder Profile",
    industry: "Real Estate",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/R_kH4EKCxp4/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/R_kH4EKCxp4",
    duration: "14:20"
  },
  {
    id: "re-4",
    title: "வாடகை வீட்டுக்கு Goodbye... சொந்த வீட்டுக்கு Hello! 🏡🔥",
    org: "Home Ownership Journey",
    industry: "Real Estate",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/B1d9vlW6-_Q/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/B1d9vlW6-_Q",
    duration: "11:55"
  },
  {
    id: "re-5",
    title: "சென்னையில் வீடு வாங்க ஆசையா? அதும் நம்ம பெருங்களத்தூர்ல! 🏡🔥",
    org: "Premium Apartment Developments",
    industry: "Real Estate",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/7AMn5xtPjEc/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/7AMn5xtPjEc",
    duration: "15:10"
  },

  // Beauty
  {
    id: "bt-2",
    title: "Natural Handmade Cosmetics Formulation Training Institute | Creepy's Natural Care, KK Nagar",
    org: "Personal Care Salon Success Stories",
    industry: "Beauty",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/xVTtZOv2bt0/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/xVTtZOv2bt0",
    duration: "10:30"
  },
  {
    id: "bt-1",
    title: "Best Make over Studio & Bridal Academy in Vellore | Best Business Ideas for Women",
    org: "Bridal Makeup Experts Highlight",
    industry: "Beauty",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/JbHBeN97moE/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/JbHBeN97moE",
    duration: "13:15"
  },

  // Hospitality
  {
    id: "hp-1",
    title: "Best Non Vegetarian Caterers in Chennai | Award Winning Caterer | Non Veg Menu Starts @100/- #ennwyn",
    org: "Tourism Event Venue Feature",
    industry: "Hospitality",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/I-2-Yc-SU4Y/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/I-2-Yc-SU4Y",
    duration: "14:50"
  },
  {
    id: "hp-2",
    title: "Best Catering Service in Chennai | ரூ 200/-  முதல் கல்யாண விருந்து",
    org: "SS Info TVe Hospitality Showcase",
    industry: "Hospitality",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/WWiMpkmGnZM/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/WWiMpkmGnZM",
    duration: "11:15"
  },

  // Startups & Entrepreneurs
  {
    id: "st-1",
    title: "Conversion of any petrol/diesel vehicle into Electric vehicle | AR4Tech | Tamil |",
    org: "Industrial Entrepreneur Highlight",
    industry: "Startups & Entrepreneurs",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/1KwjfYYDU7A/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/1KwjfYYDU7A",
    duration: "14:10"
  },
  {
    id: "st-2",
    title: "Automatic Idiyappam Making Machine | Best Business Idea | Low Cost Investment | Kutty Machine",
    org: "Business Innovation Spotlight",
    industry: "Startups & Entrepreneurs",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/MeVqUz4ZcVA/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/MeVqUz4ZcVA",
    duration: "16:25"
  },
  {
    id: "st-3",
    title: "Smart Stove Without Gas & Fuel | 5 ரூபாய் விறகில் சமைக்கலாம் | 95% எரிபொருள் சேமிக்கலாம் | #invicti",
    org: "Entrepreneurial Success Stories",
    industry: "Startups & Entrepreneurs",
    network: "SS Info TVe",
    year: "2024",
    thumbnail: "https://img.youtube.com/vi/2a61lbfPnIc/hqdefault.jpg",
    youtubeUrl: "https://youtu.be/2a61lbfPnIc",
    duration: "13:05"
  }
];

// ─── Careers Data ───

export const careers: CareerPosition[] = [
  {
    title: "Telecaller / Client Relations Executive",
    slug: "telecaller-client-relations",
    department: "Business Development",
    type: "Full-time",
    location: "Chennai",
    description: "Connect with potential clients and organizations, explain SS Info TVe television feature opportunities, schedule consultations, and maintain professional client relationships.",
    requirements: [
      "Strong communication skills",
      "Tamil & English proficiency",
      "Confident speaking ability",
      "Customer interaction and follow-up skills"
    ]
  },
  {
    title: "Video Editor",
    slug: "video-editor",
    department: "Post Production",
    type: "Full-time",
    location: "Chennai",
    description: "Edit television features, interviews, promotional segments, and broadcast-ready content for television networks and digital platforms.",
    requirements: [
      "Adobe Premiere Pro / Final Cut Pro proficiency",
      "Color correction knowledge",
      "Audio balancing skills",
      "Creative storytelling mindset",
      "Attention to detail"
    ]
  },
  {
    title: "Cameraman / Videographer",
    slug: "cameraman-videographer",
    department: "Production",
    type: "Full-time",
    location: "Chennai / Field",
    description: "Capture interviews, events, organizational features, and television production content across Tamil Nadu using professional equipment.",
    requirements: [
      "Camera operation experience",
      "Understanding of lighting setups",
      "Framing and composition skills",
      "Willingness to travel for shoots"
    ]
  },
  {
    title: "Digital Marketing Executive",
    slug: "digital-marketing-executive",
    department: "Marketing & Growth",
    type: "Full-time",
    location: "Chennai",
    description: "Plan and execute digital marketing campaigns to increase brand visibility, audience engagement, and online reach across social media and digital platforms.",
    requirements: [
      "Knowledge of social media marketing",
      "Basic understanding of SEO and content marketing",
      "Creative content planning skills",
      "Familiarity with Meta, Instagram, YouTube, and LinkedIn platforms",
      "Strong communication and analytical skills"
    ]
  }
];

// ─── Recognition Events Data ───

export const recognitionEvents: RecognitionEvent[] = [
  {
    title: "Tamil Nadu Media Excellence Award",
    description: "Awarded for outstanding contribution to television media promotion and brand visibility in Tamil Nadu.",
    year: "2024",
    category: "Awards",
    image: "/assets/gallery-event.png"
  },
  {
    title: "Chief Minister's Recognition",
    description: "Honored by the Chief Minister of Tamil Nadu for excellence in broadcasting industrial achievements.",
    year: "2023",
    category: "Chief Guest Visits",
    image: "/assets/gallery-broadcast.png"
  },
  {
    title: "Media Leaders Summit 2025",
    description: "Participated as a key industry panelist at the annual Tamil Nadu Broadcast & Media Summit.",
    year: "2025",
    category: "Television Industry Events",
    image: "/assets/gallery-interview.png"
  },
  {
    title: "News 7 Partner Felicitation",
    description: "Felicitated for outstanding collaboration and premium broadcast delivery across News7 Tamil network.",
    year: "2024",
    category: "Felicitations",
    image: "/assets/gallery-production.png"
  },
  {
    title: "Statewide Business Forum",
    description: "Delivered keynote session on television media power for small and medium businesses in Chennai.",
    year: "2023",
    category: "Stage Events",
    image: "/assets/gallery-campus.png"
  },
  {
    title: "Apollo Healthcare Spotlight",
    description: "Recognized by Apollo Hospitals leadership for premium healthcare campaign production.",
    year: "2024",
    category: "Client Achievements",
    image: "/assets/gallery-hospital.png"
  },
  {
    title: "Leading News Channel Feature",
    description: "Featured in leading media journals for pioneer contributions to regional media promotions.",
    year: "2023",
    category: "Media Recognitions",
    image: "/assets/gallery-broadcast.png"
  },
  {
    title: "CII Corporate Promotion Award",
    description: "Awarded by the Confederation of Indian Industry (CII) for corporate television coverage.",
    year: "2022",
    category: "Awards",
    image: "/assets/gallery-event.png"
  },
  {
    title: "Education Excellence Spotlight",
    description: "Honored for enabling 1,200+ colleges and schools to broadcast their academic milestones.",
    year: "2024",
    category: "Client Achievements",
    image: "/assets/gallery-campus.png"
  },
  {
    title: "VIP Industrial Guest Visit",
    description: "Welcomed senior government ministry leaders at our production house for collaborative spotlights.",
    year: "2023",
    category: "Chief Guest Visits",
    image: "/assets/gallery-interview.png"
  },
  {
    title: "Prime-Time Broadcast Launch",
    description: "Celebrated the launch of our 3,000th episode across Tamil satellite television.",
    year: "2024",
    category: "Television Industry Events",
    image: "/assets/gallery-production.png"
  },
  {
    title: "Gold Media Partner Honor",
    description: "Recognized as a Top Tier media partner by leading Tamil TV networks.",
    year: "2023",
    category: "Awards",
    image: "/assets/gallery-hospital.png"
  }
];

// ─── Helper Functions ───

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getNetworkBySlug(slug: string): Network | undefined {
  return networks.find((n) => n.slug === slug);
}

export function getStoryBySlug(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

export function getStoriesByIndustry(industry: string): Story[] {
  return stories.filter((s) => s.industry === industry);
}

export function getVideosByIndustry(industry: string): Video[] {
  return videos.filter((v) => v.industry === industry);
}

export function getVideosByNetwork(network: string): Video[] {
  return videos.filter((v) => v.network === network);
}

export function getCareerBySlug(slug: string): CareerPosition | undefined {
  return careers.find((c) => c.slug === slug);
}
