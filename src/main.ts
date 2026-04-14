import { bootstrapApplication } from '@angular/platform-browser';
import { HeroList } from './app/hero-list/hero-list.component';

bootstrapApplication(HeroList)
  .catch(err => console.error(err));
