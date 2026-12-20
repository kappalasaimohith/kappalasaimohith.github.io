import { FaLinkedin, FaGithub, FaInstagram, FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

/* =========================
   BASIC INFO (Verified via Resume)
========================= */
export const info = {
  greeting: "HELLO, I'M ",
  name: "Sai Mohith Kappala",
  title: "Full-Stack Developer & Software Engineer",
  tagline: "Building reliable systems from the database & runtime boundary up.",
  phone: "+91-7569400290",
  location: "Andhra Pradesh, India",
};

/* =========================
   ABOUT
========================= */
export const about = [
  {
    about_me: `I’m a Computer Science graduate (B.Tech, JNTUGV) and Full-Stack Engineer focused on building scalable, high-performance web applications and practical AI workflows.
My engineering work spans isolated Docker execution sandboxes, PostgreSQL Row Level Security (RLS), real-time WebSocket systems, and local LLM inference pipelines using Ollama (LLaMA 3.2B).
Outside of building products, I’ve solved 700+ algorithmic problems across LeetCode (Max Rating: 1828) and Codeforces (Max Rating: 1173), and I enjoy Linux tooling and chess.`,
  },
];

export const technologies = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "C/C++",
  "PostgreSQL",
  "Docker",
];

/* =========================
   EXPERIENCE (Verified via Resume & Ubuntu Profile)
========================= */
export const experiences = [
  {
    jobTitle: "ASE · Windows Administrator",
    company: "Tata Consultancy Services (TCS)",
    location: "India",
    duration: "Jul 2026 – Present",
    description: [
      "Administering Windows Server environments and managing user accounts, permissions, and access controls through Active Directory.",
      "Monitoring server performance, troubleshooting infrastructure issues, and providing technical support.",
      "Performing routine system maintenance, security patching, Windows updates, and incident management.",
    ],
    technologies: [
      "Windows Server",
      "Active Directory",
      "Access Control",
      "Security Patching",
      "Infrastructure Support",
    ],
  },
  {
    jobTitle: "AI Engineer Intern",
    company: "Suproc (prev. Deep Learning Titans)",
    location: "Remote",
    duration: "Nov 2025 – Dec 2025",
    description: [
      "Automated a lead intelligence pipeline by extracting and structuring 2,000+ profiles from external sources using Apify.",
      "Implemented LLM-based lead scoring and personalized outreach generation powered by DeepSeek API.",
      "Migrated AI inference from OpenAI API to a local LLaMA 3.2B model running on Ollama to improve control and eliminate external inference dependency.",
    ],
    technologies: ["Python", "Apify", "Ollama (LLaMA 3.2B)", "DeepSeek API", "LLM Scoring"],
  },
  {
    jobTitle: "Full Stack Developer Intern",
    company: "GA Digital Solutions",
    location: "Hyderabad, IN",
    duration: "May 2024 – Jul 2024",
    description: [
      "Contributed to the development of a full-stack recruitment tracking system streamlining candidate workflows using React and Django.",
      "Implemented responsive UI components using Ant Design for consistent cross-device compatibility.",
      "Integrated role-based access control (RBAC) and third-party APIs to strengthen application security.",
    ],
    technologies: ["React", "Django", "Ant Design", "RBAC", "REST APIs"],
  },
];

/* =========================
   EDUCATION (Verified via Resume)
========================= */
export const education = [
  {
    institution: "Jawaharlal Nehru Technological University, Gurajada Vizianagaram",
    shortName: "JNTUGV",
    degree: "B.Tech in Computer Science",
    duration: "Dec 2021 – Apr 2025",
    scoreLabel: "CGPA",
    scoreValue: "7.35",
  },
  {
    institution: "Tirumala Junior College, R. Tallavalasa",
    shortName: "Tirumala Junior College",
    degree: "Intermediate (Class XII)",
    duration: "2019 – 2021",
    scoreLabel: "PERCENTAGE",
    scoreValue: "96.6%",
  },
  {
    institution: "ARDAR E. M. School, Konada Jn.",
    shortName: "ARDAR E. M. School",
    degree: "Secondary School Certificate (Class X)",
    duration: "2019",
    scoreLabel: "GPA",
    scoreValue: "9.8",
  },
];

/* =========================
   ACHIEVEMENTS & PROFILES (Verified via Resume)
========================= */
export const achievements = [
  {
    kicker: "ALGORITHMS & DSA",
    metric: "700+",
    title: "Competitive Programming Problems Solved",
    detail: "LeetCode Max Rating: 1828 · Codeforces Max Rating: 1173",
  },
  {
    kicker: "LEADERSHIP",
    metric: "80+",
    title: "Event Organizer — CRESENCE 2k24",
    detail: "Managed a national-level technical event with 80+ participants.",
  },
  {
    kicker: "ENGINEERING EXPO",
    metric: "2ND",
    title: "Project Expo — Second Prize Winner",
    detail: "Secured 2nd place in a college-wide project competition.",
  },
];

export const codingProfiles = [
  {
    label: "LeetCode",
    handle: "saimohithkappala",
    stat: "Max Rating 1828",
    href: "https://leetcode.com/u/saimohithkappala/",
  },
  {
    label: "Codeforces",
    handle: "saimohithkappala",
    stat: "Max Rating 1173",
    href: "https://codeforces.com/profile/saimohithkappala",
  },
];

export const chessProfile = {
  platform: "Chess.com",
  username: "Sai_Mohith",
  href: "https://www.chess.com/member/Sai_Mohith",
  ratings: {
    rapid: 1319,
    rapidBest: 1340,
    blitz: 1282,
    bullet: 1311,
    daily: 1397,
    tacticsBest: 1927,
  },
};

/* =========================
   PROJECTS
========================= */
export const projects = [
  {
    title: "Online Compiler",
    description: [
      "Supports real-time code execution in multiple languages: Python, JavaScript, Go, PHP, Rust, C++, and Swift.",
      "Built with Next.js and CodeMirror for a responsive, syntax-aware code editor.",
      "Docker-based backend (Node.js) securely compiles and runs code in isolated containers.",
      "Designed for seamless user experience with efficient execution feedback.",
    ],
    tech: ["Next.js", "Node.js", "CodeMirror", "Docker"],
    github: "https://github.com/kappalasaimohith/online_compiler_frontend",
    demo: "https://online-compiler-frontend-phi.vercel.app/",
    embeddable: true,
  },
  {
    title: "Visitor Management System",
    description: [
      "MyGate-style community platform where residents pre-authorise visitors, guards manage check-in/out, and admins oversee operations.",
      "Built with Supabase (Postgres + RLS) for secure authentication and strict role-based access control across residents, guards, and admins.",
      "Supports real-time visitor approvals and tracking along with an AI Copilot using the Gemini API for natural-language assistance and notifications.",
      "Every action creates an immutable audit trail ensuring transparency and accountability throughout the system for admins.",
    ],
    tech: ["React", "Node.js", "Supabase", "PostgreSQL", "RLS", "Gemini API", "Vercel"],
    github: "https://github.com/visitor-management-system",
    demo: "https://visitor-management-system-gray.vercel.app/",
    embeddable: false,
  },
  {
    title: "Edit Sync",
    description: [
      "Real-time collaborative text and markdown editor with support for .md and .txt files, live preview, and theme switching.",
      "Built using React, TypeScript, Node.js, MongoDB, Supabase, and shadcn/ui for a responsive cross-device interface.",
      "Includes syntax highlighting, deterministic undo/redo, and low-latency multi-user editing without merge conflicts.",
      "Optimized for smooth collaboration across desktop and mobile viewports.",
    ],
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Supabase", "shadcn/ui"],
    github: "https://github.com/kappalasaimohith/edit-sync-frontend",
    demo: "https://edit-sync.vercel.app/",
    embeddable: true,
  },
  {
    title: "Portfolio Website",
    description: [
      "Personal portfolio built using React, TypeScript, GSAP, Framer Motion, and Lenis.",
      "Features Obsidian Atelier dark mode & Warm Ivory Print light mode with radial View Transitions.",
      "Includes pinned horizontal case-study storytelling, interactive runtime canvases, and Markdown engineering notes.",
      "Engineered for 120fps motion, keyboard accessibility, and responsive layout clarity.",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion"],
    github: "https://github.com/kappalasaimohith/kappalasaimohith.github.io",
    demo: "https://kappalasaimohith.vercel.app/",
    embeddable: false,
    isSelf: true,
  },
  {
    title: "Chat App",
    description: [
      "Real-time messaging application supporting direct and group conversations with persistent message storage.",
      "Built with Node.js, Express, WebSockets, Supabase, and PostgreSQL for reliable delivery and auth.",
      "Queued message delivery for offline users alongside live presence status tracking.",
      "Frontend built with React, Tailwind CSS, and Vite for a responsive cross-device UI.",
    ],
    tech: ["Node.js", "Express", "WebSocket", "Supabase", "PostgreSQL", "React", "Tailwind CSS"],
    github: "https://github.com/kappalasaimohith/chat_app_front",
    demo: "https://chat-app-frontend-jarvis.vercel.app/",
    embeddable: true,
  },
  {
    title: "Ecommerce Scraper",
    description: [
      "Streamlit-based web app scraping product details from Amazon and Flipkart product pages.",
      "Extracts title, price, MRP, rating, reviews, discount, description, and features via Requests and BeautifulSoup.",
      "Summarizes product reviews and content using a fine-tuned T5 model via Hugging Face Transformers and PyTorch.",
      "Displays structured comparisons with expandable sections and interactive Pandas tables.",
    ],
    tech: ["Python", "Streamlit", "Pandas", "BeautifulSoup", "Transformers (Hugging Face)", "PyTorch"],
    github: "https://github.com/kappalasaimohith/scraper",
    demo: "https://ecommerce-scraper.streamlit.app/",
    embeddable: true,
  },
  {
    title: "Weather App",
    description: [
      "Node.js and Express app fetching real-time weather data from the OpenWeather API.",
      "Displays temperature, humidity, wind speed, and atmospheric visibility cleanly.",
      "Implements 60-second response caching and express-rate-limit protection.",
      "Responsive UI built with HTML, CSS, and vanilla JavaScript.",
    ],
    tech: ["Node.js", "Express", "HTML", "CSS", "JavaScript", "OpenWeather API"],
    github: "https://github.com/kappalasaimohith/Weather",
    demo: "https://weather-tc9g.onrender.com",
    embeddable: true,
  },
  {
    title: "NOTES-APP",
    description: [
      "Full-stack CRUD note-taking application built on the MERN stack (MongoDB, Express, React, Node.js).",
      "Responsive interface styled with Tailwind CSS.",
      "Secure user authentication with login and session handling.",
      "Supports real-time creation, editing, reading, and deletion of personal notes.",
    ],
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    github: "https://github.com/kappalasaimohith/NOTES-MERN",
    demo: "https://notes-mern-beta.vercel.app/",
    embeddable: true,
  },
];

/* =========================
   SKILLS (Verified via Resume & Projects)
========================= */
export const skillCategories = [
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C/C++", "Java", "SQL"],
  },
  {
    category: "Frontend & UI",
    skills: ["React", "Next.js", "Tailwind CSS", "Ant Design", "shadcn/ui", "HTML5", "CSS3"],
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Django", "REST APIs", "WebSockets", "Authentication", "RBAC"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Supabase", "RLS", "Schema Design"],
  },
  {
    category: "AI & Inference",
    skills: ["Ollama (LLaMA 3.2B)", "Gemini API", "DeepSeek API", "Apify", "LLM Integration"],
  },
  {
    category: "DevOps, Systems & Testing",
    skills: [
      "Docker",
      "Linux",
      "Windows Server",
      "Active Directory",
      "Shell Scripting",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "CMake",
      "Google Test (gtest)",
    ],
  },
];

/* =========================
   SOCIAL LINKS
========================= */
export const socialLinks = [
  {
    href: "https://linkedin.com/in/kappalasaimohith",
    label: "LinkedIn",
    icon: <FaLinkedin />,
  },
  {
    href: "https://github.com/kappalasaimohith",
    label: "GitHub",
    icon: <FaGithub />,
  },
  {
    href: "https://discord.com/users/kappalasaimohith",
    label: "Discord",
    icon: <FaDiscord />,
  },
  {
    href: "https://x.com/KappalaSaiMohit",
    label: "Twitter",
    icon: <FaXTwitter />,
  },
  {
    href: "https://instagram.com/saimohithk",
    label: "Instagram",
    icon: <FaInstagram />,
  },
];

/* =========================
   CONTACT
========================= */
export const email = "kappalasaimohith2003@gmail.com";

export const contact = [
  {
    label: "Email",
    value: email,
    href: `mailto:${email}`,
  },
  {
    header: "Get in Touch",
  },
  {
    description:
      "I'm currently open to new opportunities. Feel free to reach out if you have a project, question, or just want to connect.",
  },
];

/* =========================
   REPO URL
========================= */
export const repoUrl = "https://github.com/kappalasaimohith/kappalasaimohith.github.io";
