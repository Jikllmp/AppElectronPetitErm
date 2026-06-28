/*
 * PAIEMENT.SERVICE.TS
 *
 * Gere l'ajout de paiements sur une facture. Utilise depuis la page
 * de detail d'une facture.
 */

import { Injectable, inject, signal } from '@angular/core';
import type { Paiement, CreerPaiementDTO } from '../../../../../commun/modeles';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class PaiementService {
  private notification = inject(NotificationService);

  paiements = signal<Paiement[]>([]);

  async chargerParFacture(factureId: number): Promise<void> {
    try {
      const liste = await window.api.paiementListerParFacture(factureId);
      this.paiements.set(liste);
    } catch (erreur) {
      this.notification.erreur('Impossible de charger les paiements.');
    }
  }

  async ajouter(dto: CreerPaiementDTO): Promise<void> {
    try {
      await window.api.paiementAjouter(dto);
      await this.chargerParFacture(dto.factureId);
      this.notification.succes('Paiement enregistre.');
    } catch (erreur) {
      this.notification.erreur("L'enregistrement du paiement a echoue.");
    }
  }

  async supprimer(id: number, factureId: number): Promise<void> {
    try {
      await window.api.paiementSupprimer(id);
      await this.chargerParFacture(factureId);
      this.notification.succes('Paiement supprime.');
    } catch (erreur) {
      this.notification.erreur('La suppression a echoue.');
    }
  }
}
