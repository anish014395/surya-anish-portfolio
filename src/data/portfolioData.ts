export interface Project {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  futureEnhancements?: string[];
  featuredSecurity?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  year: string;
  grade: string;
  gradeLabel: string;
  iconName: string;
  details?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  validity?: string;
  credentialId?: string;
  certificateUrl?: string;
  skillsCovered: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string; iconName: string; tag: string }[];
}

export interface Language {
  name: string;
  proficiency: 'Native' | 'Professional' | 'Conversational';
  levelPercentage: number;
}

export const PERSONAL_INFO = {
  name: "Vadlamani Surya Anish",
  shortName: "Surya Anish",
  handle: "ANISH_",
  role: "Computer Science & Engineering – Cyber Security Student",
  university: "SRM University AP",
  graduationYear: "2027",
  cgpa: "7.12 / 10",
  email: "suryaanish_vadlamani@srmap.edu.in",
  phone: "8790529705",
  label: "CYBER SECURITY • SOFTWARE DEVELOPMENT • DEVOPS",
  heroHeading: "Hi, I'm Surya Anish.",
  heroSubheading: "Computer Science Engineer specializing in Cyber Security, building secure applications and practical technology solutions.",

  typingRoles: [
    "Cyber Security Enthusiast",
    "Full Stack Developer",
    "DevOps Learner",
    "Security Engineer in Progress"
  ],
  bio: "I am a Computer Science and Engineering student at SRM University AP specializing in Cyber Security with hands-on experience building projects involving web development, full-stack systems, computer vision with Python/OpenCV, cryptography, authentication, databases, and containerized DevOps environments.",
  socials: {
    github: "https://github.com/placeholder-surya-anish",
    linkedin: "https://linkedin.com/in/placeholder-surya-anish",
    leetcode: "https://leetcode.com/placeholder-surya-anish",
    email: "mailto:suryaanish_vadlamani@srmap.edu.in"
  },
  stats: [
    { label: "Graduation Year", value: "2027", subtext: "SRM University AP" },
    { label: "Current CGPA", value: "7.12 / 10", subtext: "B.Tech CSE - Cyber Security" },
    { label: "Major Projects", value: "4", subtext: "Built & Deployed" },
    { label: "Certifications", value: "3+", subtext: "Red Hat, Oracle & SAP" }
  ]
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "srm-ap",
    institution: "SRM University AP",
    degree: "B.Tech — Computer Science and Engineering (Cyber Security)",
    year: "2023 – 2027",
    grade: "7.12 / 10",
    gradeLabel: "CGPA",
    iconName: "GraduationCap",
    details: [
      "Specialization in Cyber Security, Information Assurance, and Cryptography",
      "Coursework: Network Security, Data Structures & Algorithms, OS, DBMS, Web Security, Containerization"
    ]
  },
  {
    id: "kvsrt",
    institution: "K.V.S.R.T. Junior College",
    degree: "Class XII — MPC (Mathematics, Physics, Chemistry)",
    year: "2023",
    grade: "88%",
    gradeLabel: "Percentage",
    iconName: "BookOpen",
    details: [
      "State Board Higher Secondary Education",
      "Focused on Analytical Physics, Advanced Mathematics & Inorganic Chemistry"
    ]
  },
  {
    id: "gowtham-school",
    institution: "Dr KKR Gowtham School",
    degree: "Class X — General Education (MPC Focus)",
    year: "2021",
    grade: "100%",
    gradeLabel: "Percentage",
    iconName: "Award",
    details: [
      "Perfect score achievement",
      "Strong foundation in Mathematics, Science and Computer Fundamentals"
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "aero-chat",
    title: "Aero-Chat",
    category: "Real-Time Chat Application / Web Development",
    date: "Feb 2026 – Apr 2026",
    description: "A real-time messaging application designed for seamless communication through an intuitive and responsive interface. It supports instant messaging, authentication, secure communication, and a scalable client-server architecture.",
    highlights: [
      "Real-time messaging",
      "User authentication",
      "Secure communication",
      "Responsive UI",
      "Client-server architecture"
    ],
    techStack: ["React", "Node.js", "WebSocket / Socket.io", "Authentication", "CSS Grid/Flexbox"],
    githubUrl: "https://github.com/placeholder-surya-anish/aero-chat",
    demoUrl: "#aero-chat-demo"
  },
  {
    id: "smart-security-camera",
    title: "Smart Security Camera Using Motion Detection",
    category: "Python / Cyber Security",
    date: "Feb 2025 – Apr 2025",
    description: "A Python-based smart surveillance system using OpenCV and NumPy to continuously monitor live camera input, detect motion, and automatically capture images or video when suspicious activity is detected.",
    highlights: [
      "OpenCV Computer Vision",
      "Python Scripting",
      "NumPy Array Processing",
      "Real-Time Motion Detection",
      "Automatic Image/Video Capture",
      "Live Surveillance Monitoring"
    ],
    techStack: ["Python", "OpenCV", "NumPy", "Computer Vision", "File System Storage"],
    githubUrl: "https://github.com/placeholder-surya-anish/smart-security-camera",
    futureEnhancements: [
      "Face Recognition",
      "Email/SMS Alerts",
      "Cloud Storage",
      "Mobile App",
      "AI Object Detection"
    ]
  },
  {
    id: "hotel-room-booking",
    title: "Hotel Room Booking System",
    category: "Full Stack Development",
    date: "Feb 2026 – Present",
    description: "A full-stack hotel reservation platform allowing users to browse hotels, view rooms, check availability, make bookings, manage booking history, and providing administrators with a dashboard for hotel and reservation management.",
    highlights: [
      "User Authentication & Authorization",
      "CRUD Operations for Hotels & Rooms",
      "Database Management & Schema Design",
      "Hotel & Room Inventory Management",
      "Booking Lifecycle System",
      "Admin Analytics Dashboard",
      "Responsive Web UI"
    ],
    techStack: ["Full Stack", "JavaScript / TypeScript", "SQL Database", "RESTful API", "Admin Dashboard"],
    githubUrl: "https://github.com/placeholder-surya-anish/hotel-room-booking",
    demoUrl: "#hotel-booking-demo"
  },
  {
    id: "otp-pkcs11-auth",
    title: "OTP Authentication Using PKCS#11",
    category: "Cryptography / Authentication / Full Stack",
    date: "Feb 2026 – Apr 2026",
    description: "A dedicated security engineering project focusing on implementing robust One-Time Password (OTP) authentication mechanics integrated with PKCS#11 cryptographic standards for secure hardware/software token interaction.",
    highlights: [
      "OTP Authentication Protocols",
      "PKCS#11 Cryptographic Standard",
      "Secure Multi-Factor Authentication",
      "Cryptography & Key Management",
      "Security Engineering Practice"
    ],
    techStack: ["Cryptography", "PKCS#11 Standard", "OTP Protocol", "Authentication", "Security Engineering"],
    githubUrl: "https://github.com/placeholder-surya-anish/otp-pkcs11-auth",
    featuredSecurity: true
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming",
    description: "Core algorithms, procedural & object-oriented programming, database querying.",
    skills: [
      { name: "Python", iconName: "Code2", tag: "Advanced Scripting & OpenCV" },
      { name: "C", iconName: "Cpu", tag: "Low-level & System Fundamentals" },
      { name: "SQL", iconName: "Database", tag: "Relational Queries & Data Schema" }
    ]
  },
  {
    category: "Development",
    description: "Modern frontend and backend web architecture & responsive UI.",
    skills: [
      { name: "Full Stack Development", iconName: "Globe", tag: "Client-Server Architectures, REST APIs, Web UIs" }
    ]
  },
  {
    category: "DevOps",
    description: "Infrastructure, application containerization, continuous integration workflows.",
    skills: [
      { name: "DevOps", iconName: "Workflow", tag: "Deployment Automation & Workflows" },
      { name: "Containers", iconName: "Box", tag: "Red Hat Certified Containerization & Environments" }
    ]
  },
  {
    category: "Cyber Security",
    description: "Information assurance, cryptographic standards, robust access control.",
    skills: [
      { name: "Cyber Security", iconName: "ShieldCheck", tag: "Surveillance, Threat Mitigation & Web Auditing" },
      { name: "Cryptography", iconName: "Lock", tag: "PKCS#11 Standards, Ciphers & Hash Integrity" },
      { name: "Authentication", iconName: "KeyRound", tag: "OTP, Multi-Factor Auth & Session Management" }
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "oracle-java-17",
    title: "Oracle Java SE 17",
    issuer: "Oracle",
    date: "Feb 2026",
    skillsCovered: ["Java SE 17 Core", "OOP Principles", "JVM Architecture", "Concurrency & Collections"],
    certificateUrl: "placeholder-oracle-java-se-17"
  },
  {
    id: "redhat-containers",
    title: "Red Hat Certified Specialist in Containers",
    issuer: "Red Hat",
    date: "May 2026 – May 2029",
    credentialId: "260-060-389",
    skillsCovered: ["Container Creation & Management", "Podman / Container Runtimes", "Image Security & Registries", "DevOps Container Workflows"],
    certificateUrl: "placeholder-redhat-containers"
  },
  {
    id: "sap-genai",
    title: "SAP Generative AI Developer",
    issuer: "SAP",
    date: "Apr 2026 – Apr 2027",
    skillsCovered: ["Generative AI Integration", "SAP AI Core", "Prompt Engineering", "Enterprise AI Applications"],
    certificateUrl: "placeholder-sap-genai"
  }
];

export const LANGUAGES: Language[] = [
  { name: "Telugu", proficiency: "Native", levelPercentage: 100 },
  { name: "English", proficiency: "Professional", levelPercentage: 90 },
  { name: "Hindi", proficiency: "Conversational", levelPercentage: 75 }
];

export const TERMINAL_COMMANDS: Record<string, string> = {
  help: `Available Commands:
  • whoami       : Display profile summary & specialization
  • skills       : List core tech stack & security skills
  • projects     : Overview of built projects
  • edu          : Academic qualifications & CGPA
  • certs        : Professional certifications
  • contact      : Contact & communication info
  • matrix       : Toggle Matrix digital rain background
  • resume       : Open resume download viewer
  • clear        : Clear console screen`,
  whoami: `Vadlamani Surya Anish
Role: CSE Student Specializing in Cyber Security @ SRM University AP
Graduation: 2027 | CGPA: 7.12/10
Focus: Secure Full Stack Apps, OpenCV Motion Systems, PKCS#11 Cryptography, Containers & DevOps.`,
  skills: `PROGRAMMING   : Python, C, SQL
DEVELOPMENT   : Full Stack Development, REST APIs, Web UIs
DEVOPS        : DevOps Workflows, Containers (Red Hat Certified)
SECURITY      : Cyber Security, PKCS#11 Cryptography, OTP Authentication, Computer Vision Surveillance`,
  projects: `1. Aero-Chat [Real-Time Messaging Application]
2. Smart Security Camera Using Motion Detection [OpenCV & Python]
3. Hotel Room Booking System [Full Stack Reservation Platform]
4. OTP Authentication Using PKCS#11 [Cryptographic Auth Standard]`,
  edu: `• SRM University AP — B.Tech CSE (Cyber Security) | 2027 | CGPA: 7.12/10
• K.V.S.R.T. Junior College — Class XII (MPC) | 2023 | 88%
• Dr KKR Gowtham School — Class X | 2021 | 100%`,
  certs: `1. Red Hat Certified Specialist in Containers [ID: 260-060-389]
2. Oracle Java SE 17
3. SAP Generative AI Developer`,
  contact: `Email: suryaanish_vadlamani@srmap.edu.in
University: SRM University AP, Andhra Pradesh, India`
};
