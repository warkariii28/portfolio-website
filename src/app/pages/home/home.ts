import { Component, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

import { Hero } from '../../components/hero/hero';
import { About } from '../../components/about/about';
import { Skills } from '../../components/skills/skills';
import { Projects } from '../../components/projects/projects';
import { Experience } from '../../components/experience/experience';
import { Publications } from '../../components/publications/publications';
import { Education } from '../../components/education/education';
import { Achievements } from '../../components/achievements/achievements';
import { Contact } from '../../components/contact/contact';
import { Footer } from '../../components/footer/footer';
import { SeoService } from '../../services/seo';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    About,
    Skills,
    Projects,
    Experience,
    Publications,
    Education,
    Achievements,
    Contact,
    Footer,
  ],
  templateUrl: './home.html',
})
export class Home implements OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    inject(SeoService).setHome();

    // Set up here rather than in App, so returning from a detail page observes the new sections.
    // threshold 0: a section taller than the screen can never reach a percentage threshold.
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('active');
            this.observer?.unobserve(entry.target);
          }
        },
        { threshold: 0, rootMargin: '0px 0px -80px 0px' },
      );
      this.host.nativeElement
        .querySelectorAll('.reveal')
        .forEach((el) => this.observer?.observe(el));
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
