// Experience section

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
    keyAreas: ['Angular', 'TypeScript', 'Firebase', 'Cloud Firestore', 'Bootstrap 5'],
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
