import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroCardComponent } from '../hero-card/hero-card.component';
import { Hero } from '../model/hero.model';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HeroService } from '../model/hero.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroCardComponent,RouterOutlet,RouterLink],
  templateUrl: './hero-list.component.html',
  styleUrls: ['./hero-list.component.css']
})
export class HeroList {
  title = 'hero';
  @Input() savedHero!: Hero;

  constructor(private heroService: HeroService) {}

  get heroes(): Hero[] {
    return this.heroService.getHeroes();
  }

  markAsDone(hero: Hero) {
    this.heroService.markAsDone(hero);
  }

  get totalCompleted(): number {
    return this.heroes.filter(h => h.completata).length;
  }

  saveHero(savedHero: Hero) {
    this.heroService.saveHero(savedHero);
  }

  
}
