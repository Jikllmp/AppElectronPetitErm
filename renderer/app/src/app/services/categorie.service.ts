/*
 * CATEGORIE.SERVICE.TS
 *
 * Gere les categories de produit, utilisees dans la page produits
 * pour demontrer la relation N:M (Produit <-> Categorie).
 */

import { Injectable, inject, signal } from '@angular/core';
import type { Categorie, CreerCategorieDTO } from '../../../../../commun/modeles';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class CategorieService {
  private notification = inject(NotificationService);

  categories = signal<Categorie[]>([]);

  async charger(): Promise<void> {
    try {
      const liste = await window.api.categorieLister();
      this.categories.set(liste);
    } catch (erreur) {
      this.notification.erreur('Impossible de charger les categories.');
    }
  }

  async creer(dto: CreerCategorieDTO): Promise<void> {
    try {
      await window.api.categorieCreer(dto);
      await this.charger();
      this.notification.succes('Categorie creee avec succes.');
    } catch (erreur) {
      this.notification.erreur('La creation de la categorie a echoue.');
    }
  }

  async supprimer(id: number): Promise<void> {
    try {
      await window.api.categorieSupprimer(id);
      await this.charger();
      this.notification.succes('Categorie supprimee.');
    } catch (erreur) {
      this.notification.erreur('La suppression a echoue.');
    }
  }
}
