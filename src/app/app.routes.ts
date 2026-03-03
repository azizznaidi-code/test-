import { Routes } from '@angular/router';
import { ListJardinComponent } from './components/list-jardin/list-jardin.component';
import { AjoutJardinComponent } from './components/ajout-jardin/ajout-jardin.component';
import { ModifierJardinComponent } from './components/modifier-jardin/modifier-jardin.component';
import { DetailsJardinComponent } from './components/details-jardin/details-jardin.component';

export const routes: Routes = [
  { path: '', redirectTo: 'list-jardin', pathMatch: 'full' },
  { path: 'list-jardin', component: ListJardinComponent },
  { path: 'ajout-jardin', component: AjoutJardinComponent },
  { path: 'modifier-jardin/:id', component: ModifierJardinComponent },
  { path: 'details-jardin/:id', component: DetailsJardinComponent }
];
