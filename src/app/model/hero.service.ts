import { Injectable } from '@angular/core';
import { Hero } from './hero.model';

@Injectable({
  providedIn: 'root'
})
export class HeroService {
  heroes: Hero[] = [
    { id: 1, nome: 'Superman', potere: 'Super forza', completata: false },
    { id: 2, nome: 'Batman', potere: 'Intelligenza', completata: false },
    { id: 3, nome: 'Wonder Woman', potere: 'Lazo della verità', completata: false },
    { id: 4, nome: 'Flash', potere: 'Super velocità', completata: true },
    { id: 5, nome: 'Green Lantern', potere: 'Anello del potere', completata: false }
  ];

  getHeroes(): Hero[] {
    return this.heroes;
  }

  saveHero(hero: Hero) {
    const index = this.heroes.findIndex(h => h.id === hero.id);
    if (index !== -1) {
      this.heroes[index] = hero;
    } else {
      this.heroes.push(hero);
    }
  }

  markAsDone(hero: Hero) {
    hero.completata = true;
  }
}