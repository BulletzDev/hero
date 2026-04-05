import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Hero } from '../hero.model';

@Component({
  selector: 'app-hero-card',
  imports: [],
  templateUrl: './hero-card.component.html',
  styleUrl: './hero-card.component.css'
})
export class HeroCardComponent {
  @Input() hero!: Hero;
  @Output() onMissionDone = new EventEmitter<number>();

  notifyParent() {
    this.onMissionDone.emit(this.hero.id);
  }
}
