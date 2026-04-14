import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroCardComponent } from '../hero-card/hero-card.component';
import { Hero } from '../hero.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, HeroCardComponent],
  templateUrl: './hero-list.component.html',
  styleUrl: './hero-list.component.css'
})
export class HeroList {
  title = 'hero';

  heroes: Hero[] = [
    { id: 1, nome: 'Superman', potere: 'Super forza', completata: false },
    { id: 2, nome: 'Batman', potere: 'Intelligenza', completata: false },
    { id: 3, nome: 'Wonder Woman', potere: 'Lazo della verità', completata: false },
    { id: 4, nome: 'Flash', potere: 'Super velocità', completata: true },
    { id: 5, nome: 'Green Lantern', potere: 'Anello del potere', completata: false }
  ];

  markAsDone(heroId: number) {
    const hero = this.heroes.find(h => h.id === heroId);
    if (hero) {
      hero.completata = true;
    }
  }

  get totalCompleted(): number {
    return this.heroes.filter(h => h.completata).length;
  }
}
