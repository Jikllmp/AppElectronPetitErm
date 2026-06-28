/*
 * FACTURE.SERVICE.TS
 *
 * Gere les factures : liste, detail (avec lignes et paiements inclus),
 * creation, changement de statut, et calcul du total.
 */

import { Injectable, inject, signal } from '@angular/core';
import type { Facture, FactureDetail, CreerFactureDTO, ModifierStatutFactureDTO, Client } from '../../../../../commun/modeles';
import { NotificationService } from './notification.service';

export interface FactureAvecClient extends Facture {
  client: Client;
}

@Injectable({ providedIn: 'root' })
export class FactureService {
  private notification = inject(NotificationService);

  factures = signal<FactureAvecClient[]>([]);
  factureSelectionnee = signal<FactureDetail | null>(null);

  async charger(): Promise<void> {
    try {
      const liste = await window.api.factureLister();
      this.factures.set(liste as FactureAvecClient[]);
    } catch (erreur) {
      this.notification.erreur('Impossible de charger les factures.');
    }
  }

  async chargerDetail(id: number): Promise<void> {
    try {
      const detail = await window.api.factureParId(id);
      this.factureSelectionnee.set(detail);
    } catch (erreur) {
      this.notification.erreur('Impossible de charger le detail de la facture.');
    }
  }

  async creer(dto: CreerFactureDTO): Promise<void> {
    try {
      await window.api.factureCreer(dto);
      await this.charger();
      this.notification.succes('Facture creee avec succes.');
    } catch (erreur) {
      this.notification.erreur('La creation de la facture a echoue.');
    }
  }

  async changerStatut(dto: ModifierStatutFactureDTO): Promise<void> {
    try {
      await window.api.factureChangerStatut(dto);
      await this.charger();
      if (this.factureSelectionnee()) {
        await this.chargerDetail(dto.factureId);
      }
      this.notification.succes('Statut de la facture mis a jour.');
    } catch (erreur) {
      this.notification.erreur('Le changement de statut a echoue.');
    }
  }

  async supprimer(id: number): Promise<void> {
    try {
      await window.api.factureSupprimer(id);
      await this.charger();
      this.notification.succes('Facture supprimee.');
    } catch (erreur) {
      this.notification.erreur('La suppression a echoue.');
    }
  }

  async calculerTotal(factureId: number): Promise<number> {
    return window.api.factureCalculerTotal(factureId);
  }
}
