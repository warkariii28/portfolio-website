import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './data/projects.data';
import { PUBLICATIONS } from './data/publications.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'projects/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map((p) => ({ id: String(p.id) })),
  },
  {
    path: 'publications/:id',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PUBLICATIONS.map((p) => ({ id: p.id })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
