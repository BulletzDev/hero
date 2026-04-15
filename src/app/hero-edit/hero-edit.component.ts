import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule} from '@angular/forms';
import { Hero } from '../model/hero.model';

@Component({
  selector: 'app-hero-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hero-edit.component.html',
  styleUrls: ['./hero-edit.component.css']
})
export class HeroEditComponent {
  @Input() hero!: Hero;

}
