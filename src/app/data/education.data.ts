// Education section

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
