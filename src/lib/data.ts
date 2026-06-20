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
    description: "Hospitals, clinics, and wellness organizations",
    longDescription: "We help hospitals, clinics, and healthcare organizations across Tamil Nadu gain statewide television visibility. From showcasing advanced medical infrastructure to featuring expert doctor interviews, SS Info TVe creates compelling television features that build patient trust and institutional credibility.",
    stats: [
      { label: "Hospitals Featured", value: "800+" },
      { label: "Doctor Interviews", value: "2000+" },
      { label: "Health Campaigns", value: "500+" },
    ],
    featuredOrgs: ["Apollo Hospitals", "Kumaran Hospital", "Chennai Medical Foundation", "MIOT International", "Fortis Malar"],
    image: "/assets/gallery-hospital.png",
  },
  {
    name: "Education",
    slug: "education",
    icon: "GraduationCap",
    tagline: "Empowering Academic Institutions Through Television",
    description: "Universities, schools, and academic institutions",
    longDescription: "Educational institutions trust SS Info TVe to showcase their academic excellence, campus facilities, placement records, and research achievements. Our television features help universities, colleges, and schools attract students and build statewide recognition.",
    stats: [
      { label: "Institutions Featured", value: "1200+" },
      { label: "Campus Tours Broadcast", value: "800+" },
      { label: "Education Campaigns", value: "400+" },
    ],
    featuredOrgs: ["SRM University", "VIT University", "Kumaraguru College of Technology", "Anna University", "Loyola College"],
    image: "/assets/gallery-campus.png",
  },
  {
    name: "Manufacturing",
    slug: "manufacturing",
    icon: "Factory",
    tagline: "Industrial Leadership on Screen",
    description: "Industrial leaders and production facilities",
    longDescription: "Tamil Nadu's manufacturing sector gains massive visibility through SS Info TVe television features. We document industrial innovation, production capabilities, and corporate leadership stories that reach millions of viewers across the state.",
    stats: [
      { label: "Industries Featured", value: "600+" },
      { label: "Factory Tours", value: "300+" },
      { label: "Corporate Profiles", value: "450+" },
    ],
    featuredOrgs: ["TVS Industries", "Lakshmi Mills Company", "Ashok Leyland", "India Cements", "Tube Investments"],
    image: "/assets/gallery-production.png",
  },
  {
    name: "Real Estate",
    slug: "real-estate",
    icon: "Building2",
    tagline: "Premium Property Showcases on Television",
    description: "Developers, builders, and property groups",
    longDescription: "Real estate developers and builders leverage SS Info TVe to showcase premium property projects, residential complexes, and commercial developments to millions of potential buyers across Tamil Nadu through strategic television features.",
    stats: [
      { label: "Projects Featured", value: "400+" },
      { label: "Property Tours", value: "250+" },
      { label: "Builder Profiles", value: "200+" },
    ],
    featuredOrgs: ["Casagrand Builders", "Radiance Realty", "Alliance Group", "TVH", "Olympia Group"],
    image: "/assets/gallery-event.png",
  },
  {
    name: "Government & NGO",
    slug: "government",
    icon: "Landmark",
    tagline: "Public Service Stories on Television",
    description: "Public institutions and social organizations",
    longDescription: "Government bodies, NGOs, and social organizations partner with SS Info TVe to communicate public initiatives, welfare programs, and community impact stories through television broadcasts that reach every corner of Tamil Nadu.",
    stats: [
      { label: "Govt. Features", value: "300+" },
      { label: "NGO Profiles", value: "200+" },
      { label: "Public Campaigns", value: "350+" },
    ],
    featuredOrgs: ["Tamil Nadu Government", "UNICEF Tamil Nadu", "CII Southern Region", "FICCI", "Rotary International"],
    image: "/assets/gallery-interview.png",
  },
  {
    name: "Hospitality",
    slug: "hospitality",
    icon: "Utensils",
    tagline: "Culinary and Tourism Excellence on Screen",
    description: "Hotels, restaurants, and tourism enterprises",
    longDescription: "Hotels, restaurants, resorts, and tourism enterprises gain visibility through SS Info TVe's television features. We showcase culinary excellence, hospitality services, and tourist destinations to millions of viewers across Tamil Nadu.",
    stats: [
      { label: "Hotels Featured", value: "250+" },
      { label: "Restaurant Profiles", value: "400+" },
      { label: "Tourism Campaigns", value: "150+" },
    ],
    featuredOrgs: ["The Leela Palace", "ITC Grand Chola", "Taj Coromandel", "GRT Hotels", "The Residency"],
    image: "/assets/gallery-broadcast.png",
  },
  {
    name: "Retail & Luxury",
    slug: "retail-luxury",
    icon: "Gem",
    tagline: "Brand Stories Told Through Television",
    description: "Brands, showrooms, and retail chains",
    longDescription: "Retail brands, luxury showrooms, and fashion houses trust SS Info TVe to create premium television features that elevate brand perception and drive footfall. Our broadcasts reach affluent audiences across Tamil Nadu's major cities.",
    stats: [
      { label: "Brands Featured", value: "350+" },
      { label: "Store Launches", value: "200+" },
      { label: "Brand Campaigns", value: "300+" },
    ],
    featuredOrgs: ["Saravana Stores", "GRT Jewellers", "The Chennai Silks", "Pothys", "RMKV Silks"],
    image: "/assets/gallery-event.png",
  },
  {
    name: "Agriculture",
    slug: "agriculture",
    icon: "Leaf",
    tagline: "Rural Innovation on Television",
    description: "Agribusiness, farms, and rural enterprises",
    longDescription: "SS Info TVe brings rural innovation and agricultural success stories to statewide television audiences. From organic farming pioneers to agribusiness leaders, we help the agriculture sector gain the recognition it deserves.",
    stats: [
      { label: "Agri Features", value: "200+" },
      { label: "Farm Profiles", value: "150+" },
      { label: "Rural Campaigns", value: "100+" },
    ],
    featuredOrgs: ["TAFE", "Coromandel International", "Suguna Foods", "Kaveri Seeds", "EID Parry"],
    image: "/assets/gallery-production.png",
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
    org: "TVS Industries", slug: "tvs-industries", industry: "Manufacturing", person: "R. Doraiswamy", role: "Chairman", quote: "Being featured on multiple television networks gave our brand credibility that years of advertising could not achieve. SS Info TVe understands corporate storytelling.", summary: "A behind-the-scenes feature on TVS Industries' manufacturing excellence, innovation capabilities, and corporate leadership driving industrial growth in Tamil Nadu.", broadcastDetails: "Premium prime-time feature on Thanthi TV with repeat broadcasts on Sun TV.", results: ["Nationwide corporate visibility", "Investor confidence boost", "Industry award recognition"], image: "/assets/gallery-production.png", network: "Thanthi TV",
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
  { id: "v1", title: "Healthcare Excellence Feature", org: "Apollo Hospitals", industry: "Healthcare", network: "Sun TV", year: "2024", thumbnail: "/assets/gallery-hospital.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v2", title: "Campus Life & Academic Excellence", org: "SRM University", industry: "Education", network: "Puthiya Thalaimurai", year: "2024", thumbnail: "/assets/gallery-campus.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v3", title: "Manufacturing Innovation Story", org: "TVS Industries", industry: "Manufacturing", network: "Thanthi TV", year: "2023", thumbnail: "/assets/gallery-production.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v4", title: "Premium Property Showcase", org: "Casagrand Builders", industry: "Real Estate", network: "Zee Tamil", year: "2024", thumbnail: "/assets/gallery-event.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v5", title: "Community Health Initiative", org: "Chennai Medical Foundation", industry: "Healthcare", network: "Jaya TV", year: "2023", thumbnail: "/assets/gallery-interview.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v6", title: "Engineering Excellence Feature", org: "Kumaraguru College", industry: "Education", network: "News7 Tamil", year: "2023", thumbnail: "/assets/gallery-campus.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v7", title: "Broadcast Production Showcase", org: "VIT University", industry: "Education", network: "News7 Tamil", year: "2024", thumbnail: "/assets/gallery-broadcast.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v8", title: "Corporate Leadership Profile", org: "Lakshmi Mills", industry: "Manufacturing", network: "Sun TV", year: "2022", thumbnail: "/assets/gallery-production.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v9", title: "Hospitality Excellence Tour", org: "ITC Grand Chola", industry: "Hospitality", network: "Zee Tamil", year: "2024", thumbnail: "/assets/gallery-event.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
  { id: "v10", title: "Government Welfare Initiative", org: "Tamil Nadu Government", industry: "Government & NGO", network: "Thanthi TV", year: "2023", thumbnail: "/assets/gallery-interview.png", youtubeUrl: "https://www.youtube.com/@ssinfotv" },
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
