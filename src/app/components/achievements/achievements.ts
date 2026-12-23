import { Component } from '@angular/core';
import {
  ACHIEVEMENT_CARDS,
  CERTIFICATIONS,
  INTERESTS,
} from '../../data/portfolio.data';

@Component({
  selector: 'app-achievements',
  imports: [],
  templateUrl: './achievements.html',
  styleUrl: './achievements.css'
})
export class Achievements {
  achievementCards = ACHIEVEMENT_CARDS;
  certifications = CERTIFICATIONS;
  interests = INTERESTS;
}
