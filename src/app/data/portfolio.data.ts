// ============================================================
// portfolio.data.ts
// Atharv Warkari — Portfolio Content Data
// Place in: src/app/data/portfolio.data.ts
// ============================================================

export const HERO = {
  name: 'Atharv Warkari',

  title: 'Full-Stack .NET Developer',

  subtitle:
    'Angular • ASP.NET Core • C# • Entity Framework Core • SQL',

  tagline:
    'I design and build secure, scalable web applications—from responsive Angular interfaces to enterprise ASP.NET Core backends, combining modern software architecture with practical industry experience.',

  currently:
    'Software Engineer Intern @ Aryaman Technologies',

  cvPath: 'cv/Atharv_CV.pdf',

  email: 'atharv.warkari7@gmail.com',

  phone: '+91 9764926737',

  location: 'Pune, Maharashtra, India',

  github: 'https://github.com/warkariii28',

  linkedin: 'https://linkedin.com/in/atharv-warkari-a489171a5'
};

// ============================================================

export const ABOUT = {
  bio: `Computer Engineering graduate and Software Engineer specializing in Angular frontend development and enterprise ASP.NET Core backend systems. Hands-on experience architecting scalable full-stack applications with C#, EF Core, and relational databases. Lead author of a peer-reviewed research paper on Deepfake Detection using CNN + Vision Transformer (ViT) published at ICLI 2025 (Atlantis Press, Springer Nature). Currently working as a Software Engineer Intern at Aryaman Technologies, developing enterprise ERP/BMS modules across 93+ relational tables.`,
  focusAreas: [
    { label: 'Frontend', value: 'Angular UI' },
    { label: 'Backend', value: '.NET Core & C#' },
    { label: 'Architecture', value: 'Clean & Layered' },
  ],
  highlights: [
    'Digital Media & OSINT Intern — Headquarters Southern Command, Indian Army',
    'Published researcher — ICLI 2025 (Springer Nature)',
    'Software Engineer Intern — Aryaman Technologies',
    'BE Computer Engineering — First Class with Distinction (CGPA 8.04)',
    'SSB Conference Round qualifier × 4 (2024–2026)',
    'NCC B & C Certificate | A Grade',
  ],
};

// ============================================================

export interface SkillItem {
  name: string;
  icon?: string;
  isCore?: boolean;
}

export interface Skill {
  category: string;
  icon: string;
  badgeCount?: string;
  items: SkillItem[];
}

export const SKILLS: Skill[] = [
  {
    category: 'Languages',
    icon: 'fa-solid fa-code',
    items: [
      { name: 'C#', icon: 'devicon-csharp-plain', isCore: true },
      { name: 'SQL', icon: 'fa-solid fa-database', isCore: true },
      { name: 'TypeScript', icon: 'devicon-typescript-plain', isCore: true },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'C++', icon: 'devicon-cplusplus-plain' },
    ],
  },
  {
    category: 'Frontend',
    icon: 'fa-solid fa-layer-group',
    items: [
      { name: 'Angular', icon: 'devicon-angularjs-plain', isCore: true },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'HTML5', icon: 'devicon-html5-plain' },
      { name: 'CSS3', icon: 'devicon-css3-plain' },
      { name: 'Bootstrap 5', icon: 'devicon-bootstrap-plain' },
      { name: 'Angular SSR', icon: 'fa-solid fa-bolt', isCore: true },
      { name: 'Angular Signals', icon: 'fa-solid fa-tower-broadcast', isCore: true },
    ],
  },
  {
    category: 'Backend',
    icon: 'fa-solid fa-server',
    items: [
      { name: 'ASP.NET Core MVC', icon: 'devicon-dot-net-plain', isCore: true },
      { name: 'ASP.NET Core Web API', icon: 'fa-solid fa-network-wired', isCore: true },
      { name: 'C#', icon: 'devicon-csharp-plain' },
      { name: 'Entity Framework Core', icon: 'fa-solid fa-diagram-project', isCore: true },
      { name: 'LINQ', icon: 'fa-solid fa-filter' },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'Flask', icon: 'devicon-flask-original' },
    ],
  },
  {
    category: 'Databases',
    icon: 'fa-solid fa-database',
    items: [
      { name: 'MS SQL Server', icon: 'devicon-microsoftsqlserver-plain', isCore: true },
      { name: 'MySQL', icon: 'devicon-mysql-plain' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
      { name: 'Firebase Firestore', icon: 'devicon-firebase-plain' },
      { name: 'SQLite', icon: 'devicon-sqlite-plain' },
    ],
  },
  {
    category: 'Architecture & Security',
    icon: 'fa-solid fa-shield-halved',
    items: [
      { name: 'Repository Pattern', icon: 'fa-solid fa-cubes', isCore: true },
      { name: 'Layered Architecture', icon: 'fa-solid fa-bars-staggered', isCore: true },
      { name: 'Dependency Injection', icon: 'fa-solid fa-plug', isCore: true },
      { name: 'RESTful APIs', icon: 'fa-solid fa-arrow-right-arrow-left' },
      { name: 'ASP.NET Core Identity', icon: 'fa-solid fa-user-shield', isCore: true },
      { name: 'JWT Auth', icon: 'fa-solid fa-key' },
      { name: 'Session Auth', icon: 'fa-solid fa-clock-rotate-left' },
      { name: 'bcrypt Hashing', icon: 'fa-solid fa-lock' },
    ],
  },
  {
    category: 'Tools & DevOps',
    icon: 'fa-solid fa-wrench',
    items: [
      { name: 'Visual Studio', icon: 'devicon-visualstudio-plain', isCore: true },
      { name: 'VS Code', icon: 'devicon-vscode-plain' },
      { name: 'Git', icon: 'devicon-git-plain', isCore: true },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'Postman', icon: 'fa-solid fa-paper-plane' },
      { name: 'Swagger', icon: 'fa-solid fa-code-compare' },
      { name: 'Power BI', icon: 'fa-solid fa-chart-column' },
    ],
  },
];

// ============================================================

export interface Project {
  id: number;
  title: string;
  year: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  role?: string;
  problem?: string;
  impact?: string;
  context?: string;
  workflow?: string[];
  responsibilities?: string[];
  outcomes?: string[];
  highlights: string[];
  badge?: string; // e.g. 'Published', 'Full-Stack', 'Research';
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
  id: 1,
  title: 'AryamanBMS — Enterprise Business Management System',
  year: '2026',
  description:
    'Enterprise Business Management System developed during my .NET internship to streamline HR, payroll, attendance, leave, project, and employee management through a secure role-based web application.',
  techStack: [
    'ASP.NET Core MVC',
    'C#',
    'Entity Framework Core',
    'ASP.NET Core Identity',
    'MySQL',
    'Bootstrap 5',
    'jQuery',
    'ClosedXML'
  ],
  githubUrl: '',
  role:
    'Backend .NET Developer Intern responsible for developing enterprise modules, business workflows, database integration, and secure role-based functionality.',
  problem:
    'Organizations require a centralized platform to manage employee lifecycle, attendance, payroll, leave requests, projects, and administrative operations instead of maintaining multiple disconnected systems.',
  impact:
    'Delivered practical experience in enterprise software development, layered architecture, authentication, authorization, database design, and scalable business workflows.',
  context:
    'AryamanBMS is a modular ERP/HRMS solution built using ASP.NET Core MVC following enterprise development practices and secure business workflows.',
  workflow: [
    'Users authenticate through ASP.NET Core Identity.',
    'Role-based authorization grants access to permitted modules.',
    'Employees, HR and administrators perform business operations through dedicated dashboards.',
    'Business logic is processed through service and repository layers.',
    'Entity Framework Core persists data in MySQL.',
    'Reports, payroll and documents are generated from centralized records.'
  ],
  responsibilities: [
    'Implemented enterprise ASP.NET Core MVC modules.',
    'Developed HR, employee and attendance workflows.',
    'Integrated Entity Framework Core with MySQL.',
    'Implemented authentication and role-based authorization.',
    'Worked with layered architecture using Repository and Service patterns.',
    'Contributed to production-oriented business application development.'
  ],
  outcomes: [
    'Experience building a real enterprise business application.',
    'Applied secure authentication and authorization.',
    'Worked with multiple interconnected business modules.',
    'Strengthened backend architecture and database design skills.'
  ],
  highlights: [
    'Employee Management',
    'Attendance Management',
    'Leave & Comp-Off Management',
    'Payroll Processing',
    'Project & Task Management',
    'Meeting (MoM) Tracking',
    'Document Management',
    'Role-Based Authorization',
    'ASP.NET Core Identity Authentication',
    'Repository + Service Layer Architecture',
    'Entity Framework Core + MySQL',
    'Excel Import & Export'
  ],
  badge: 'Enterprise',
  featured: false,
},
  {
    id: 2,
    title: 'BrightPath — Learning Management System',
    year: '2026',
    description:
      'Full-stack LMS built with ASP.NET Core Web API and Angular. Supports role-based access for students and admins, course management, enrollment, and secure authentication.',
    techStack: ['Angular', 'ASP.NET Core', 'MS SQL Server', 'JWT', 'Bootstrap 5'],
    githubUrl: 'https://github.com/warkariii28/BrightPath',
    role: 'Full-stack developer for Angular UI, API workflows, and SQL-backed modules.',
    problem: 'Create a structured LMS with role-based access, enrollment flows, and maintainable backend layers.',
    impact:
      'Demonstrates enterprise-style API design, Angular route protection, and database-driven CRUD workflows.',
    context:
      'BrightPath is positioned as an enterprise-style learning management system that connects Angular screens with secured ASP.NET Core APIs and SQL Server persistence.',
    workflow: [
      'User signs in and receives a JWT based on role.',
      'Angular guards protect student and admin workflows.',
      'Course, student, and enrollment modules call API services.',
      'Backend routes delegate work through service and repository layers.',
      'SQL Server stored procedures handle core data operations.',
    ],
    responsibilities: [
      'Structured reusable Angular views and data-driven API calls.',
      'Designed role-aware workflows for student and admin users.',
      'Mapped backend modules around controllers, services, repositories, and database procedures.',
    ],
    outcomes: [
      'Shows readiness for Angular/.NET full-stack roles.',
      'Demonstrates authentication, authorization, and CRUD implementation patterns.',
    ],
    highlights: [
      'JWT authentication with role-protected routes and Angular auth guards',
      'CRUD modules for students, courses, and enrollments',
      'SQL Server integration with Stored Procedures',
      'Layered backend: controllers → services → repositories',
    ],
    badge: 'Full-Stack',
    featured: false,
  },
  {
    id: 3,
    title: 'TrueVision — Deepfake Detection System',
    year: '2024–2025',
    description:
      'Web-based manipulated facial image detection system combining CNN + Vision Transformer with Grad-CAM explainability. Published at ICLI 2025 (Springer Nature).',
    techStack: [
      'Flask',
      'Python',
      'PyTorch',
      'CNN',
      'ViT',
      'Grad-CAM',
      'MediaPipe',
      'PostgreSQL',
      'Bootstrap',
    ],
    githubUrl: 'https://github.com/warkariii28/TrueVision--Deepfake-Detection-System',
    role: 'ML backend and full-stack developer',
    problem: 'Detect manipulated facial images and make predictions explainable for users.',
    impact:
      'Published at ICLI 2025 and built as a web-based research prototype with explainability.',
    context:
      'TrueVision is the portfolio anchor: a research-backed AI system that detects manipulated facial images and presents explainable visual evidence.',
    workflow: [
      'User uploads a facial image through the Flask web interface.',
      'MediaPipe detects and prepares the face region for inference.',
      'CNN and Vision Transformer components analyze manipulation artifacts.',
      'Grad-CAM generates a heatmap that highlights influential image regions.',
      'Prediction metadata and feedback can be logged through PostgreSQL.',
    ],
    responsibilities: [
      'Built the Flask-backed inference flow and result presentation.',
      'Integrated image preprocessing, model prediction, and explainability output.',
      'Documented the system as part of a published research contribution.',
    ],
    outcomes: [
      'Published through Atlantis Press / Springer Nature proceedings.',
      'Combines AI/ML, backend integration, database usage, and user-facing explainability.',
    ],
    highlights: [
      'CNN + ViT hybrid model for deepfake classification',
      'Grad-CAM heatmap overlays for prediction interpretability',
      'MediaPipe-based face detection and image preprocessing',
      'PostgreSQL-backed result logging with feedback system',
    ],
    badge: 'Published Research',
    featured: true,
  },
  {
    id: 4,
    title: 'Sanatana Yoga Studio — Studio & Member Management Platform',
    year: '2026',
    description:
      'Full-stack application built with Angular 21, TypeScript, Firebase Auth, Cloud Firestore, Angular SSR, and Bootstrap 5. Features role-based auth for Guests, Members, and Admins, member booking workflows, and modern UI driven by Angular Signals.',
    techStack: [
      'Angular 21',
      'TypeScript',
      'Firebase Auth',
      'Cloud Firestore',
      'Angular SSR',
      'Bootstrap 5'
    ],
    githubUrl: 'https://github.com/warkariii28/sanatana-yoga',
    liveUrl: 'https://sanatana-yoga.web.app/',
    role: 'Full-stack developer implementing Angular 21 standalone architecture, Signals, SSR, and Firebase authentication/data models.',
    problem: 'Build a high-performance studio management platform with member booking, role-protected workflows, and fast SEO-friendly SSR rendering.',
    impact:
      'Demonstrates cutting-edge Angular 21 adoption (Signals, SSR, Standalone APIs), Firebase security rules, and responsive booking interfaces.',
    context:
      'Sanatana Yoga Studio is a modern web platform integrating Angular SSR with cloud-backed Firebase security and real-time member operations.',
    workflow: [
      'Visitors explore classes and studio offerings with fast SSR load times.',
      'Users authenticate via Firebase Auth with role-based permissions (Guests, Members, Admins).',
      'Members manage class bookings and schedules via real-time Firestore synchronization.',
      'Admin dashboard oversees member rosters, attendance, and timetable updates.',
      'Standalone components leverage Angular Signals for reactive state updates without unnecessary re-renders.'
    ],
    responsibilities: [
      'Engineered responsive Angular 21 architecture using standalone components and Signals.',
      'Implemented role-based auth via Firebase Auth, route guards, and Cloud Firestore Security Rules.',
      'Configured Angular SSR (Server-Side Rendering) for optimal performance and SEO.',
      'Built member booking workflows, admin dashboards, and dynamic UI state.'
    ],
    outcomes: [
      'Demonstrates mastery of modern Angular 21 patterns and reactive state with Signals.',
      'Applies production-ready Firebase security rules and role-based access control.'
    ],
    highlights: [
      'Angular 21 with Angular Signals & standalone component architecture',
      'Angular SSR (Server-Side Rendering) for optimized first-contentful paint',
      'Role-based auth for Guests, Members, and Admins via Firebase Auth & route guards',
      'Member booking workflows, admin dashboards, and Cloud Firestore security rules'
    ],
    badge: 'Full-Stack',
    featured: false,
  },
  {
    id: 5,
    title: 'Northstar-ID — Authentication System',
    year: '2025',
    description:
      'Flask-based backend authentication system focused on security fundamentals — password hashing, session management, and ORM-backed user storage.',
    techStack: ['Flask', 'Python', 'bcrypt', 'SQLAlchemy', 'SQLite'],
    githubUrl: 'https://github.com/warkariii28/Northstar-ID',
    role: 'Backend developer focused on authentication fundamentals and secure user storage.',
    problem: 'Build a focused authentication backend with hashed credentials, sessions, and protected routes.',
    impact:
      'Highlights security basics, ORM usage, validation, and practical Flask backend structure.',
    context:
      'Northstar-ID is a focused backend project for demonstrating authentication foundations without unnecessary product complexity.',
    workflow: [
      'User credentials are validated server-side.',
      'Passwords are hashed with bcrypt before storage.',
      'Session state controls protected route access.',
      'SQLAlchemy maps user records to SQLite persistence.',
    ],
    responsibilities: [
      'Implemented secure password handling and session protection.',
      'Structured user persistence through SQLAlchemy ORM.',
      'Kept validation and route protection on the server side.',
    ],
    outcomes: [
      'Shows practical backend security fundamentals.',
      'Complements the larger full-stack and AI projects with a focused auth system.',
    ],
    highlights: [
      'bcrypt password hashing for secure credential storage',
      'Session-based authentication and route protection',
      'SQLAlchemy ORM with SQLite',
      'Server-side validation and input sanitisation',
    ],
    badge: 'Backend',
    featured: false,
  }
];

// ============================================================

export interface Experience {
  role: string;
  company: string;
  duration: string;
  type: string;
  points: string[];
  certificateUrl?: string;
  keyAreas?: string[];
  badge?: string;
}

export const EXPERIENCE: Experience[] = [
  {
    role: 'Digital Media & Strategic Communication Intern',
    company: 'Headquarters Southern Command, Indian Army',
    duration: '31 Aug 2026 – 10 Oct 2026 (6 Weeks)',
    type: 'Defence Internship · Pune, India',
    badge: 'Indian Army',
    certificateUrl: 'certificates/Army_Internship_Certificate.pdf',
    keyAreas: [
      'Strategic Communication',
      'Digital Media',
      'OSINT',
      'Software Engineering',
      'Data Analysis',
      'Technology & AI',
    ],
    points: [
      'Completed a 6-week internship at Headquarters Southern Command, Indian Army, working at the intersection of Strategic Communication, Digital Media, and Technology & AI.',
      'Contributed to Open-Source Intelligence (OSINT) gathering and analysis by applying software engineering, data processing, and analytical problem-solving skills to collect, organise, and interpret publicly available information.',
      'Assisted in digital media and content creation workflows, evaluating the role of emerging technologies in supporting information-driven strategic communication.',
      'Operated within a high-stakes defence environment, demonstrating strict adherence to precision, information integrity, teamwork, confidentiality, and professional accountability.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Aryaman Technologies Pvt. Ltd.',
    duration: 'June 2026 – Present',
    type: 'Internship',
    points: [
      'Designed and developed AryamanBMS (Business Management System) from scratch using ASP.NET Core MVC, C#, MySQL, and Bootstrap.',
      'Built business modules with CRUD functionality across 93 relational tables using Entity Framework Core and LINQ.',
      'Implemented ASP.NET Core Identity, role-based authorization, Repository Pattern, layered architecture, and dependency injection.',
      'Implemented pagination, search, filters, AJAX interactions, file uploads, Excel/PDF export, and dashboard analytics.',
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'Cyberscript IT Solutions Pvt. Ltd.',
    duration: 'Sept 2025 – May 2026',
    type: 'Internship',
    certificateUrl: 'certificates/Cyberscript_Completion_Letter.pdf',
    keyAreas: [
      'Angular',
      'TypeScript',
      'REST APIs',
      'Bootstrap 5',
      'Frontend Architecture',
    ],
    points: [
      'Developed responsive user interfaces using Angular, TypeScript, HTML, CSS, and Bootstrap 5 across 6 application pages.',
      'Built reusable Angular components using dependency injection to improve code reuse across application modules.',
      'Integrated 15 REST API endpoints to implement dynamic, data-driven application features.',
      'Resolved component lifecycle, routing, and data-binding issues to enhance stability and user experience.',
    ],
  },
  {
    role: 'Cybersecurity & Digital Forensics Intern',
    company: 'Cyber Secured India',
    duration: 'Dec 2023 – Feb 2024',
    type: 'Internship',
    certificateUrl: 'certificates/CSI_Internship_Certificate.pdf',
    keyAreas: [
      'Cybersecurity',
      'Digital Forensics',
      'Threat Landscape',
      'Vulnerability Assessment',
      'Incident Response',
    ],
    points: [
      'Gained practical exposure to cybersecurity principles, threat landscapes, and information security best practices.',
      'Studied digital forensics methodologies, evidence acquisition, and forensic investigation workflows.',
      'Explored network security, vulnerability assessment, and incident response concepts through guided training.',
    ],
  },
];

// ============================================================

export interface Publication {
  id: string;
  title: string;
  conference: string;
  publisher: string;
  year: string;
  description: string;
  problem?: string;
  approach?: string[];
  outcome?: string;
  pdfUrl?: string;
  localPdfUrl?: string;
  articleUrl?: string;
  doi?: string;
  url?: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    id: 'truevision',
    title: 'TrueVision: A Vision-based Deepfake Detection System',
    conference: 'ICLI 2025 International Conference',
    publisher: 'Atlantis Press (Springer Nature)',
    year: '2025',
    description:
      'Research paper presenting a web-based deepfake detection system integrating CNN and Vision Transformer (ViT) models with Grad-CAM explainability for interpretable predictions.',
    problem:
      'Deepfake image detection needs both accurate classification and interpretable evidence that helps users trust the result.',
    approach: [
      'Combined CNN and Vision Transformer concepts for visual feature learning.',
      'Used MediaPipe for face-focused preprocessing before model inference.',
      'Presented Grad-CAM heatmaps so predictions include visual explanation.',
      'Connected the research prototype to a Flask web flow with PostgreSQL-backed logging.',
    ],
    outcome:
      'Published through ICLI 2025 with Atlantis Press / Springer Nature, strengthening the portfolio with peer-reviewed applied AI work.',
    pdfUrl: 'https://www.atlantis-press.com/article/126015201.pdf',
    localPdfUrl: 'papers/truevision-paper.pdf',
    articleUrl: 'https://www.atlantis-press.com/proceedings/icli-25/126015201',
    doi: '10.2991/978-94-6463-831-8_46',
  },
];

// ============================================================

export interface Education {
  degree: string;
  institution: string;
  board: string;
  year: string;
  score: string;
  distinction?: string;
}

export const EDUCATION: Education[] = [
  {
    degree: 'BE Computer Engineering',
    institution: 'MMCOE — Savitribai Phule Pune University',
    board: 'SPPU',
    year: '2025',
    score: 'CGPA: 8.04',
    distinction: 'First Class with Distinction',
  },
  {
    degree: 'HSC (Class XII)',
    institution: 'Abasaheb Garware College',
    board: 'Maharashtra Education Society',
    year: '2021',
    score: '88.67%',
    distinction: 'First Class with Distinction',
  },
  {
    degree: 'SSC (Class X)',
    institution: 'Bal Shikshan Mandir EMS',
    board: 'Maharashtra Education Society',
    year: '2019',
    score: '92.6%',
    distinction: 'First Class with Distinction',
  },
];

// ============================================================

export const ACHIEVEMENTS: string[] = [
  'Completed 6-Week Internship at Headquarters Southern Command, Indian Army in Strategic Communication, OSINT & AI',
  'Published research paper titled "TrueVision: A Vision-based Deepfake Detection System" in ICLI 2025 Proceedings (Atlantis Press, Springer Nature)',
  'Reached the SSB Conference Stage on 4 occasions for officer selection in the Indian Armed Forces (2024–2026)',
  'NCC B & C Certificate holder with A Grade',
  'Selected for the prestigious Indian Naval Academy Attachment Camp, Ezhimala, Kerala',
  'Runner-Up in IdeaQuest 2024 for the TrueVision Deepfake Detection System',
  'District-level Elocution Competition Finalist — Speak for India',
  'Recognized among Maharashtra State Top Performers in Sanskrit by Maharashtra State Board',
  'Certified in Elementary and Intermediate Drawing Examinations',
];

export interface AchievementCard {
  icon: string;
  iconType?: 'text' | 'sanskrit' | 'line';
  title: string;
  description: string;
  tag: string;
}

export const ACHIEVEMENT_CARDS: AchievementCard[] = [
  {
    icon: '⚔',
    iconType: 'line',
    title: 'Indian Army Internship',
    description: 'Completed 6-week internship at HQ Southern Command working on Strategic Communication, OSINT, and AI.',
    tag: 'Defence & OSINT',
  },
  {
    icon: '◆',
    iconType: 'line',
    title: 'IdeaQuest Runner-Up',
    description: 'Recognized for TrueVision as a strong BE project concept with applied AI relevance.',
    tag: 'Research',
  },
  {
    icon: '★',
    iconType: 'line',
    title: 'SSB Conference Round x4',
    description: 'Cleared multiple assessment stages across 4 attempts for officer selection in the Indian Armed Forces.',
    tag: 'Leadership',
  },
  {
    icon: '⚑',
    iconType: 'line',
    title: 'NCC B & C Certificates',
    description: 'Earned A Grade certification with discipline, service orientation, and team exposure.',
    tag: 'Discipline',
  },
  {
    icon: '⌁',
    iconType: 'line',
    title: 'INA Attachment Camp',
    description: 'Selected for the Indian Naval Academy Attachment Camp at Ezhimala, Kerala.',
    tag: 'Selection',
  },
  {
    icon: '◌',
    iconType: 'line',
    title: 'Speak for India Finalist',
    description: 'Reached district-level elocution finals through structured communication and argumentation.',
    tag: 'Communication',
  },
  {
    icon: 'सं',
    iconType: 'sanskrit',
    title: 'State Topper in Sanskrit',
    description: 'Academic excellence in Sanskrit at Maharashtra State Board level.',
    tag: 'Academic',
  },
  {
    icon: '✎',
    iconType: 'line',
    title: 'Drawing Certification',
    description: 'Completed Elementary and Intermediate Drawing Examinations, strengthening visual thinking.',
    tag: 'Creative',
  },
];

// ============================================================

export interface Certification {
  name: string;
  issuer: string;
  status: 'Completed' | 'In Progress';
  url?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Internship Certificate — Strategic Communication & OSINT',
    issuer: 'Headquarters Southern Command, Indian Army',
    status: 'Completed',
    url: 'certificates/Army_Internship_Certificate.pdf',
  },
  {
    name: 'Internship Completion Letter — Software Development',
    issuer: 'Cyberscript IT Solutions Pvt. Ltd.',
    status: 'Completed',
    url: 'certificates/Cyberscript_Completion_Letter.pdf',
  },
  {
    name: 'Internship Certificate — Cybersecurity & Digital Forensics',
    issuer: 'Cyber Secured India',
    status: 'Completed',
    url: 'certificates/CSI_Internship_Certificate.pdf',
  },
  {
    name: 'CS50 (Python)',
    issuer: 'Harvard University (edX)',
    status: 'Completed',
  },
  {
    name: 'TryHackMe Pre-Security Learning Path',
    issuer: 'TryHackMe',
    status: 'Completed',
  },
  {
    name: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google (Coursera)',
    status: 'In Progress',
  },
];

// ============================================================

export interface Interest {
  label: string;
  icon: string;
  description: string;
  url: string;
}

export const INTERESTS: Interest[] = [
  {
    label: 'Geopolitics',
    icon: '◎',
    description: 'Following global power, policy, security, and international relations.',
    url: 'https://www.google.com/search?q=geopolitics',
  },
  {
    label: 'Reading',
    icon: '▰',
    description: 'Building perspective through books, research, essays, and long-form analysis.',
    url: 'https://www.google.com/search?q=benefits+of+reading',
  },
  {
    label: 'Yoga',
    icon: '☼',
    description: 'Practicing discipline, mobility, breath control, and mental steadiness.',
    url: 'https://www.google.com/search?q=yoga+practice',
  },
  {
    label: 'Calisthenics',
    icon: '▣',
    description: 'Bodyweight strength training focused on control, consistency, and progression.',
    url: 'https://www.google.com/search?q=calisthenics',
  },
  {
    label: 'Drawing',
    icon: '✦',
    description: 'Visual thinking, observation, patience, and creative expression.',
    url: 'https://www.google.com/search?q=drawing+as+a+hobby',
  },
];

// ============================================================
// NAV LINKS — used in navbar component
// ============================================================

export const NAV_LINKS = [
  { label: 'About', anchor: '#about' },
  { label: 'Skills', anchor: '#skills' },
  { label: 'Projects', anchor: '#projects' },
  { label: 'Experience', anchor: '#experience' },
  { label: 'Publications', anchor: '#publications' },
  { label: 'Education', anchor: '#education' },
  { label: 'Achievements', anchor: '#achievements' },
  { label: 'Contact', anchor: '#contact' },
];

