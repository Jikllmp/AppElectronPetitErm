/*
 * HISTORIQUE.SERVICE.TS
 *
 * Charge la liste des actions enregistrees (creation, modification,
 * suppression) sur les differentes entites de l'application.
 */

import { Injectable, signal } from '@angular/core';
import type { HistoriqueAction } from '../../../../../commun/modeles';

@Injectable({ providedIn: 'root' })
export class HistoriqueService {
  actions = signal<HistoriqueAction[]>([]);

  async charger(): Promise<void> {
    const liste = await window.api.historiqueLister();
    this.actions.set(liste);
  }
}
