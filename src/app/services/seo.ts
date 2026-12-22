import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://warkariii28.github.io/portfolio-website/';

const HOME_TITLE = 'Atharv Warkari | .NET Developer';
const HOME_DESCRIPTION =
  'Portfolio of Atharv Warkari, a .NET developer in Pune: business applications with ASP.NET Core, EF Core, SQL and Angular.';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);

  setHome(): void {
    this.set(HOME_TITLE, HOME_DESCRIPTION, '');
  }

  /** `path` is relative to the site root. GitHub Pages serves each page as a folder, hence the trailing slash. */
  setPage(title: string, description: string, path: string): void {
    this.set(`${title} | Atharv Warkari`, description, `${path}/`);
  }

  private set(title: string, description: string, path: string): void {
    const url = SITE_URL + path;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }
}
