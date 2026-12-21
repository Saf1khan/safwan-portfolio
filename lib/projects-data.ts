export interface ProjectData {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  image: string;
  heroImage?: string;
  year: string;
  role?: string;
  projectType: string;
  liveUrl?: string;
  githubUrl?: string;
  overviewText: string;
  skillTags: string[];
  techStack: string[];
  videoUrl?: string;
  roleTitle: string;
  responsibilities: string[];
  impact: string[];
}

export const projectsData: ProjectData[] = [
  {
    slug: "billguard",
    title: "BillGuard",
    subtitle: "Hospital bill review",
    description: "Before discharge",
    category: "Healthcare",
    image: "/projects/vexlogic-ai.jpg",
    year: "2026",
    projectType: "Billing audit tool",
    liveUrl: "https://billguard-lemon.vercel.app",
    overviewText: "BillGuard helps patients review hospital bills before discharge. It groups charges by payment status and flags items that may need clarification.",
    skillTags: [
      "Next.js",
      "TypeScript",
      "React",
      "Gemini API"
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Gemini API"
    ],
    roleTitle: "Full-stack developer",
    responsibilities: [
      "Built a document extraction flow for hospital bills.",
      "Separated the billing calculations from AI extraction with a TypeScript rules engine.",
      "Designed an itemized breakdown of flagged charges."
    ],
    impact: [
      "Patients can trace a flagged amount back to a specific item.",
      "A sample case lets visitors explore the audit without uploading documents."
    ]
  },
  {
    slug: "gridpulse-uk",
    title: "GridPulse UK",
    subtitle: "Power procurement",
    description: "Forecasts and risk",
    category: "Energy Analytics",
    image: "/projects/vexlogic-business.jpg",
    year: "2026",
    projectType: "Energy analytics dashboard",
    liveUrl: "https://kjhwr-delta.vercel.app",
    overviewText: "GridPulse UK compares wind forecasts with actual generation in Great Britain. The dashboard shows how forecast errors can affect day-ahead electricity purchases.",
    skillTags: [
      "FastAPI",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    techStack: [
      "FastAPI",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python"
    ],
    roleTitle: "Full-stack developer",
    responsibilities: [
      "Connected forecast and generation data to the dashboard.",
      "Built controls for comparing weeks and forecast cutoffs.",
      "Developed the procurement simulator."
    ],
    impact: [
      "Users can compare forecast accuracy across time periods.",
      "The simulator helps users explore different purchasing scenarios."
    ]
  },
  {
    slug: "firewall-logs-reader",
    title: "Firewall Logs Reader",
    subtitle: "Network activity",
    description: "From logs to events",
    category: "Security",
    image: "/projects/comra.jpg",
    year: "2026",
    projectType: "Log analysis platform",
    overviewText: "Firewall Logs Reader turns raw firewall logs into structured records. The web interface brings parsed events together for review.",
    skillTags: [
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL"
    ],
    techStack: [
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Python",
      "SQLAlchemy",
      "Redis",
      "Docker",
      "Vite"
    ],
    roleTitle: "Full-stack developer",
    responsibilities: [
      "Built the log ingestion and parsing pipeline.",
      "Connected FastAPI to PostgreSQL and Redis.",
      "Developed the React interface and configured Docker Compose."
    ],
    impact: [
      "Structured records make individual events easier to inspect.",
      "Docker Compose starts the application and its supporting services together."
    ]
  },
  {
    slug: "ppro",
    title: "PPRO",
    subtitle: "Mobile onboarding",
    description: "From sign-up to sign-in",
    category: "Mobile App",
    image: "/projects/superhost.jpg",
    year: "2026",
    projectType: "Android application",
    overviewText: "PPRO pairs an Android app with a FastAPI backend. The onboarding flow connects registration, one-time code verification and authenticated access.",
    skillTags: [
      "Expo",
      "FastAPI",
      "Python",
      "JWT"
    ],
    techStack: [
      "Expo",
      "FastAPI",
      "Python",
      "JWT",
      "Argon2id"
    ],
    roleTitle: "Full-stack developer",
    responsibilities: [
      "Built mobile onboarding screens with Expo.",
      "Implemented six-digit verification codes and Argon2id password hashing.",
      "Connected authenticated requests to the API using JWTs."
    ],
    impact: [
      "Users can register and verify their accounts in one mobile flow.",
      "The backend checks authentication before granting access."
    ]
  },
  {
    slug: "rocket-ai",
    title: "Rocket AI",
    subtitle: "Interview practice",
    description: "Resume-based sessions",
    category: "AI Assistant",
    image: "/project/rocket-ai/cover",
    year: "2026",
    projectType: "AI web application",
    overviewText: "Rocket AI brings resume details, voice setup and interview practice into one workspace. Users can prepare mock sessions and review their session history.",
    skillTags: [
      "Next.js",
      "React",
      "Gemini API",
      "Framer Motion"
    ],
    techStack: [
      "Next.js",
      "React",
      "Gemini API",
      "Framer Motion"
    ],
    roleTitle: "Full-stack developer",
    responsibilities: [
      "Built resume input for PDFs and pasted text.",
      "Added voice recording to session setup.",
      "Created filters for active and past sessions."
    ],
    impact: [
      "Users can tailor practice sessions to their own projects.",
      "Session filters help users find previous calls."
    ]
  },
  {
    slug: "humanly-os",
    title: "Humanly OS",
    subtitle: "Workforce housing",
    description: "An interactive platform tour",
    category: "Web Design",
    image: "/project/humanly-os/cover",
    year: "2026",
    projectType: "Interactive website",
    overviewText: "The Humanly OS website introduces a workforce housing platform. Visitors can explore the development model, learn about the team and request investor information.",
    skillTags: [
      "Next.js",
      "React",
      "GSAP",
      "Framer Motion"
    ],
    techStack: [
      "Next.js",
      "React",
      "GSAP",
      "Framer Motion",
      "Lenis",
      "React Hook Form",
      "Zod"
    ],
    roleTitle: "Frontend developer",
    responsibilities: [
      "Developed the platform, community and investor sections.",
      "Built animated transitions between sections.",
      "Added a form for requesting investor materials."
    ],
    impact: [
      "Visitors can follow the housing model from land acquisition to resident services.",
      "Investors can request access to the data room directly."
    ]
  }
];

export function getProjectBySlug(slug: string) {
  return projectsData.find((project) => project.slug === slug);
}
