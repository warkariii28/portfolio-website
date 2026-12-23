// Publications section and the publication pages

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
