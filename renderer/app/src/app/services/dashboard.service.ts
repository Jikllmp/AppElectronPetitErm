/*
 * DASHBOARD.SERVICE.TS
 *
 * Charge les statistiques agregees (chiffre d'affaires du mois,
 * nombre de factures impayees, nombre de clients, nombre de produits).
 * Ces chiffres viennent de fonctions Prisma utilisant count() et aggregate().
 */

import { Injectable, signal } from '@angular/core';
import type { StatistiquesDashboard } from '../../../../../commun/modeles';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  statistiques = signal<StatistiquesDashboard | null>(null);

  async charger(): Promise<void> {
    const stats = await window.api.dashboardStatistiques();
    this.statistiques.set(stats);
  }
}
