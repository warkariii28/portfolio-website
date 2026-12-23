// Projects section and the project pages. For a new project, also add its page to public/sitemap.xml.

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
      'Business management system for HR, attendance, leave, payroll, projects and finance, built with ASP.NET Core MVC, EF Core and MySQL during my internship at Aryaman Technologies. The code is private because it belongs to the company.',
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
    // Private company repository, so there is no link.
    githubUrl: '',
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
    techStack: ['ASP.NET Core Web API', 'C#', 'MS SQL Server', 'JWT', 'Angular', 'Bootstrap 5'],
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
