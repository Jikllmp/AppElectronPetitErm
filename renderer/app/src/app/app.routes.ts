/*
 * APP.ROUTES.TS
 *
 * Liste des routes de l'application. Chaque route est reliee a une page
 * via <router-outlet> dans app.html, et la navigation se fait via
 * routerLink dans la barre laterale.
 */

import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { ClientsComponent } from './pages/clients/clients';
import { ProduitsComponent } from './pages/produits/produits';
import { FacturesComponent } from './pages/factures/factures';
import { HistoriqueComponent } from './pages/historique/historique';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'clients', component: ClientsComponent },
  { path: 'produits', component: ProduitsComponent },
  { path: 'factures', component: FacturesComponent },
  { path: 'historique', component: HistoriqueComponent },
];
