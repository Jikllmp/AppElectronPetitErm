/*
 * PRODUIT.SERVICE.TS
 *
 * Meme pattern que client.service.ts, mais pour les produits. Gere aussi
 * le lien vers les categories (relation N:M). Chaque action notifie
 * l'utilisateur du resultat reel (succes ou erreur).
 */

import { Injectable, inject, signal } from '@angular/core';
import type { Produit, CreerProduitDTO, ModifierProduitDTO, LierProduitCategorieDTO } from '../../../../../commun/modeles';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class ProduitService {
  private notification = inject(NotificationService);

  produits = signal<Produit[]>([]);

  async charger(): Promise<void> {
    try {
      const liste = await window.api.produitLister();
      this.produits.set(liste);
    } catch (erreur) {
      this.notification.erreur('Impossible de charger les produits.');
    }
  }

  async creer(dto: CreerProduitDTO): Promise<void> {
    try {
      await window.api.produitCreer(dto);
      await this.charger();
      this.notification.succes('Produit cree avec succes.');
    } catch (erreur) {
      this.notification.erreur('La creation du produit a echoue.');
    }
  }

  async modifier(id: number, dto: ModifierProduitDTO): Promise<void> {
    try {
      await window.api.produitModifier(id, dto);
      await this.charger();
      this.notification.succes('Produit modifie avec succes.');
    } catch (erreur) {
      this.notification.erreur('La modification du produit a echoue.');
    }
  }

  async supprimer(id: number): Promise<void> {
    try {
      await window.api.produitSupprimer(id);
      await this.charger();
      this.notification.succes('Produit supprime.');
    } catch (erreur) {
      this.notification.erreur('La suppression a echoue (le produit est peut-etre utilise dans une facture).');
    }
  }

  async lierCategorie(dto: LierProduitCategorieDTO): Promise<void> {
    try {
      await window.api.produitCategorieLier(dto);
      await this.charger();
    } catch (erreur) {
      this.notification.erreur("Impossible d'associer cette categorie.");
    }
  }

  async delierCategorie(dto: LierProduitCategorieDTO): Promise<void> {
    try {
      await window.api.produitCategorieDelier(dto);
      await this.charger();
    } catch (erreur) {
      this.notification.erreur('Impossible de retirer cette categorie.');
    }
  }
}
