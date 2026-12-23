# Atharv Warkari: portfolio

My portfolio site: projects, experience, publication and contact details. Built with Angular 21 and prerendered to static pages on GitHub Pages.

**Live site:** https://warkariii28.github.io/portfolio-website/

![Home page](docs/screenshot.png)

## Run it locally

```bash
npm install
npm start        # http://localhost:4200
npm test
```

## Where things are

- `src/app/data/`: all the site content, one file per section (`projects.data.ts`, `experience.data.ts`, ...)
- `src/styles/tokens.css`: colours, fonts, corners, shadows and spacing for both themes; change a value here and the whole site follows
- `src/styles/`: the other shared styles (buttons, cards, badges, sections); styles for one section sit next to its component
- `src/app/components/`: the home page sections
- `src/app/pages/`: the home, project and publication pages
- `public/`: CV, certificates, paper and images

When you add a project, also add its page to `public/sitemap.xml`.

## Deploy

```bash
npx ng deploy --base-href=/portfolio-website/
```
