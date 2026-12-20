import {
  Briefcase,
  GraduationCap,
  Home,
  User,
  FolderKanban,
  Mail,
  BookOpen,
  Wrench,
  FileText,
  Award,
  Linkedin,
  Twitter,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import type { TerminalLine } from "../ubuntu/TerminalMockup";
import { SiSignal } from "react-icons/si";
export const personalInfo = {
  name: "Sai Mohith Kappala",
  username: "kappalasaimohith",
  role: "Full-Stack Developer",
  location: "India",
  experience: "0-1 years exp",
  bio: [
    "I'm a Full-Stack Developer focused on building scalable, high-performance web applications. My work ranges from real-time tools and systems to AI integrations that improve user experiences. I enjoy solving complex problems using modern technologies like React, Node.js, Supabase, and Docker.",
    "Outside of coding, I'm passionate about competitive problem solving, exploring emerging tech, and playing chess.",
  ],
  tags: ["Full-Stack", "Real-time Systems", "AI Integration", "Scalable Web Apps", "Cloud"],
  email: "kappalasaimohith2003@gmail.com",
};

export const terminalLines: TerminalLine[] = [
  { text: "Welcome to Sai Mohith Kappala's Portfolio", type: "comment", delay: 300 },
  { text: "neofetch", type: "command", delay: 400 },
  { text: "OS: Linux x86_64", type: "output", delay: 100 },
  { text: "Role: Full-Stack Developer", type: "output", delay: 100 },
  { text: "Experience: 0-1 years", type: "output", delay: 100 },
  { text: "Languages: Python, Java, JavaScript, C/C++, SQL", type: "output", delay: 100 },
  { text: "Frameworks: React, Node.js, Express.js, Django, Tailwind CSS", type: "output", delay: 100 },
  { text: "Databases: MongoDB, PostgreSQL, Supabase", type: "output", delay: 100 },
  { text: "Chess.com (@Sai_Mohith): Rapid 1319 · Bullet 1311 · Blitz 1282", type: "output", delay: 100 },
  { text: "cat status.txt", type: "command", delay: 400 },
  { text: "🟢 Available for opportunities & collaboration", type: "output", delay: 200 },
];

export const timeline = [
  {
    year: "Jul 2026 – Present",
    icon: Briefcase,
    title: "ASE @ Tata Consultancy Services",
    role: "Windows Administrator",
    desc: "Working on Windows administration and IT infrastructure support.",
    points: [
      "Administering Windows Server environments, managing user accounts, permissions, and access controls through Active Directory",
      "Monitoring server performance, troubleshooting infrastructure issues, and providing technical support",
      "Performing routine system maintenance, security patching, Windows updates, and incident management"
    ],
  }
  ,
  {
    year: "Nov 2025 – Dec 2025",
    icon: Briefcase,
    title: "AI Engineer Intern @ Suproc(prev. Deep Learning Titans)",
    desc: "Automated lead data extraction and AI-driven lead scoring system.",
    points: [
      "Automated lead data extraction using Apify for large-scale profile analysis",
      "Implemented AI-driven lead scoring using DeepSeek API",
      "Generated personalized outreach messages based on lead quality",
    ],
  },
  {
    year: "May 2024 – Jul 2024",
    icon: Briefcase,
    title: "Full Stack Developer Intern @ G. A. Digital Solutions",
    desc: "Built recruitment management platform with secure authentication.",
    points: [
      "Built core modules for recruitment management platform using React and Django",
      "Implemented secure authentication and role-based access control (RBAC)",
      "Designed responsive dashboards and forms to improve usability",
    ],
  },
  {
    year: "2021-2025",
    icon: GraduationCap,
    title: "B.Tech in Computer Science",
    desc: "Jawaharlal Nehru Technological University, Gurajada Vizianagaram",
    points: [
      "CGPA: 7.35",
      "Solved 700+ competitive programming problems",
      "Event Organizer - CRESENCE 2k24",
    ],
  },
];

export const skills = [
  { name: "HTML5", category: "Frontend", color: "hsl(15, 80%, 55%)" },
  { name: "CSS3", category: "Frontend", color: "hsl(240, 100%, 50%)" },
  { name: "JavaScript", category: "Frontend", color: "hsl(50, 90%, 50%)" },
  { name: "TypeScript", category: "Frontend", color: "hsl(210, 80%, 55%)" },
  { name: "React", category: "Frontend", color: "hsl(195, 80%, 55%)" },
  { name: "Tailwind CSS", category: "Frontend", color: "hsl(195, 80%, 55%)" },
  { name: "Ant Design", category: "Frontend", color: "hsl(0, 0%, 45%)" },
  { name: "shadcn/ui", category: "Frontend", color: "hsl(240, 60%, 50%)" },
  { name: "Node.js", category: "Backend", color: "hsl(120, 50%, 45%)" },
  { name: "Express.js", category: "Backend", color: "hsl(0, 0%, 40%)" },
  { name: "Django", category: "Backend", color: "hsl(120, 50%, 30%)" },
  { name: "REST APIs", category: "Backend", color: "hsl(15, 70%, 50%)" },
  { name: "WebSockets", category: "Backend", color: "hsl(270, 80%, 55%)" },
  { name: "Authentication & RBAC", category: "Backend", color: "hsl(0, 100%, 50%)" },
  { name: "MongoDB", category: "Databases", color: "hsl(120, 50%, 45%)" },
  { name: "PostgreSQL", category: "Databases", color: "hsl(210, 50%, 50%)" },
  { name: "Supabase", category: "Databases", color: "hsl(130, 80%, 55%)" },
  { name: "SQL", category: "Databases", color: "hsl(210, 50%, 50%)" },
  { name: "Schema Design", category: "Databases", color: "hsl(50, 70%, 50%)" },
  { name: "Gemini API", category: "AI & Intelligent Systems", color: "hsl(280, 100%, 50%)" },
  { name: "Deepseek API", category: "AI & Intelligent Systems", color: "hsl(140, 100%, 50%)" },
  { name: "Ollama / Local LLMs", category: "AI & Intelligent Systems", color: "hsl(340, 100%, 50%)" },
  { name: "AI Automation", category: "AI & Intelligent Systems", color: "hsl(30, 100%, 50%)" },
  { name: "Lead Extraction (Apify)", category: "AI & Intelligent Systems", color: "hsl(260, 100%, 50%)" },
  { name: "LLM-based Generation", category: "AI & Intelligent Systems", color: "hsl(160, 100%, 50%)" },
  { name: "Git & GitHub", category: "DevOps & Tools", color: "hsl(15, 80%, 50%)" },
  { name: "Docker", category: "DevOps & Tools", color: "hsl(210, 70%, 55%)" },
  { name: "Linux", category: "DevOps & Tools", color: "hsl(50, 70%, 50%)" },
  { name: "Shell Scripting", category: "DevOps & Tools", color: "hsl(200, 50%, 50%)" },
  { name: "VS Code", category: "DevOps & Tools", color: "hsl(200, 100%, 50%)" },
  { name: "Postman", category: "DevOps & Tools", color: "hsl(260, 100%, 50%)" },
  { name: "Google Test (gtest)", category: "Testing & Build", color: "hsl(120, 60%, 50%)" },
  { name: "CMake", category: "Testing & Build", color: "hsl(0, 60%, 50%)" },
  { name: "Unit Testing", category: "Testing & Build", color: "hsl(180, 100%, 50%)" },
  { name: "Integration Testing", category: "Testing & Build", color: "hsl(120, 100%, 50%)" },
];

export const skillCategories = ["All", "Frontend", "Backend", "Databases", "AI & Intelligent Systems", "DevOps & Tools", "Testing & Build"];

export const projects = [
  {
    title: "Visitor Management System",
    desc: "MyGate-style platform with role-based access control, real-time approvals, AI Copilot integration via Gemini API, and immutable audit trails for transparency.",
    tags: ["React", "Node.js", "Supabase", "PostgreSQL", "Gemini API"],
    stars: 0,
    language: "JavaScript",
    langColor: "hsl(50, 90%, 50%)",
    codeSnippet: `const handleVisitorCheck = async (visitorId) => {\n  const { data, error } = await supabase\n    .from('visitors')\n    .update({ status: 'checked_in', timestamp: new Date() })\n    .eq('id', visitorId);\n  if (!error) handleNotification(visitorId);\n};`,
    source: "https://github.com/visitor-management-system",
    preview: "https://visitor-management-system-gray.vercel.app/",
  },
  {
    title: "Edit Sync",
    desc: "Collaborative real-time text editor supporting .md and .txt files. Built with React, TypeScript, and shadcn/ui with conflict-free editing and syntax highlighting.",
    tags: ["React", "TypeScript", "shadcn/ui", "WebSocket"],
    stars: 0,
    language: "TypeScript",
    langColor: "hsl(210, 80%, 55%)",
    codeSnippet: `const handleEditorChange = async (content) => {\n  setContent(content);\n  socket.emit('document_update', { \n    content, \n    userId: user.id,\n    documentId: doc.id \n  });\n};`,
    source: "https://github.com/kappalasaimohith/edit-sync-frontend",
    preview: "https://edit-sync.vercel.app/",
  },
  {
    title: "Online Compiler",
    desc: "Real-time code execution for 7+ languages (Python, JS, Go, Rust, C++, etc.). Docker-based backend with Next.js editor and CodeMirror syntax highlighting.",
    tags: ["Next.js", "Node.js", "Docker", "CodeMirror", "TypeScript"],
    stars: 0,
    language: "TypeScript",
    langColor: "hsl(210, 80%, 55%)",
    codeSnippet: `const executeCode = async (code, language) => {\n  const response = await fetch('/api/execute', {\n    method: 'POST',\n    body: JSON.stringify({ code, language })\n  });\n  return response.json();\n};`,
    source: "https://github.com/kappalasaimohith/online_compiler_frontend",
    preview: "https://online-compiler-frontend-phi.vercel.app/",
  },
  {
    title: "Chat App",
    desc: "Real-time messaging with WebSocket support for group and direct chat. Built with Node.js and Supabase, includes user authentication, presence tracking, and offline message queuing.",
    tags: ["React", "Node.js", "Supabase", "WebSocket", "Tailwind CSS"],
    stars: 0,
    language: "JavaScript",
    langColor: "hsl(50, 90%, 50%)",
    codeSnippet: `io.on('connection', (socket) => {\n  socket.on('send_message', (data) => {\n    saveMessage(data);\n    io.emit('receive_message', {\n      message: data.text,\n      user: data.user,\n      timestamp: new Date()\n    });\n  });\n});`,
    source: "https://github.com/kappalasaimohith/chat_app_front",
    preview: "https://chat-app-frontend-jarvis.vercel.app/",
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio showcasing projects, skills, and experience. Built with React, TypeScript, and Tailwind CSS featuring smooth scrolling and responsive design.",
    tags: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    stars: 0,
    language: "TypeScript",
    langColor: "hsl(210, 80%, 55%)",
    codeSnippet: `export const projects = projects.map(p => ({\n  ...p,\n  featured: p.featured || false\n}));`,
    source: "https://github.com/kappalasaimohith/portfolio",
    preview: "https://kappalasaimohith.vercel.app/",
  },
  {
    title: "Ecommerce Scraper",
    desc: "Streamlit web app that scrapes Amazon and Flipkart product details (price, rating, reviews, features) and summarizes content using fine-tuned T5 model from Hugging Face.",
    tags: ["Python", "Streamlit", "BeautifulSoup", "Pandas", "Transformers", "PyTorch"],
    stars: 0,
    language: "Python",
    langColor: "hsl(240, 100%, 50%)",
    codeSnippet: `const scrapeProduct = async (url) => {\n  const response = await fetch(url);\n  const soup = BeautifulSoup(response.text, 'html.parser');\n  return extractProductData(soup);\n};`,
    source: "https://github.com/kappalasaimohith/scraper",
    preview: "https://ecommerce-scraper.streamlit.app/",
  },
  {
    title: "Weather App",
    desc: "Node.js and Express app fetching real-time weather data from OpenWeather API with caching (60s) and rate limiting. Responsive UI with vanilla JS and Moment.js.",
    tags: ["Node.js", "Express", "OpenWeather API", "HTML", "CSS", "JavaScript"],
    stars: 0,
    language: "JavaScript",
    langColor: "hsl(50, 90%, 50%)",
    codeSnippet: `app.get('/weather/:city', async (req, res) => {\n  const weather = await fetchWeather(req.params.city);\n  res.json({ temperature: weather.temp, humidity: weather.humidity });\n});`,
    source: "https://github.com/kappalasaimohith/Weather",
    preview: "https://weather-tc9g.onrender.com",
  },
  {
    title: "Notes App",
    desc: "Full-stack CRUD note-taking app built with React, Node.js, Express, MongoDB, and Tailwind CSS. Features user authentication, session handling, and real-time updates.",
    tags: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    stars: 0,
    language: "JavaScript",
    langColor: "hsl(50, 90%, 50%)",
    codeSnippet: `const createNote = async (title, content) => {\n  const response = await fetch('/api/notes', {\n    method: 'POST',\n    body: JSON.stringify({ title, content })\n  });\n  return response.json();\n};`,
    source: "https://github.com/kappalasaimohith/NOTES-MERN",
    preview: "https://notes-mern-beta.vercel.app/",
  },
];

export type BlogContentBlock = string | { label: string; code: string };

export interface BlogPostData {
  title: string;
  excerpt: string;
  date?: string;
  readTime: string;
  tags: string[];
  slug: string;
  content?: BlogContentBlock[];
}

export const blogPosts: BlogPostData[] = [
  {
    title: "What My Amazon Interview Taught Me About Problem Solving",
    excerpt: "Three technical rounds showed me the difference between recognizing an approach and implementing it confidently under interview pressure.",
    date: "April–May",
    readTime: "2 min",
    tags: ["Amazon", "Interview Experience", "DSA", "Learning"],
    slug: "amazon-interview-experience",
    content: [
      "Back in April, I had the opportunity to interview with Amazon, and it turned out to be a valuable learning experience.",
      "The first round began with a question about designing a data structure that supports O(1) lookups while keeping track of recently accessed elements. I immediately thought of a HashMap for constant-time lookups and could explain that part, but I struggled to implement the Doubly Linked List needed to maintain the order of recently used elements.",
      "What stayed with me most was how supportive the interviewer was. He gave me hints and helped me think through the problem, making it feel more like a technical discussion than just an interview.",
      "The second round took place on the same day. The problem involved scheduling and overlapping time intervals. I sorted the start and end times separately and used a two-pointer technique. I was able to solve it and felt fairly confident about my approach.",
      "During the first week of May, I received an update about the next round. It involved an array problem where I had to maintain a variable-size window while satisfying certain conditions. I recognized it as a Sliding Window problem and had a good idea of how to approach it. I got close, but ran out of time before I could finish the implementation.",
      "Looking back, I learned that knowing the right approach and implementing it confidently under interview pressure are two different things. I realized I needed to strengthen my fundamentals, practice implementation, and get more comfortable solving problems from scratch.",
      "I may not have made it through every round, but the experience helped me understand where I stand and what I need to focus on. Still learning, still improving, and definitely coming back stronger.",
    ],
  },
  {
    title: "Designing Trustworthy Visitor Approval Workflows",
    excerpt: "A look at how permissions, real-time approvals, AI assistance, and audit trails fit together in a visitor management project.",
    readTime: "2 min",
    tags: ["System Design", "RBAC", "Supabase", "Gemini API"],
    slug: "visitor-approval-workflows",
    content: [
      "A visitor-management workflow needs to make decisions, permissions, and records easy to understand. My Visitor Management System brings together role-based access control, real-time approvals, AI Copilot integration through the Gemini API, and immutable audit trails for transparency.",
      "Those features address different concerns. Approvals help decisions move forward, role-based access defines who can take which actions, and an audit trail helps make activity traceable. AI assistance can add another way to interact with a workflow, but it should not make permissions unclear.",
      "A useful design starting point is to map the people using a system to the actions they need, then identify which decisions should be recorded. That keeps access rules and accountability in view before adding more interface or automation.",
      "The project uses React, Node.js, Supabase, and PostgreSQL alongside the Gemini API. Building around these concerns is a practical reminder that a smooth workflow depends on both a clear interface and trustworthy handling of decisions.",
    ],
  },
  {
    title: "What Building a Collaborative Text Editor Involves",
    excerpt: "Notes from Edit Sync, a real-time editor for Markdown and text files with conflict-free editing and syntax highlighting.",
    readTime: "2 min",
    tags: ["React", "TypeScript", "WebSocket", "Collaboration"],
    slug: "collaborative-text-editor",
    content: [
      "Edit Sync is a collaborative, real-time text editor that supports Markdown and plain-text files. I built it with React, TypeScript, and shadcn/ui, with conflict-free editing and syntax highlighting.",
      "In a shared editor, the connection is only part of the experience. People also need to understand what they can edit, keep the content readable, and trust that another person's changes will not simply erase their work. Those are useful questions to ask early when planning any collaborative interface.",
      "Supporting a focused set of file types helps keep the product clear. For Edit Sync, Markdown and text files define the scope, while syntax highlighting makes the content easier to scan.",
      "The project brought together a live editing experience and a familiar text-editor interface. It is a useful reminder to think about collaboration, content formats, and readability as parts of the same product rather than isolated features.",
    ],
  },
  {
    title: "From Editor to Execution: Building an Online Compiler",
    excerpt: "How my online compiler project brings together a Next.js editor, CodeMirror, a Docker-based backend, and support for 7+ languages.",
    readTime: "2 min",
    tags: ["Next.js", "Docker", "CodeMirror", "Developer Tools"],
    slug: "online-compiler-project",
    content: [
      "My Online Compiler project provides real-time code execution for more than seven languages. The interface uses a Next.js editor with CodeMirror syntax highlighting, paired with a Docker-based backend.",
      "A compiler experience has two visible parts: writing code and understanding what happened after asking it to run. Keeping the editor responsive and making execution feedback clear are important product concerns, even when the code execution happens in a separate backend.",
      "Containers are one part of building a code-execution service. Any system that runs user-submitted programs also needs careful isolation and resource limits; those are general design requirements, not claims about implementation details in this project.",
      "Working on this project connected frontend editing with backend execution. It also reinforced how developer tools need to make the path from input to result understandable, especially when supporting multiple languages.",
    ],
  },
  {
    title: "Building a Recruitment Platform with React and Django",
    excerpt: "What my full-stack internship work taught me about pairing role-based access with usable recruitment dashboards and forms.",
    readTime: "2 min",
    tags: ["React", "Django", "RBAC", "Internship"],
    slug: "recruitment-platform",
    content: [
      "During my Full Stack Developer internship at G. A. Digital Solutions, I built core modules for a recruitment management platform using React and Django. My work also included secure authentication, role-based access control, responsive dashboards, and forms.",
      "Authentication establishes who is using a system; role-based access control determines which actions are available to them. Keeping those responsibilities clear helps a product protect workflows without making every user interface identical.",
      "Dashboards and forms are where people interact with those workflows. Responsive layouts help those interactions remain usable across screen sizes, while access rules should be considered alongside the actions the interface presents.",
      "This experience gave me practical exposure to full-stack product work: building modules across a React frontend and Django backend while considering security and usability together.",
    ],
  },
  {
    title: "A Practical Lead-Scoring Pipeline with Apify and DeepSeek",
    excerpt: "A resume-grounded overview of automating lead extraction, AI-driven scoring, and personalized outreach during my AI Engineer internship.",
    readTime: "2 min",
    tags: ["Apify", "DeepSeek", "AI Automation", "Internship"],
    slug: "ai-lead-scoring-pipeline",
    content: [
      "During my AI Engineer internship at Suproc, I worked on automating lead data extraction and an AI-driven lead-scoring system. The work used Apify for profile analysis and the DeepSeek API for scoring, with personalized outreach messages generated based on lead quality.",
      "One way to reason about this kind of workflow is as a sequence: gather relevant information, assess it against the goal, and prepare an appropriate next step. Keeping those stages distinct can make it easier to review what the system is doing.",
      "AI-generated scores and messages should be treated as inputs to a workflow, not as unexplained facts. Clear criteria and reviewable outputs help people understand why a lead was prioritized and whether an outreach message is appropriate.",
      "This internship gave me hands-on experience connecting data extraction, AI-based scoring, and content generation into a practical lead-generation workflow.",
    ],
  },
  {
    title: "Building a Real-Time Dashboard with WebSockets",
    excerpt: "Learn how to create a performant real-time monitoring dashboard using React and WebSocket connections with automatic reconnection.",
    readTime: "2 min",
    tags: ["React", "WebSocket", "Tutorial"],
    slug: "realtime-dashboard",
    content: [
      "A dashboard is most useful when its information stays current while someone is looking at it. WebSockets provide a persistent connection that lets a server send updates to a browser without waiting for the browser to ask again.",
      "A practical React flow has a few parts: connect when the dashboard is ready, listen for messages, update the relevant state, and close the connection when the view is no longer active. Keeping connection setup and cleanup together helps prevent duplicate listeners as components re-render.",
      "Treat the connection as a lifecycle, not a one-time event. Show whether the dashboard is connecting, live, or disconnected. If the connection drops, retry with a delay that grows between attempts and resets after a successful connection; avoid a rapid retry loop that can make an outage worse.",
      "Also plan for the data itself. Validate incoming messages before updating the UI, handle missing or repeated updates, and decide how a newly opened dashboard gets its initial state. A common pattern is to load a snapshot first and then apply live updates.",
      "Finally, make freshness visible. A small last-updated indicator and a clear disconnected state help visitors understand whether they are seeing current information. Real-time features feel dependable when both the data and the connection status are easy to interpret.",
    ],
  },
  {
    title: "Neovim on Ubuntu: A Minimal Setup",
    excerpt: "Install Neovim, add a small Lua configuration, and open your first project with copyable commands.",
    readTime: "3 min",
    tags: ["Linux", "Tooling", "Productivity"],
    slug: "neovim-setup",
    content: [
      "These steps install Neovim on Ubuntu and create a small Lua configuration. The setup uses the Ubuntu package and does not require plugins.",
      {
        label: "Install Neovim and create its config folder",
        code: `sudo apt update
sudo apt install -y neovim git
nvim --version
mkdir -p ~/.config/nvim`,
      },
      "Create the configuration file with a few useful defaults: line numbers, two-space indentation, and a save shortcut using the space key as the leader.",
      {
        label: "Create ~/.config/nvim/init.lua",
        code: `cat > ~/.config/nvim/init.lua <<'EOF'
vim.g.mapleader = " "
vim.opt.number = true
vim.opt.relativenumber = true
vim.opt.expandtab = true
vim.opt.shiftwidth = 2
vim.opt.tabstop = 2
vim.opt.smartindent = true
vim.opt.termguicolors = true

vim.keymap.set("n", "<leader>w", "<cmd>write<cr>", { desc = "Save file" })
EOF
nvim`,
      },
      "Open a project by passing its folder to Neovim, for example: nvim ~/projects/my-app. Add language servers or plugins later, after the basic editing workflow feels comfortable.",
    ],
  },
  {
    title: "Rust for TypeScript Developers: A Practical Guide",
    excerpt: "A concise comparison of ownership, error handling, and traits to help TypeScript developers get oriented in Rust.",
    readTime: "2 min",
    tags: ["Rust", "TypeScript", "Guide"],
    slug: "rust-for-ts-devs",
    content: [
      "Rust and TypeScript both help developers express intent in types, but they make different trade-offs. TypeScript adds static checks to JavaScript, whose runtime manages memory. Rust also checks types at compile time, and its ownership system makes memory management explicit without a garbage collector.",
      "Ownership is the first major shift. A value has an owner, and moving it transfers that ownership. When code needs to access a value without taking it, it can borrow a reference. The compiler checks that references remain valid, which catches classes of lifetime and mutation errors before the program runs.",
      "Error handling is explicit too. Rust commonly represents a value that may be absent with Option and an operation that may fail with Result. Matching on these types encourages callers to handle each case. This differs from JavaScript and TypeScript patterns that often use null checks or thrown exceptions.",
      "Traits describe shared behavior. TypeScript interfaces describe the shape of values, while Rust traits define behavior that types can implement. Both help organize abstractions, but Rust makes the implementation and generic constraints explicit to the compiler.",
      "A good first exercise is a small command-line program: read arguments, parse input, return useful errors, and write a few tests. Focus on understanding ownership and Result before reaching for advanced abstractions. The compiler messages are part of the learning process, so work through them one at a time.",
    ],
  },
  {
    title: "Docker and Compose on Ubuntu: Setup and First Service",
    excerpt: "Install Docker Engine and Compose, verify the installation, and run a small web service using copyable commands.",
    readTime: "4 min",
    tags: ["Docker", "DevOps", "Tutorial"],
    slug: "docker-compose-prod",
    content: [
      "This guide installs Docker Engine from Docker's official Ubuntu package repository, verifies Docker Compose, and starts an example Nginx service. Run the commands in a terminal on Ubuntu.",
      {
        label: "Add Docker's package repository",
        code: `sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
. /etc/os-release
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu \${UBUNTU_CODENAME:-$VERSION_CODENAME} stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null`,
      },
      {
        label: "Install Docker Engine and Compose",
        code: `sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker
docker --version
docker compose version
sudo docker run --rm hello-world`,
      },
      "Create a folder for the demo and add this Compose file. It starts Nginx and makes it available at http://localhost:8080.",
      {
        label: "Create compose.yaml",
        code: `mkdir -p ~/compose-demo
cd ~/compose-demo
cat > compose.yaml <<'EOF'
services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
EOF`,
      },
      {
        label: "Start, check, and stop the service",
        code: `sudo docker compose up -d
curl http://localhost:8080
sudo docker compose down`,
      },
      "These commands use sudo. Membership in the docker group grants powerful, root-equivalent access to the machine, so only add trusted users to it. This example is for local setup, not a complete production deployment.",
    ],
  },
];

export const socials = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/kappalasaimohith" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/kappalasaimohith" },
  { icon: FaTwitter, label: "Twitter", href: "https://x.com/KappalaSaiMohit" },
  { icon: Mail, label: "Email", href: "mailto:kappalasaimohith2003@gmail.com" },
  { icon: SiSignal, label: "Signal", href: "https://signal.me/#p/+917569400290" },
];

export const dockItems = [
  { id: "home", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "skills", icon: Wrench, label: "Skills" },
  { id: "resume", icon: FileText, label: "Resume" },
  { id: "projects", icon: FolderKanban, label: "Projects" },
  { id: "blog", icon: BookOpen, label: "Blog" },
  { id: "contact", icon: Mail, label: "Contact" },
];
