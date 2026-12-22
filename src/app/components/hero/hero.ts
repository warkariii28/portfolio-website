import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HERO } from '../../data/portfolio.data';
import { Avatar3D } from '../avatar-3d/avatar-3d';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, Avatar3D],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  hero = HERO;
}