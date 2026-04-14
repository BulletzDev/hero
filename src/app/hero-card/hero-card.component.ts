import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Hero } from '../model/hero.model';

@Component({
  selector: 'app-hero-card',
  standalone: true,
  templateUrl: './hero-card.component.html',
  styleUrls: ['./hero-card.component.css']
})
export class HeroCardComponent {
  @Input() hero!: Hero;
  @Output() onMissionDone = new EventEmitter<Hero>();

  notifyParent() {
    this.onMissionDone.emit(this.hero);
  }
}
