import { Component } from '@angular/core';
import { EXPERIENCE } from '../../data/experience.data';
import { HERO } from '../../data/profile.data';
import { PROJECTS } from '../../data/projects.data';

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
