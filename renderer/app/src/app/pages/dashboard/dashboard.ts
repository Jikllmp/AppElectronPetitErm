/*
 * DASHBOARD.TS
 *
 * Page d'accueil de l'application, affiche les statistiques globales
 * sous forme de cartes, et un graphique en barres du nombre de factures
 * par statut. Le graphique est un computed() derive du signal des
 * factures : il se met a jour automatiquement a chaque changement,
 * sans code supplementaire pour le rafraichir.
 *
 * Demontre aussi effect() (bonus de la consigne) : a chaque fois que le
 * signal statistiques() change, un message est affiche dans la console.
 */

import { Component, computed, effect, inject } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { FactureService } from '../../services/facture.service';

interface BarreGraphique {
  statut: string;
  total: number;
  couleur: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent {
  dashboardService = inject(DashboardService);
  factureService = inject(FactureService);

  repartitionStatuts = computed<BarreGraphique[]>(() => {
    const factures = this.factureService.factures();

    const compteurs: Record<string, number> = {
      BROUILLON: 0,
      ENVOYEE: 0,
      PAYEE: 0,
      EN_RETARD: 0,
    };

    for (const facture of factures) {
      compteurs[facture.statut] = (compteurs[facture.statut] ?? 0) + 1;
    }

    return [
      { statut: 'Brouillon', total: compteurs['BROUILLON'], couleur: '#9ca3af' },
      { statut: 'Envoyee', total: compteurs['ENVOYEE'], couleur: '#4338ca' },
      { statut: 'Payee', total: compteurs['PAYEE'], couleur: '#16a34a' },
      { statut: 'En retard', total: compteurs['EN_RETARD'], couleur: '#dc2626' },
    ];
  });

  totalMaximum = computed(() => {
    const valeurs = this.repartitionStatuts().map((b) => b.total);
    return Math.max(1, ...valeurs);
  });

  constructor() {
    this.dashboardService.charger();
    this.factureService.charger();

    effect(() => {
      const stats = this.dashboardService.statistiques();
      if (stats) {
        console.log('Statistiques mises a jour', stats);
      }
    });
  }

  hauteurBarre(total: number): number {
    return Math.round((total / this.totalMaximum()) * 140);
  }
}
