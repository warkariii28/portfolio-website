// Achievements section: recognition, certifications and interests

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
    description:
      'Among Maharashtra State Top Performers in Sanskrit, recognised by the Maharashtra State Board.',
    tag: 'Academic',
  },
];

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
