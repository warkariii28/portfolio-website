// Skills section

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
