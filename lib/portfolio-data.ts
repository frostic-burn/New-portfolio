export interface SearchResult {
  id: string
  title: string
  url: string
  description: string
  category: string
  github?: string
  tags?: string[]
  externalUrl?: string
}

export const portfolioData: SearchResult[] = [
  // About
  {
    id: "about-1",
    title: "About Me - Atinderpal Singh | CS Student & Full-Stack Developer",
    url: "atinder.vercel.app/about",
    description:
      "I'm Atinderpal Singh, busy building and integrating systems that connect software, hardware, and the real world. From full-stack webapps to IoT automation, my goal is to create tech that solves real problems.",
    category: "about",
  },
  {
    id: "about-2",
    title: "Skills & Technologies - Atinderpal Singh",
    url: "atinder.vercel.app/about/skills",
    description:
      "Proficient in JavaScript, TypeScript, Python, C/C++, Java, Kotlin. Tools: VS Code, Git, Docker, Kubernetes, GCP, Arduino IDE, Firebase. Areas: Full-Stack, IoT, Embedded Systems, Machine Learning, Cybersecurity.",
    category: "about",
  },
  {
    id: "about-3",
    title: "Education & Background - Atinderpal Singh",
    url: "atinder.vercel.app/about/education",
    description:
      "B.E. Computer Science & Engineering at Chandigarh University (2024–2028), Mohali, Punjab. Previously PCM+CS at Army Public School Bangalore (2020–2024). SGPA: 7.6/10.",
    category: "about",
  },

  // Experience
  {
    id: "work-1",
    title: "Full Stack Developer — Freelance (2025–Present)",
    url: "atinder.vercel.app/experience/freelance",
    description:
      "Building full-stack web applications remotely. Working with JavaScript, TypeScript, React, and MongoDB to deliver end-to-end solutions for clients.",
    category: "experience",
  },
  {
    id: "work-2",
    title: "LinkedIn Campus Ambassador — LinkedIn (Aug 2025–Present)",
    url: "linkedin.com/in/atinderpal-sing",
    description:
      "Representing LinkedIn on campus at Chandigarh University. Spreading awareness about programs and opportunities, engaging students by hosting events and awareness sessions.",
    category: "experience",
  },
  {
    id: "work-3",
    title: "Computer Science & Engineering Student — Chandigarh University (2024–2028)",
    url: "atinder.vercel.app/experience/chandigarh-university",
    description:
      "Pursuing B.E. in CS&E with focus on Web Development and IoT. SGPA: 7.6/10. Actively building projects bridging software and hardware — automation, system optimization, and embedded systems.",
    category: "experience",
  },

  // Projects
  {
    id: "proj-1",
    title: "Smart City CoPilot — Real-Time Urban Monitoring Platform",
    url: "github.com/frostic-burn/iit-ropar-project",
    description:
      "Real-time smart city monitoring with live dashboards for traffic, AQI, incidents, and emergencies using Pathway streaming pipelines. Features Groq-powered RAG chatbot with MongoDB vector store, AI-driven emergency vehicle route optimization, and SUMO/TraCI traffic signal control.",
    category: "projects",
    github: "https://github.com/frostic-burn/iit-ropar-project",
    tags: ["Python", "Pathway", "RAG", "MongoDB", "React", "WebSockets", "SUMO", "YOLOv8", "FFmpeg"],
  },
  {
    id: "proj-2",
    title: "ADB-Based Embedded Systems Control Platform",
    url: "github.com/frostic-burn/adb-playground",
    description:
      "Desktop app to control and automate Android devices via ADB with real-time screen mirroring. Supports touch, gesture, and keyboard input mapping with reusable macros. Integrates scrcpy for low-latency streaming with a PyQt6 dual-UI architecture.",
    category: "projects",
    github: "https://github.com/frostic-burn/adb-playground",
    tags: ["Python", "Java", "ADB", "PyQt6", "scrcpy"],
  },
  {
    id: "proj-3",
    title: "Social Media Feed Filtering Extension (DrewBlock)",
    url: "github.com/frostic-burn/Drewblock-A-LinkedIn-Post-Filter-app",
    description:
      "Chrome extension that filters social media feed content in real time based on user-defined keywords. Uses content scripts and MutationObserver for infinite-scroll compatibility. Includes persistent preferences, session analytics, and debug mode.",
    category: "projects",
    github: "https://github.com/frostic-burn/Drewblock-A-LinkedIn-Post-Filter-app",
    tags: ["Chrome Extension", "JavaScript", "HTML", "CSS", "Chrome Storage API"],
  },
  {
    id: "proj-4",
    title: "QuickLaunch Sessions — Browser Extension",
    url: "github.com/frostic-burn/quicklaunch-extension",
    description:
      "Browser extension to save all open tabs into named sessions, relaunchable with a single click. Supports rename, delete, drag-and-drop reorder, single-tab launches, and selective session restore. All sessions persist via chrome.storage.local.",
    category: "projects",
    github: "https://github.com/frostic-burn/quicklaunch-extension",
    tags: ["Chrome Extension", "JavaScript", "HTML", "CSS", "chrome.storage"],
  },
  {
    id: "proj-5",
    title: "Kolam Design Analysis Tool — Computer Vision",
    url: "github.com/frostic-burn/Kolam-Ddesign-Analysis",
    description:
      "Combines computer vision with traditional Kolam art. Analyzes hand-drawn Rangoli by detecting grids, symmetry, loops, and complexity using DBSCAN clustering and OpenCV, then digitally recreates new patterns.",
    category: "projects",
    github: "https://github.com/frostic-burn/Kolam-Ddesign-Analysis",
    tags: ["Python", "OpenCV", "DBSCAN", "Computer Vision", "Image Processing"],
  },
  {
    id: "proj-6",
    title: "Django-Based Social App",
    url: "github.com/frostic-burn",
    description:
      "A containerized social web application built with Django, featuring a blog, user system, and Nginx reverse proxy. Fully Dockerized with docker-compose for easy deployment.",
    category: "projects",
    github: "https://github.com/frostic-burn",
    tags: ["Django", "Python", "Docker", "Nginx", "PostgreSQL"],
  },

  // Writing / Publications
  {
    id: "blog-1",
    title: "CanSat IMU-Based Atmospheric Turbulence Modeling — Under Review",
    url: "atinder.vercel.app/publications/cansat-turbulence",
    description:
      "Developed a CanSat-based system to model vertical atmospheric turbulence using onboard ICM-20948 IMU data. Added frequency-domain features: RMS, kurtosis, PSD, spectral entropy, and turbulence intensity. Currently under academic review.",
    category: "writing",
  },
  {
    id: "blog-2",
    title: "Does Your Phone's Screen Color Make It Hotter in the Sun? — Medium",
    url: "medium.com/@sukhisthebest3/does-your-phones-screen-color-make-it-hotter-in-the-sun",
    description:
      "Experimental study comparing dark and light OLED screen modes under direct sunlight to analyze thermal behavior. Shows how black screens initially heat faster due to solar absorption, while white screens accumulate more heat over time from pixel power consumption.",
    category: "writing",
  },

  // Contact
  {
    id: "contact-1",
    title: "Contact Atinderpal Singh",
    url: "atinder.vercel.app/contact",
    description:
      "Get in touch! Email: atinderpal.sg@gmail.com | Available for collaborations, internships, and tech projects.",
    category: "contact",
    externalUrl: "mailto:atinderpal.sg@gmail.com",
  },
  {
    id: "contact-2",
    title: "GitHub — @frostic-burn",
    url: "github.com/frostic-burn",
    description:
      "Open source projects and contributions: Smart City CoPilot, ADB Control Platform, DrewBlock Extension, QuickLaunch, Kolam Analysis Tool, and more.",
    category: "contact",
    externalUrl: "https://github.com/frostic-burn",
  },
  {
    id: "contact-3",
    title: "LinkedIn — Atinderpal Singh",
    url: "linkedin.com/in/atinderpal-sing",
    description:
      "Connect on LinkedIn. Campus Ambassador, CSE Student, Full Stack Dev, Embedded Systems enthusiast. Let's discuss opportunities and collaborate.",
    category: "contact",
    externalUrl: "https://linkedin.com/in/atinderpal-sing",
  },
  {
    id: "contact-4",
    title: "Portfolio Website — atinder.vercel.app",
    url: "atinder.vercel.app",
    description:
      "Live portfolio at atinder.vercel.app. Browse projects, experience, publications, and get in touch.",
    category: "contact",
    externalUrl: "https://atinder.vercel.app",
  },
]

export const searchSuggestions = [
  "about",
  "about atinderpal",
  "experience",
  "work experience",
  "projects",
  "smart city copilot",
  "adb embedded systems",
  "drewblock extension",
  "quicklaunch",
  "kolam analysis",
  "contact",
  "github",
  "linkedin",
  "publications",
  "medium",
  "oled screen",
  "dark mode heat",
  "skills",
  "iot",
  "full stack",
  "writing",
]

export const categoryMap: Record<string, string[]> = {
  about: ["about", "who", "skills", "education", "background", "atinderpal", "atinder", "singh"],
  experience: ["experience", "work", "job", "career", "employment", "freelance", "ambassador", "university", "student"],
  projects: ["projects", "portfolio", "apps", "built", "created", "smart city", "adb", "drewblock", "quicklaunch", "kolam", "django"],
  writing: ["writing", "blog", "posts", "articles", "publications", "cansat", "turbulence", "research", "medium", "oled", "dark mode", "screen color", "solar"],
  contact: ["contact", "reach", "email", "social", "connect", "github", "linkedin", "phone"],
}

export function searchPortfolio(query: string): SearchResult[] {
  const lowerQuery = query.toLowerCase().trim()

  if (!lowerQuery) return []

  // Check which category matches best
  for (const [category, keywords] of Object.entries(categoryMap)) {
    if (keywords.some((keyword) => lowerQuery.includes(keyword))) {
      return portfolioData.filter((item) => item.category === category)
    }
  }

  // Fallback: search all items
  return portfolioData.filter(
    (item) => item.title.toLowerCase().includes(lowerQuery) || item.description.toLowerCase().includes(lowerQuery),
  )
}
