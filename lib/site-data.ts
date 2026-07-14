export const profile = {
  name: "Atinderpal Singh",
  initial: "A",
  headline: "CS Student & Full-Stack Developer",
  avatarUrl: "https://ik.imagekit.io/cacl2snorter/AS%20(1).png?updatedAt=1752497226528",
  photoUrl:
    "https://ik.imagekit.io/cacl2snorter/WhatsApp%20Image%202025-07-13%20at%2021.02.00_d76b459d.jpg?updatedAt=1752420999199",
  email: "atinderpal.sg@gmail.com",
  // Redacted on purpose — shown for reachability, not scrapable as a full number
  phone: "+91 7*******44",
  phoneHref: "", // no tel: link — matches the redacted display
  linkedin: "https://linkedin.com/in/atinderpal-sing",
  github: "https://github.com/frostic-burn",
  portfolio: "https://atinder.vercel.app",
}

export interface ContactDetail {
  type: string
  value: string
  href: string
  iconSrc?: string
  external?: boolean
}

// Shared contact list for the profile sidebar + contact page. Real brand
// logos where we have them (Email/LinkedIn/GitHub); phone stays redacted
// and non-clickable, matching how the jay reference site handles it.
export const contactDetails: ContactDetail[] = [
  { type: "Email", value: profile.email, href: `mailto:${profile.email}`, iconSrc: "/icons/email.png" },
  { type: "Phone", value: profile.phone, href: profile.phoneHref },
  { type: "LinkedIn", value: "LinkedIn Profile", href: profile.linkedin, iconSrc: "/icons/linkedin.png", external: true },
  { type: "GitHub", value: "GitHub Profile", href: profile.github, iconSrc: "/icons/github.png", external: true },
  { type: "Portfolio", value: "Portfolio link", href: profile.portfolio, external: true },
]

export interface NavItem {
  label: string
  href: string
}

// Primary site nav shown on every page, mirroring a Google knowledge-panel's tab strip
export const siteNav: NavItem[] = [
  { label: "About", href: "/" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/search?q=writing" },
  { label: "Contact", href: "/contact" },
]

// "Apps grid" dropdown — quick links to every section + external profiles.
// Icon set + 8-item 3x3 layout mirrors the gfolio reference site's app grid.
export const appsMenu = [
  { label: "Search", href: "/", icon: null },
  { label: "About", href: "/", icon: "/icons/about.png" },
  { label: "Projects", href: "/projects", icon: "/icons/projects.png" },
  { label: "Blog", href: "/search?q=writing", icon: "/icons/blog.png" },
  { label: "Contact", href: "/contact", icon: null },
  { label: "Email", href: `mailto:${profile.email}`, icon: "/icons/email.png" },
  { label: "GitHub", href: profile.github, external: true, icon: "/icons/github.png" },
  { label: "LinkedIn", href: profile.linkedin, external: true, icon: "/icons/linkedin.png" },
]

export const recentSearches = ["about atinderpal", "projects", "experience", "skills", "contact"]

export interface FaqItem {
  question: string
  answer: string
}

export const faqData: FaqItem[] = [
  {
    question: "What does Atinderpal Singh do?",
    answer:
      "Atinderpal is a CS student at Chandigarh University and a full-stack developer who builds projects bridging software and hardware — web apps, IoT devices, and embedded systems.",
  },
  {
    question: "What technologies does he use?",
    answer:
      "JavaScript, TypeScript, Python, C/C++, Java, and Kotlin, with tools like React, Docker, Firebase, Git, and Arduino IDE for hardware work.",
  },
  {
    question: "Is he available for freelance or internship work?",
    answer:
      "Yes — he's currently freelancing as a full-stack developer and open to internships and collaborations in web development, IoT, and embedded systems.",
  },
  {
    question: "Where is he studying?",
    answer:
      "He's pursuing a B.E. in Computer Science & Engineering at Chandigarh University (2024–2028), focused on web development and IoT.",
  },
]

export interface LinkedInEmbed {
  url: string
  height: number
  width: number
  caption?: string
}

// Project-specific embeds, keyed by portfolioData project id
export const projectVideoEmbeds: Record<string, LinkedInEmbed> = {
  "proj-4": {
    url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7376247274663845888?compact=1",
    height: 399,
    width: 504,
    caption:
      "The extension makes it very convenient to save all open tabs into named sessions, which can be relaunched anytime with a single click.",
  },
  "proj-1": {
    url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7380568744034537472?compact=1",
    height: 399,
    width: 504,
    caption:
      "Developed Smart City CoPilot, an AI-driven system that provides real-time monitoring and insights for smarter urban management.",
  },
  "proj-3": {
    url: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7366237977515048964?compact=1",
    height: 399,
    width: 504,
    caption:
      "A chromium browser extension that scans the feed for keywords (like OpenCV or hand gesture) and hides the post with CSS (display: none).",
  },
}

// Which projects get featured in the compact "Project videos" list on the About page
export const featuredProjectVideoIds = ["proj-4", "proj-3"]

export interface SkillIcon {
  title: string
  href: string
  src: string
}

export const skillIcons: SkillIcon[] = [
  { title: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { title: "TypeScript", href: "https://www.typescriptlang.org/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { title: "Python", href: "https://www.python.org/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { title: "C/C++", href: "https://isocpp.org/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { title: "Java", href: "https://www.java.com/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { title: "Kotlin", href: "https://kotlinlang.org/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
  { title: "HTML5", href: "https://developer.mozilla.org/docs/Web/HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { title: "CSS3", href: "https://developer.mozilla.org/docs/Web/CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { title: "React", href: "https://react.dev/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { title: "Git", href: "https://git-scm.com/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { title: "Docker", href: "https://www.docker.com/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { title: "Firebase", href: "https://firebase.google.com/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { title: "MongoDB", href: "https://www.mongodb.com/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { title: "OpenCV", href: "https://opencv.org/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
  { title: "Arduino", href: "https://www.arduino.cc/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" },
  { title: "VS Code", href: "https://code.visualstudio.com/", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
]

export interface RelatedSearchItem {
  text: string
  href: string
}

export const relatedByPage: Record<string, RelatedSearchItem[]> = {
  about: [
    { text: "atinderpal singh skills", href: "/skills" },
    { text: "atinderpal singh projects", href: "/projects" },
    { text: "atinderpal singh writing", href: "/search?q=writing" },
    { text: "contact atinderpal singh", href: "/contact" },
  ],
  skills: [
    { text: "atinderpal singh about", href: "/" },
    { text: "atinderpal singh projects", href: "/projects" },
    { text: "atinderpal singh experience", href: "/search?q=experience" },
    { text: "contact atinderpal singh", href: "/contact" },
  ],
  projects: [
    { text: "atinderpal singh about", href: "/" },
    { text: "atinderpal singh skills", href: "/skills" },
    { text: "atinderpal singh github", href: profile.github },
    { text: "contact atinderpal singh", href: "/contact" },
  ],
  contact: [
    { text: "atinderpal singh about", href: "/" },
    { text: "atinderpal singh projects", href: "/projects" },
    { text: "atinderpal singh linkedin", href: profile.linkedin },
    { text: "atinderpal singh github", href: profile.github },
  ],
}
