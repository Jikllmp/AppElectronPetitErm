/*
 * HISTORIQUE.TS
 *
 * Page qui affiche le journal des actions effectuees dans l'application.
 * Demontre computed() : le nombre d'actions du jour est recalcule
 * automatiquement a chaque fois que le signal actions() change.
 */

import { Component, computed, inject } from '@angular/core';
import { HistoriqueService } from '../../services/historique.service';

@Component({
  selector: 'app-historique',
  standalone: true,
  templateUrl: './historique.html',
  styleUrl: './historique.css',
})
export class HistoriqueComponent {
  historiqueService = inject(HistoriqueService);

  actionsAujourdhui = computed(() => {
    const aujourdhui = new Date().toDateString();
    return this.historiqueService
      .actions()
      .filter((a) => new Date(a.dateAction).toDateString() === aujourdhui).length;
  });

  constructor() {
    this.historiqueService.charger();
  }

  formaterDate(date: Date): string {
    return new Date(date).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  classeAction(action: string): string {
    switch (action) {
      case 'CREATION': return 'badge-creation';
      case 'MODIFICATION': return 'badge-modification';
      case 'SUPPRESSION': return 'badge-suppression';
      default: return '';
    }
  }
}
