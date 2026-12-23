// ============================================================
// portfolio.data.ts
// Atharv Warkari — Portfolio Content Data
// Place in: src/app/data/portfolio.data.ts
// ============================================================

export const HERO = {
  name: 'Atharv Warkari',

  title: '.NET Developer',

  subtitle: 'C# • ASP.NET Core • EF Core • SQL • Angular',

  tagline:
    'I build business applications with ASP.NET Core, from database and access control to the screens people use every day. Most recently: a system covering HR, payroll, projects and finance.',

  currently:
    'Software Engineer Intern @ Aryaman Technologies',

  cvPath: 'cv/Atharv_Warkari_DotNet_Developer.pdf',

  email: 'atharv.warkari7@gmail.com',

  phone: '+91 9764926737',

  location: 'Pune, Maharashtra, India',

  github: 'https://github.com/warkariii28',

  linkedin: 'https://www.linkedin.com/in/atharv-warkari/',
};

// ============================================================

export const ABOUT = {
  bio: `I'm a Computer Engineering graduate from Pune and a .NET developer. At Aryaman Technologies I work on AryamanBMS, a business management system built with ASP.NET Core MVC, EF Core and MySQL, covering HR, attendance, payroll, projects and finance. Before that I built Angular interfaces at Cyberscript IT Solutions. I also co-authored a peer-reviewed paper on deepfake detection, published in the ICLI 2025 proceedings.`,
  focusAreas: [
    { label: 'Backend', value: 'ASP.NET Core & C#' },
    { label: 'Data', value: 'EF Core & SQL' },
    { label: 'Frontend', value: 'Angular' },
  ],
  highlights: [
    'Software Engineer Intern — Aryaman Technologies',
    'Digital Media & Strategic Communication Intern — Headquarters Southern Command, Indian Army',
    'Co-author of a published paper — ICLI 2025 (Atlantis Press, Springer Nature)',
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
      { name: 'Entity Framework Core', icon: 'fa-solid fa-diagram-project', isCore: true },
      { name: 'LINQ', icon: 'fa-solid fa-filter' },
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
      { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { name: 'Firebase Firestore', icon: 'devicon-firebase-plain' },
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
    category: 'Tools',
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
  highlights: string[];
  badge?: string; // e.g. 'Published', 'Full-Stack', 'Research';
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'AryamanBMS — Business Management System',
    year: '2026',
    description:
      'Business management system for HR, attendance, leave, payroll, projects and finance, built with ASP.NET Core MVC, EF Core and MySQL during my internship at Aryaman Technologies.',
    techStack: [
      'ASP.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'ASP.NET Core Identity',
      'MySQL',
      'SignalR',
      'ClosedXML',
      'QuestPDF',
      'Bootstrap 5',
      'jQuery',
    ],
    githubUrl: 'https://github.com/aryamanwarkari7-hub/AryamanBMS',
    role: 'Software Engineer Intern. I built the application modules, from the database and business rules to the Razor views.',
    problem:
      'Employee records, attendance, leave, payroll and project work are often spread across separate spreadsheets. AryamanBMS brings them into one system, with access based on role.',
    context:
      'An internal web application for running day-to-day business operations. Each user sees only the modules their role allows.',
    workflow: [
      'Users sign in through ASP.NET Core Identity.',
      'Their role decides which modules and actions they can use.',
      'Controllers validate the request and pass it to the service and repository layers.',
      'Entity Framework Core reads and writes the data in MySQL.',
      'Results come back as pages, Excel files, PDFs or real-time notifications.',
    ],
    responsibilities: [
      'Built the HR, attendance, leave, payroll, project and finance modules.',
      'Set up authentication and role-based authorization.',
      'Designed the data model and its Entity Framework Core mapping to MySQL.',
      'Added Excel import/export, PDF generation and notifications.',
    ],
    highlights: [
      'Four roles (Admin, HR, Master, Employee) with ASP.NET Core Identity',
      '90+ relational tables behind a repository and service layer',
      'Attendance and payroll rules for holidays, weekly offs, half-days and leave balances',
      'Real-time notifications with SignalR',
      'Excel import/export with ClosedXML and PDF generation with QuestPDF',
    ],
    badge: 'Enterprise',
    featured: true,
  },
  {
    id: 2,
    title: 'BrightPath — Learning Management System',
    year: '2026',
    description:
      'Full-stack learning management system built with ASP.NET Core Web API, Angular and SQL Server. Covers courses, students and enrollments, with separate access for users and admins.',
    techStack: [
      'ASP.NET Core Web API',
      'C#',
      'MS SQL Server',
      'JWT',
      'Angular',
      'Bootstrap 5',
    ],
    githubUrl: 'https://github.com/warkariii28/BrightPath',
    role: 'Full-stack developer: Angular interface, Web API and SQL Server database.',
    problem:
      'Manage courses, students and enrollments in one place, with admin actions kept separate from what regular users can do.',
    context:
      'An Angular front end talks to a secured ASP.NET Core Web API, which stores its data in SQL Server through stored procedures.',
    workflow: [
      'The user signs in and receives a JWT that carries their role.',
      'Angular guards protect the user and admin routes.',
      'Course, student and enrollment pages call the API.',
      'Controllers pass the work to services and repositories.',
      'SQL Server stored procedures carry out the data operations.',
    ],
    responsibilities: [
      'Built the Angular pages, route guards and API services.',
      'Built the API in controller, service and repository layers.',
      'Wrote the SQL Server schema and stored procedures.',
    ],
    highlights: [
      'JWT authentication with refresh tokens, role checks and Angular route guards',
      'SQL Server access through stored procedures',
      'Admin audit log for sensitive actions such as role changes',
      'Controllers, services and repositories, with a backend test project',
    ],
    badge: 'Full-Stack',
    featured: false,
  },
  {
    id: 3,
    title: 'TrueVision — Deepfake Detection System',
    year: '2025',
    description:
      'Web app that classifies face images as real or fake using a fine-tuned Swin Transformer, with Grad-CAM heatmaps showing what influenced the result. Team project, published at ICLI 2025.',
    techStack: [
      'Python',
      'PyTorch',
      'Swin Transformer',
      'ViT',
      'Grad-CAM',
      'MediaPipe',
      'Flask',
      'PostgreSQL',
      'Bootstrap',
    ],
    githubUrl: 'https://github.com/warkariii28/TrueVision--Deepfake-Detection-System',
    role: 'ML backend and full-stack developer in a team project, and co-author of the paper.',
    problem: 'Detect manipulated face images, and show users why the model reached its answer.',
    impact: 'Published in the ICLI 2025 proceedings, and runner-up at IdeaQuest 2024.',
    context:
      'A research project turned into a working web app: upload a face image, get a real or fake prediction and a heatmap that explains it.',
    workflow: [
      'The user uploads a face image through the Flask web interface.',
      'MediaPipe finds the face, and rejects images without a clear one.',
      'The fine-tuned Swin Transformer classifies the image as real or fake.',
      'Grad-CAM produces a heatmap of the regions that influenced the result.',
      'Results and feedback are stored in PostgreSQL.',
    ],
    responsibilities: [
      'Built the Flask inference flow and result pages.',
      'Connected image preprocessing, model prediction and heatmap output.',
      'Co-wrote the published paper.',
    ],
    highlights: [
      'Swin Transformer reached 86.88% accuracy and 0.941 AUC-ROC on the test set',
      'ViT and Swin fine-tuned in two stages on a 375,000-image dataset',
      'Grad-CAM heatmaps explain each prediction',
      'MediaPipe rejects images without a clear face',
    ],
    badge: 'Published Research',
    featured: false,
  },
  {
    id: 4,
    title: 'Sanatana Yoga Studio — Studio & Member Management',
    year: '2026',
    description:
      'Website and member management app for a yoga studio, built with Angular 21 and Firebase. Guests can browse classes, members can book them, and admins manage the studio.',
    techStack: [
      'Angular 21',
      'TypeScript',
      'Firebase Auth',
      'Cloud Firestore',
      'Angular SSR',
      'Bootstrap 5',
    ],
    // Add the GitHub link back once the repository is public.
    githubUrl: '',
    liveUrl: 'https://sanatana-yoga.web.app/',
    role: 'Full-stack developer: Angular front end, Firebase authentication and Firestore data.',
    problem:
      'Give a yoga studio one place to present its classes, take member bookings and manage its schedule.',
    context:
      'A server-rendered Angular app backed by Firebase, with different access for guests, members and admins.',
    workflow: [
      'Visitors browse classes and studio information.',
      'Users sign in with Firebase Auth and get guest, member or admin access.',
      'Members book classes and see their schedule from Firestore.',
      'Admins manage members, attendance and the timetable.',
    ],
    responsibilities: [
      'Built the app with Angular standalone components and Signals.',
      'Added sign-in, route guards and Firestore security rules.',
      'Set up server-side rendering.',
      'Built the booking flow and the admin dashboard.',
    ],
    highlights: [
      'Separate access for guests, members and admins with Firebase Auth and route guards',
      'Class booking for members and a dashboard for admins',
      'Firestore security rules protect the data',
      'Angular Signals, standalone components and server-side rendering',
    ],
    badge: 'Full-Stack',
    featured: false,
  },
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
    role: 'Software Engineer Intern',
    company: 'Aryaman Technologies Pvt. Ltd.',
    duration: 'May 2026 – Present',
    type: 'Internship',
    points: [
      'Sole developer of AryamanBMS, a business management system for HR, attendance, leave, payroll, projects and finance, built with ASP.NET Core MVC, C# and MySQL.',
      'Developed its modules across 90+ relational tables using Entity Framework Core and LINQ.',
      'Set up ASP.NET Core Identity with four roles, and a repository and service layer using dependency injection.',
      'Added search, filters, pagination, file uploads, Excel import/export, PDF generation and real-time notifications.',
      'Built three .NET engineering design tools, for belt conveyors, bucket elevators and culverts (CulvertCAD), that replace manual calculations.',
    ],
  },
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
      'Worked on assignments in mass media, content creation, and technology and AI.',
      'Supported open-source intelligence (OSINT) work by collecting, organising and analysing publicly available information.',
      'Assisted with digital media production and looked at how newer technologies can support strategic communication.',
    ],
  },
  {
    role: 'Software Developer Trainee',
    company: 'Cyberscript IT Solutions Pvt. Ltd.',
    duration: '3 Nov 2025 – 25 May 2026',
    type: 'Internship',
    certificateUrl: 'certificates/Cyberscript_Completion_Letter.pdf',
    keyAreas: [
      'Angular',
      'TypeScript',
      'Firebase',
      'Cloud Firestore',
      'Bootstrap 5',
    ],
    points: [
      'Learned Angular on the job and built Sanatana Yoga, a yoga studio website and booking app, with Angular 21, TypeScript, Firebase Authentication and Cloud Firestore.',
      'Built 18 page components, with guest, member and admin access enforced by route guards and Firestore security rules.',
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
      'Paper on detecting deepfake images with fine-tuned Vision Transformer (ViT) and Swin Transformer models, compared against CNN baselines, inside a web-based detection system.',
    problem:
      'Deepfake image detection needs both accurate classification and interpretable evidence that helps users trust the result.',
    approach: [
      'Fine-tuned ViT and Swin Transformer in two stages on a 375,000-image dataset, and compared them with CNN models.',
      'Used MediaPipe for face-focused preprocessing before model inference.',
      'Presented Grad-CAM heatmaps so predictions include visual explanation.',
      'Connected the research prototype to a Flask web flow with PostgreSQL-backed logging.',
    ],
    outcome:
      'Swin Transformer performed best, with 86.88% accuracy and 0.941 AUC-ROC on the test set. Published in the ICLI 2025 proceedings by Atlantis Press (Springer Nature).',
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
  year: string;
  score: string;
  distinction?: string;
}

export const EDUCATION: Education[] = [
  {
    degree: 'BE Computer Engineering',
    institution: 'MMCOE — Savitribai Phule Pune University',
    year: '2025',
    score: 'CGPA: 8.04',
    distinction: 'First Class with Distinction',
  },
  {
    degree: 'HSC (Class XII)',
    institution: 'Abasaheb Garware College',
    year: '2021',
    score: '88.67%',
    distinction: 'First Class with Distinction',
  },
  {
    degree: 'SSC (Class X)',
    institution: 'Bal Shikshan Mandir EMS',
    year: '2019',
    score: '92.6%',
    distinction: 'First Class with Distinction',
  },
];

// ============================================================

export interface AchievementCard {
  icon: string;
  iconType?: 'text' | 'sanskrit' | 'line';
  title: string;
  description: string;
  tag: string;
}

export const ACHIEVEMENT_CARDS: AchievementCard[] = [
  {
    icon: '◆',
    iconType: 'line',
    title: 'IdeaQuest Runner-Up',
    description: 'Runner-up at IdeaQuest 2024 with the TrueVision deepfake detection project.',
    tag: 'Research',
  },
  {
    icon: '⚑',
    iconType: 'line',
    title: 'NCC B & C Certificates',
    description: 'Both certificates earned with A Grade.',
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
    description: 'District-level finalist in the Speak for India elocution competition.',
    tag: 'Communication',
  },
  {
    icon: 'सं',
    iconType: 'sanskrit',
    title: 'Sanskrit, State Top Performer',
    description: 'Among Maharashtra State Top Performers in Sanskrit, recognised by the Maharashtra State Board.',
    tag: 'Academic',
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
}

export const INTERESTS: Interest[] = [
  {
    label: 'Geopolitics',
    icon: '◎',
    description: 'Following global power, policy, security, and international relations.',
  },
  {
    label: 'Reading',
    icon: '▰',
    description: 'Building perspective through books, research, essays, and long-form analysis.',
  },
  {
    label: 'Yoga',
    icon: '☼',
    description: 'Practicing discipline, mobility, breath control, and mental steadiness.',
  },
  {
    label: 'Calisthenics',
    icon: '▣',
    description: 'Bodyweight strength training focused on control, consistency, and progression.',
  },
  {
    label: 'Drawing',
    icon: '✦',
    description: 'Visual thinking, observation, patience, and creative expression.',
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

