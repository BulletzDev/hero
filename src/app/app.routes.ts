import { Routes } from '@angular/router';
import { HeroEditComponent } from './hero-edit/hero-edit.component';


export const routes: Routes = [
  { path: 'edit', component: HeroEditComponent },
  { path: '**', redirectTo: '' } // Catch-all per rotte sconosciute
];