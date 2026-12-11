export type CaseStudyCategory =
  | "All"
  | "Networking"
  | "Infrastructure"
  | "Software & EdTech"
  | "AI Systems";

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CaseStudyCategory, "All">;
  year: string;
  summary: string;
  problem: string;
  architecture: string;
  impact: string;
  highlights: string[];
  techStack: string[];
  metrics: CaseStudyMetric[];
  liveUrl?: string;
  liveLabel?: string;
  interactiveWidget?: "qos-latency" | "homelab-diagram";
}

export interface AcademicProject {
  id: string;
  title: string;
  year: string;
  context: string;
  bullets: string[];
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  shortCode: string;
  issuer: string;
  date: string;
  pdfPath: string;
  topics: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const PORTFOLIO_PROFILE = {
  name: "Mazen Mohamed Hamdy",
  shortName: "Mazen Altelbany",
  handle: "HlozBelloz",
  headline:
    "Information Engineering & Technology Student at GUC · CCNA Certified · Self-Hosted Infrastructure & AI Systems Builder",
  objective:
    "Information Engineering & Technology student at GUC with proficiency in Java, Python, Docker containerization, and networking fundamentals (TCP/IP, routing). Hands-on experience from homelab setups and hardware systems. Seeking a network engineering internship in Egypt to apply troubleshooting skills, contribute to infrastructure monitoring, and grow in enterprise networking.",
  location: "Nasr City, Cairo, Egypt",
  status: "Available for Internships & Engineering Roles",
  email: "mazeneltelbany78@gmail.com",
  universityEmail: "mazen.altelbany@student.guc.edu.eg",
  linkedin: "https://www.linkedin.com/in/mazen-eltelbany-8aaab5403/",
  github: "https://github.com/HlozBelloz",
  cvPath: "/cv/Mazen_Altelbany_CV.pdf",
  avatarPath: "/images/mazen-portrait.jpg",
  education: {
    institution: "German University in Cairo (GUC)",
    degree: "Bachelor of Engineering — Dept. of Information Engineering and Technology",
    standing: "5th Semester",
    gpa: "1.78",
    expectedGraduation: "2029",
    coursework: [
      "Digital Logic Design",
      "Communication Networks",
      "Java OOP",
      "Data Structures & Algorithms",
    ],
  },
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "German", level: "A2 Level" },
  ],
  heroMetrics: [
    { label: "QoS Latency Drop", value: "97.8%", detail: "349 ms -> 8.3 ms avg" },
    { label: "Cisco CCNA", value: "3 / 3", detail: "ITN · SRWE · ENSA" },
    { label: "Chem Engine Tests", value: "89 / 89", detail: "Vitest + Playwright E2E" },
    { label: "GUC Standing", value: "1.78 GPA", detail: "5th Semester · Class of 2029" },
  ],
};

export const CASE_STUDY_CATEGORIES: CaseStudyCategory[] = [
  "All",
  "Networking",
  "Infrastructure",
  "Software & EdTech",
  "AI Systems",
];

export const FLAGSHIP_CASE_STUDIES: CaseStudy[] = [
  {
    id: "igcse-chem-lab",
    title: "Cambridge IGCSE Chemistry Virtual Lab v2.0",
    subtitle: "Interactive 7-Station Simulation Engine & Portable Desktop App",
    category: "Software & EdTech",
    year: "2026",
    summary:
      "Full-featured interactive chemistry laboratory aligned with Cambridge IGCSE (0620/0971, 2026–2028), featuring a pure TypeScript stoichiometry and reaction engine, Particle X-Ray Lens, and Live Equations Drawer.",
    problem:
      "Students preparing for IGCSE Chemistry practicals and alternative-to-practical exams lacked an offline-capable, scientifically accurate simulator that connects macroscopic observations to particulate behavior and balanced equations.",
    architecture:
      "Built a pure TypeScript chemistry engine decoupled from React UI components, verified with 89/89 Vitest unit tests and Playwright Chromium E2E checks. Packaged simultaneously as a zero-backend static web app on GitHub Pages and a portable Windows .exe.",
    impact:
      "Deployed live for students with 7 interactive stations (titration, flame tests, qualitative ion analysis, separation & chromatography, salt preparation, diffusion & heating curves, and reversible reactions) and zero runtime errors.",
    highlights: [
      "7 interactive laboratory stations with realistic apparatus feedback and Lab Blunder detection",
      "Particle X-Ray Lens visualizing real-time ionic, molecular, and lattice state transitions",
      "Live Equations Drawer generating Word, Symbol, and Net-Ionic equations dynamically",
      "89/89 Vitest unit tests passing + Playwright Chromium E2E verified",
      "Published as both a live web app and a portable Windows executable (.exe)",
    ],
    techStack: ["TypeScript", "React", "Vitest", "Playwright", "Tailwind CSS", "Electron"],
    metrics: [
      { label: "Interactive Stations", value: "7" },
      { label: "Unit Tests Passing", value: "89 / 89" },
      { label: "Console Errors", value: "0" },
    ],
    liveUrl: "https://hlozbelloz.github.io/igcse-chem-lab/",
    liveLabel: "Launch Live Lab",
  },
  {
    id: "easymesh-qos",
    title: "Multi-Router EasyMesh QoS Engineering",
    subtitle: "Eliminating Flat-FIFO Bufferbloat on a 4-Node Gigabit Mesh",
    category: "Networking",
    year: "2026",
    summary:
      "Diagnosed severe loaded latency spikes (349–417 ms) across a 4-node wired Gigabit-backhaul ZTE H196A EasyMesh topology and engineered Strict Priority (SP) queuing to restore sub-10 ms responsiveness.",
    problem:
      "Under concurrent bulk downloads and media streaming, the router's default qosShaper flat-FIFO queue caused massive bufferbloat, spiking interactive ICMP and gaming/VoIP latency to 349–417 ms.",
    architecture:
      "Disabled the defective flat-FIFO shaper, enabled pure Strict Priority (SP) uncapped hardware queues on the FTTH WAN interface, and authored 10 deterministic qosType classification rules separating real-time control, interactive traffic, streaming, and bulk CDN downloads.",
    impact:
      "Slashed loaded ping from 349–417 ms down to 8.3 ms average (a 97.8% latency reduction), while preserving full Gigabit LAN backhaul throughput and adding clean Wi-Fi channel separation and DNS-over-TLS forwarding.",
    highlights: [
      "Diagnosed flat-FIFO qosShaper bufferbloat across a 4-node Gigabit-backhaul EasyMesh cluster",
      "Engineered pure Strict Priority (SP) queues with 10 deterministic qosType classification rules",
      "Reduced loaded ping from 349–417 ms to 8.3 ms average (97.8% reduction)",
      "Implemented dual-band Wi-Fi channel isolation and encrypted DNS-over-TLS port forwarding",
    ],
    techStack: ["EasyMesh", "Strict Priority QoS", "Bufferbloat Mitigation", "TCP/IP", "DNS-over-TLS"],
    metrics: [
      { label: "Loaded Ping Before", value: "349–417 ms" },
      { label: "Loaded Ping After", value: "8.3 ms" },
      { label: "Latency Reduction", value: "97.8%" },
    ],
    interactiveWidget: "qos-latency",
  },
  {
    id: "homelab-platform",
    title: "Zero-Trust Self-Hosted Homelab & Docker Platform",
    subtitle: "Multi-Stack Container Infrastructure with SSO, IDS & GPU Transcoding",
    category: "Infrastructure",
    year: "2024–2026",
    summary:
      "Designed and operated a multi-stack Docker Compose platform featuring TLS-terminating reverse proxy routing, Authelia SSO, CrowdSec intrusion detection, AdGuard DNS filtering, NVENC GPU transcoding, and automated backups.",
    problem:
      "Exposing self-hosted services externally without a unified security perimeter risks credential brute-forcing, lateral movement, and unencrypted traffic, while unoptimized storage and CPU transcoding degrade host reliability.",
    architecture:
      "Segmented services into isolated Docker Compose stacks behind an Nginx Proxy Manager edge with Let's Encrypt TLS, CrowdSec log-acquisition IDS, and Authelia forward-auth SSO. Routed select egress traffic through WireGuard VPN namespaces and offloaded media transcoding to NVIDIA NVENC.",
    impact:
      "Achieved reliable multi-service orchestration with automated atomic hard-linking, zero-downtime reverse proxy separation between local and external access, and automated encrypted cloud/offsite stack backups.",
    highlights: [
      "Reverse-proxy TLS termination with split internal/external routing and Authelia SSO",
      "CrowdSec intrusion detection parsing reverse-proxy access logs in real time",
      "AdGuard Home network-wide DNS filtering and encrypted upstream resolution",
      "NVIDIA NVENC hardware-accelerated media transcoding and WireGuard VPN egress isolation",
      "Automated Docker Compose & configuration backup pipelines",
    ],
    techStack: ["Docker Compose", "Nginx Proxy Manager", "Authelia SSO", "CrowdSec", "WireGuard", "AdGuard DNS"],
    metrics: [
      { label: "Auth Layer", value: "Authelia SSO" },
      { label: "Threat Defense", value: "CrowdSec IDS" },
      { label: "Transcoding", value: "NVENC GPU" },
    ],
    interactiveWidget: "homelab-diagram",
  },
  {
    id: "psl-citadel-guc",
    title: "PSL Multi-Agent Citadel & GUC Autonomous Monitor",
    subtitle: "Shared SQLite Blackboard Agents & Academic Deadline Pipeline",
    category: "AI Systems",
    year: "2026",
    summary:
      "Built a multi-agent coordination platform using a shared SQLite blackboard and persistent memory, paired with an autonomous GUC CMS monitor that syncs academic deadlines to Google Calendar and Telegram.",
    problem:
      "Stateless single-prompt bots lose context across tasks, while manual checking of university course portals for new announcements, quizzes, and deadlines is error-prone and time-consuming.",
    architecture:
      "Implemented a centralized SQLite event stream and KV blackboard with role-specialized agents, guardrailed directory permissions, and persistent semantic memory. Alongside it, built an automated NTLM scraper for GUC CMS that extracts deterministic schedules into Google Calendar/Tasks and dispatches Telegram alerts.",
    impact:
      "Enabled stateful multi-agent collaboration with strict safety boundaries and eliminated missed university announcements or deadlines via hourly automated polling and instant mobile alerts.",
    highlights: [
      "Shared SQLite blackboard event stream and persistent memory store across specialized agents",
      "Enforced strict directory-level guardrail boundaries for infrastructure operations",
      "Automated NTLM authentication and multi-course scraping for GUC CMS",
      "Deterministic schedule extraction synced to Google Calendar, Tasks, iCalendar, and Telegram",
    ],
    techStack: ["Python", "SQLite", "Multi-Agent Systems", "NTLM Auth", "Google Calendar API", "Telegram Bot API"],
    metrics: [
      { label: "State Engine", value: "SQLite Blackboard" },
      { label: "Sync Cadence", value: "Hourly Daemon" },
      { label: "Alert Channel", value: "Telegram + GCal" },
    ],
  },
];

export const ACADEMIC_PROJECTS: AcademicProject[] = [
  {
    id: "hardware-encryption",
    title: "Hardware Encryption / Decryption System",
    year: "2025",
    context: "Digital Logic Design · GUC",
    bullets: [
      "Designed and prototyped a physical hardware system on a breadboard to encrypt and decrypt binary data.",
      "Applied fundamental logic gates and Boolean algebra to ensure reliable deterministic data processing.",
    ],
    tags: ["Digital Logic", "Boolean Algebra", "Breadboard Prototyping", "PSPICE"],
  },
  {
    id: "java-game-engine",
    title: "OOP Java Game Engine",
    year: "2026",
    context: "Object-Oriented Programming · GUC",
    bullets: [
      "Engineered a modular game engine in Java with advanced OOP design and layered architecture.",
      "Developed energy management, role-based mechanics, and event-driven cell interactions validated by unit tests.",
    ],
    tags: ["Java", "OOP Architecture", "Unit Testing", "Exception Handling"],
  },
  {
    id: "java-socket-chat",
    title: "Java Socket Chat Application",
    year: "2026",
    context: "Communication Networks · GUC",
    bullets: [
      "Built a TCP client-server chat application in Java supporting bidirectional communication across devices on a LAN.",
      "Analyzed live TCP packet flows (source/destination IP, ports, handshake, and payload) using Wireshark.",
    ],
    tags: ["Java Sockets", "TCP/IP", "Wireshark", "Client-Server"],
  },
  {
    id: "igcse-assistant",
    title: "IGCSE Chemistry Academic Assistant & Technical Lead",
    year: "2023–2026",
    context: "Extra-Curricular Leadership",
    bullets: [
      "Supported IGCSE Grade 10 academic sessions, student concept clarification, and classroom management.",
      "Designed and deployed studio technical infrastructure for educational content production, including recording hardware and OBS workflows.",
    ],
    tags: ["Technical Leadership", "OBS Studio", "EdTech", "Mentoring"],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ccna-ensa",
    shortCode: "CCNA 3 · ENSA",
    title: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy – Telecom Egypt",
    date: "Sep 2026",
    pdfPath: "/certs/ccna-ensa.pdf",
    topics: [
      "OSPFv2 & Enterprise Routing",
      "Network Security & ACLs",
      "NAT, VPNs & QoS Concepts",
      "Network Automation & Programmability",
    ],
  },
  {
    id: "ccna-srwe",
    shortCode: "CCNA 2 · SRWE",
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy – Telecom Egypt",
    date: "Aug 2026",
    pdfPath: "/certs/ccna-srwe.pdf",
    topics: [
      "VLANs & Inter-VLAN Routing",
      "STP, EtherChannel & Switch Security",
      "DHCPv4/v6 & First-Hop Redundancy",
      "WLAN & Static/Dynamic Routing",
    ],
  },
  {
    id: "ccna-itn",
    shortCode: "CCNA 1 · ITN",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy – Telecom Egypt",
    date: "Aug 2026",
    pdfPath: "/certs/ccna-itn.pdf",
    topics: [
      "OSI & TCP/IP Protocol Suites",
      "IPv4 / IPv6 Subnetting & VLSM",
      "Ethernet Switching & ARP",
      "ICMP & Small Network Troubleshooting",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "networking-security",
    title: "Networking & Security",
    description: "Enterprise routing fundamentals, traffic engineering, and perimeter defense.",
    skills: [
      "TCP/IP & Subnetting (VLSM)",
      "Routing & Switching (CCNA)",
      "QoS / Strict Priority Queuing",
      "Wireshark Packet Analysis",
      "WireGuard VPN",
      "CrowdSec IDS",
      "Authelia SSO",
      "AdGuard DNS / DoT",
    ],
  },
  {
    id: "systems-devops",
    title: "Systems & DevOps",
    description: "Containerized infrastructure, reverse proxies, and Linux administration.",
    skills: [
      "Docker & Docker Compose",
      "Nginx Proxy Manager",
      "Linux Server Administration",
      "Container Networking",
      "VirtualBox & WSL2",
      "Automated Backups",
      "Vercel Edge & GitHub Pages",
      "Git & CI Workflows",
    ],
  },
  {
    id: "software-web",
    title: "Software & Web Engineering",
    description: "Typed application architecture, OOP design, and automated verification.",
    skills: [
      "Java (OOP & Sockets)",
      "Python",
      "TypeScript & JavaScript",
      "Next.js & React",
      "Tailwind CSS",
      "Data Structures & Algorithms",
      "Vitest & Playwright E2E",
      "Digital Logic & PSPICE",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Agents & Automation",
    description: "Stateful multi-agent orchestration and reliable scraping/notification pipelines.",
    skills: [
      "Multi-Agent Blackboard Systems",
      "Persistent SQLite Memory",
      "NTLM & REST Integrations",
      "Google Calendar / Tasks API",
      "Telegram Bot Automation",
      "Headless Browser Automation",
    ],
  },
];
