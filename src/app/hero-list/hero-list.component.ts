import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroCardComponent } from '../hero-card/hero-card.component';
import { Hero } from '../model/hero.model';
import { HeroEditComponent } from '../hero-edit/hero-edit.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroCardComponent,HeroEditComponent],
  templateUrl: './hero-list.component.html',
  styleUrls: ['./hero-list.component.css']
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

  markAsDone(hero: Hero) {
    hero.completata = true;
  }

  get totalCompleted(): number {
    return this.heroes.filter(h => h.completata).length;
  }

  
}
