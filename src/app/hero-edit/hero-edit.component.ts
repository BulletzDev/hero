import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule} from '@angular/forms';
import { Router } from '@angular/router';
import { Hero } from '../model/hero.model';
import { HeroService } from '../model/hero.service';

@Component({
  selector: 'app-hero-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero-edit.component.html',
  styleUrls: ['./hero-edit.component.css']
})
export class HeroEditComponent implements OnInit {
  hero!: Hero;

  constructor(private heroService: HeroService) {}

  ngOnInit() {
    if (this.heroes.length > 0) {
      this.hero = { ...this.heroes[0] };
    } else {
      this.hero = { id: 0, nome: '', potere: '', completata: false };
    }
  }

  get heroes(): Hero[] {
    return this.heroService.getHeroes();
  }

  onHeroSelect(event: Event) {
    const heroId = (event.target as HTMLSelectElement).value;
    const selectedHero = this.heroes.find(h => h.id === +heroId);
    if (selectedHero) {
      this.hero = { ...selectedHero }; 
    }
  }

  saveHero() {
    this.heroService.saveHero(this.hero);
  }



}
