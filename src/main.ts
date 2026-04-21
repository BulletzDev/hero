import { bootstrapApplication } from '@angular/platform-browser';
import { HeroList } from './app/hero-list/hero-list.component';
import { appConfig } from './app/app.config';

bootstrapApplication(HeroList, appConfig)
  .catch(err => console.error(err));
