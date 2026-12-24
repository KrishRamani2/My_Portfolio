export const PROFILE = {
  name: "Krish Ramani",
  role: "Full Stack Developer",
  location: "Mumbai, Maharashtra, India",
  email: "krishramani02@gmail.com",
  phone: "(+91) 84510 13020",
  phoneHref: "tel:+918451013020",
  whatsappHref: "https://wa.me/918451013020",
  resumeUrl: "/assets/resume/Krish_Ramani.pdf",
  githubUrl: "https://github.com/KrishRamani2",
  linkedinUrl: "https://www.linkedin.com/in/krishramani/",
  leetcodeUrl: "https://leetcode.com/u/KrishRamani/",
  mapsUrl:
    "https://www.google.com/maps/place/Mumbai,+Maharashtra/@19.0822507,72.8811862,11z",
  tagline:
    "Full-stack developer building polished React and Next.js interfaces, dependable Node and Spring backends, and React Native apps that work in the field.",
};

export const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "achievements", label: "Achievements" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "React Native Developer",
  "SIH 2025 Winner",
];

export const STACK_GROUPS = [
  {
    code: "01",
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    code: "02",
    title: "Backend",
    items: ["Node.js", "Java", "Spring Boot", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    code: "03",
    title: "Mobile & AI",
    items: ["React Native", "Firebase", "Gemini API", "Cloudinary"],
  },
  {
    code: "04",
    title: "DevOps & Tooling",
    items: ["Docker", "Jenkins", "Git", "Linux", "Postman"],
  },
];

export type ProjectLink = { label: string; href: string; kind: "live" | "code" };
export type Project = {
  title: string;
  type: string;
  description: string;
  stack: string[];
  image: string;
  featured?: boolean;
  links: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    title: "KrishiMitra",
    type: "Agri-tech · React Native · AI",
    description:
      "A multilingual farmer's assistant with voice and text chat in English, Hindi and Marathi. Reports field conditions and returns AI-guided crop and weather advice.",
    stack: ["React Native", "TypeScript", "AI"],
    image: "/assets/work/KrishiMitra2.jpeg",
    featured: true,
    links: [
      { label: "Watch demo", href: "https://youtu.be/xyX4avYSL_k", kind: "live" },
      { label: "Source", href: "https://github.com/KrishRamani2/KrishiMitra", kind: "code" },
    ],
  },
  {
    title: "ZENARA",
    type: "E-commerce · Full stack",
    description:
      "A multi-vendor marketplace with advanced product filtering, a smooth cart and checkout, and a seller dashboard built for analytics and store management.",
    stack: ["MERN", "React", "Node.js"],
    image: "/assets/work/Ecommerce.jpeg",
    links: [
      {
        label: "Source",
        href: "https://github.com/KrishRamani2/Ecommerce_Website",
        kind: "code",
      },
    ],
  },
  {
    title: "AuraReach",
    type: "Creator platform · Full stack",
    description:
      "Matches brands with niche-aligned creators using audience metrics and demographics, with a Gemini-powered AI assistant and Google sign-in via Clerk.",
    stack: ["React", "Gemini API", "Clerk"],
    image: "/assets/work/AuraReach.png",
    links: [
      { label: "Live site", href: "https://aurareach.vercel.app/", kind: "live" },
      { label: "Source", href: "https://github.com/Dark-Knight499/Mumbai-Hack", kind: "code" },
    ],
  },
  {
    title: "Anomalyze AI",
    type: "AI · Data auditing",
    description:
      "An AI model that audits sales data and flags anomalies worth a closer look — built for the Codeshastra XI hackathon.",
    stack: ["MERN", "AI"],
    image: "/assets/work/AnomalyzeAI.jpeg",
    links: [
      {
        label: "View demo",
        href: "https://drive.google.com/file/d/1-4OMPhiEUQBG6YJ9DV7grb0hDxg9BSHV/view",
        kind: "live",
      },
      {
        label: "Live build",
        href: "https://codeshastra-xi-dumb-js-aiml.vercel.app/",
        kind: "live",
      },
    ],
  },
  {
    title: "FasalFixer",
    type: "Agri-tech · Full stack",
    description:
      "Detects plant disease from an uploaded leaf photo and returns remedies. REST APIs handle image uploads with Cloudinary storage.",
    stack: ["MERN", "REST APIs", "Cloudinary"],
    image: "/assets/work/Plant.jpeg",
    links: [
      {
        label: "View demo",
        href: "https://docs.google.com/forms/d/e/1FAIpQLSerQf6Gpdy8X7_T3KS8PgVQEzoYKeBGyK0E1KamELxgqan3DQ/viewform",
        kind: "live",
      },
      {
        label: "Source",
        href: "https://github.com/KrishRamani2/Plant_Disease_Detection/tree/main",
        kind: "code",
      },
    ],
  },
  {
    title: "Voxify",
    type: "Mobile · Speech AI",
    description:
      "A React Native app that turns spoken words into text in real time with speech recognition — built for fast, hands-free note taking.",
    stack: ["React Native", "Speech recognition"],
    image: "/assets/work/Voxify.jpeg",
    links: [
      {
        label: "Source",
        href: "https://github.com/KrishRamani2/Voxify_AI_APP",
        kind: "code",
      },
    ],
  },
  {
    title: "Smashify",
    type: "Music · Frontend",
    description:
      "A responsive music platform web app built for a fast, distraction-free listening experience.",
    stack: ["Frontend", "JavaScript"],
    image: "/assets/work/Smashify.png",
    links: [
      {
        label: "Live site",
        href: "https://amplify-krish-ramanis-projects.vercel.app/",
        kind: "live",
      },
      { label: "Source", href: "https://github.com/KrishRamani2", kind: "code" },
    ],
  },
  {
    title: "MagicStream",
    type: "Streaming clone · Frontend",
    description:
      "A Disney+ Hotstar clone spanning films, series, originals and live sports — built from scratch with vanilla HTML, CSS and JavaScript.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    image: "/assets/work/Disney.png",
    links: [
      {
        label: "Source",
        href: "https://github.com/KrishRamani2/Disney-plus-hotstar-clone",
        kind: "code",
      },
    ],
  },
  {
    title: "TinDog",
    type: "Landing page · Frontend",
    description:
      "A playful dating concept for dogs — swipe right for the paw-some ones — with a responsive Bootstrap layout.",
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    image: "/assets/work/TinDog.jpeg",
    links: [
      {
        label: "Source",
        href: "https://github.com/KrishRamani2/Tin_Dog_Project",
        kind: "code",
      },
    ],
  },
];

export type Achievement = {
  name: string;
  result: "Winner" | "Shortlisted" | "Participant";
  venue: string;
  date: string;
  note?: string;
  link?: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    name: "Smart India Hackathon 2025",
    result: "Winner",
    venue: "Grand Finale · IIT Jammu",
    date: "Dec 2025",
    note: "Won the Software Edition grand finale with team MERGE CONFLICTS and a ₹1,50,000 prize.",
    link: "https://www.linkedin.com/posts/krishramani_smartindiahackathon-sih2025-hackathonjourney-activity-7405559074547027968-YJZc?utm_source=share&utm_medium=member_desktop&rcm=ACoAAENUX8ABLH8dDaji9HBIAWIvA3Gkf_cp-4I",
  },
  {
    name: "Techvanza Hackathon",
    result: "Winner",
    venue: "Usha Pravin Gandhi College, Mumbai",
    date: "Jan 2026",
    note: "Took first place with an innovative MERN stack build; announcement shared on LinkedIn.",
    link: "https://www.linkedin.com/posts/krishramani_techvanza-hackathonwin-firstplace-activity-7424085221295300608-hGOk?utm_source=share&utm_medium=member_desktop&rcm=ACoAAENUX8ABLH8dDaji9HBIAWIvA3Gkf_cp-4I",
  },
  {
    name: "ISRO Bharatiya Antariksh Hackathon",
    result: "Participant",
    venue: "ISRO",
    date: "Sept 2025",
    link: "https://drive.google.com/file/d/1Zy60LbECNXjZIrJgmmDMHAMTgPHNYEKN/view?usp=sharing",
  },
  {
    name: "Agentic AI Day",
    result: "Participant",
    venue: "Google",
    date: "Sept 2025",
    link: "https://drive.google.com/file/d/1Itld15ZBLTullo48BFnl2Rqn4qlFI2wK/view?usp=sharing",
  },
  {
    name: "IDEATHON",
    result: "Participant",
    venue: "VPPCE",
    date: "Sept 2025",
    link: "https://drive.google.com/file/d/1NFASlnp9RUBz2hNR5s1sUefm-w6Ox0pP/view?usp=sharing",
  },
  {
    name: "Codeshastra XI",
    result: "Shortlisted",
    venue: "DJSCE, Mumbai",
    date: "Apr 2025",
    link: "https://drive.google.com/file/d/1ywV1wzcyEp2UpyipblkRosz69LeMXlBS/view?usp=sharing",
  },
  {
    name: "AR/VR Hackathon",
    result: "Shortlisted",
    venue: "KJSCE, Vidyavihar",
    date: "Feb 2025",
    link: "https://drive.google.com/file/d/1iK17AXRDEWUX7NZnYaFKjw1ma9RrRHFN/view?usp=sharing",
  },
  {
    name: "DataHack 3.0",
    result: "Shortlisted",
    venue: "DJSCE, Mumbai",
    date: "Oct 2024",
    link: "https://drive.google.com/file/d/1fsoxAQwX0gG34IdJqf2rtwJH__pjugw3/view",
  },
  {
    name: "MumbaiHack",
    result: "Shortlisted",
    venue: "Atlas SkillTech University",
    date: "Oct 2024",
    link: "https://drive.google.com/file/d/1neYVBRiMvccYhcy4mR9WwJbEuVW60v8N/view?usp=sharing",
  },
  {
    name: "SIH Internal Hackathon 2024",
    result: "Shortlisted",
    venue: "DJSCE, Mumbai",
    date: "Aug 2024",
  },
];

export const WINS = ACHIEVEMENTS.filter((item) => item.result === "Winner");
export const LEDGER = ACHIEVEMENTS.filter((item) => item.result !== "Winner");

export type ExperienceItem = {
  company: string;
  position: string;
  duration: string;
  links?: { label: string; href: string }[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Nexsys Technologies LLC, UAE",
    position: "Full Stack Developer Intern",
    duration: "Jun 2025 — Aug 2025",
  },
  {
    company: "Teknogeeks",
    position: "Backend Developer Intern",
    duration: "Jun 2024 — Aug 2024",
    links: [
      {
        label: "Offer letter",
        href: "https://drive.google.com/file/d/1j8LY1KiF6SBashAxLt8zLHL6NysmGDEv/view?usp=sharing",
      },
      {
        label: "Certificate",
        href: "https://drive.google.com/file/d/1NfW97Mumo6JRxHVO-dYLg4IREo2TDDQA/view?usp=sharing",
      },
      {
        label: "Letter of appreciation",
        href: "https://drive.google.com/file/d/1iJZhHbhRD7tCyxA3bV-JzqJrpDtZ5bFX/view?usp=sharing",
      },
      {
        label: "Evaluation report",
        href: "https://drive.google.com/file/d/1Bf3wxNXpUCDbuUCLCX05ahYtxbYhapNP/view?usp=sharing",
      },
    ],
  },
  {
    company: "DJS Antariksh",
    position: "Coding Team Member",
    duration: "Apr 2024 — Nov 2024",
  },
];

export type EducationItem = {
  institution: string;
  degree: string;
  duration: string;
  metric: string;
  metricLabel: string;
};

export const EDUCATION: EducationItem[] = [
  {
    institution: "Dwarkadas J. Sanghvi College of Engineering",
    degree: "B.Tech · Electronics & Telecommunication",
    duration: "2023 — 2027",
    metric: "8.25",
    metricLabel: "CGPA",
  },
  {
    institution: "Rahul International School, Mira Road",
    degree: "CBSE",
    duration: "2023",
    metric: "76%",
    metricLabel: "Percentage",
  },
  {
    institution: "RBK Kankia School",
    degree: "ICSE",
    duration: "2020",
    metric: "96.2%",
    metricLabel: "Percentage",
  },
];

export const SERVICES = [
  {
    title: "Full Stack Web Apps",
    description:
      "Production-ready MERN and Next.js products — auth, dashboards, carts, admin panels and REST APIs that hold up in production.",
    tags: ["Next.js", "MERN", "REST APIs"],
  },
  {
    title: "Cross-Platform Mobile",
    description:
      "React Native apps for Android and iOS with real-time features, voice interaction and multilingual interfaces.",
    tags: ["React Native", "TypeScript", "Firebase"],
  },
  {
    title: "AI-Powered Features",
    description:
      "Chat assistants, speech transcription and data-auditing workflows wired into your product with modern LLM APIs.",
    tags: ["Gemini API", "Speech-to-text", "Chatbots"],
  },
];
