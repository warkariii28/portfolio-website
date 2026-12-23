import { Component } from '@angular/core';
import { EXPERIENCE, HERO, PROJECTS } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  hero = HERO;
  projectCount = PROJECTS.length;
  internshipCount = EXPERIENCE.length;
}
