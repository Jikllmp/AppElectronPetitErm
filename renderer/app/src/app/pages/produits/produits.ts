/*
 * PRODUITS.TS
 *
 * Page de gestion des produits. Demontre en plus de clients.ts :
 * - la relation N:M avec les categories (un produit peut avoir plusieurs
 *   categories, gere via des cases a cocher)
 */

import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProduitService } from '../../services/produit.service';
import { CategorieService } from '../../services/categorie.service';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './produits.html',
  styleUrl: './produits.css',
})
export class ProduitsComponent {
  produitService = inject(ProduitService);
  categorieService = inject(CategorieService);
  formBuilder = inject(FormBuilder);

  formulaire = this.formBuilder.group({
    nom: ['', Validators.required],
    prixUnitaire: [0, Validators.required],
  });

  formulaireCategorie = this.formBuilder.group({
    nom: ['', Validators.required],
  });

  constructor() {
    this.produitService.charger();
    this.categorieService.charger();
  }

  estLiee(produit: any, categorieId: number): boolean {
    return produit.categories?.some((c: any) => c.categorieId === categorieId) ?? false;
  }

  async basculerCategorie(produitId: number, categorieId: number, evenement: Event): Promise<void> {
    const coche = (evenement.target as HTMLInputElement).checked;
    if (coche) {
      await this.produitService.lierCategorie({ produitId, categorieId });
    } else {
      await this.produitService.delierCategorie({ produitId, categorieId });
    }
  }

  async ajouter(): Promise<void> {
    const valeurs = this.formulaire.getRawValue();
    await this.produitService.creer({
      nom: valeurs.nom ?? '',
      prixUnitaire: valeurs.prixUnitaire ?? 0,
    });
    this.formulaire.reset({ nom: '', prixUnitaire: 0 });
  }

  async ajouterCategorie(): Promise<void> {
    const valeurs = this.formulaireCategorie.getRawValue();
    await this.categorieService.creer({ nom: valeurs.nom ?? '' });
    this.formulaireCategorie.reset({ nom: '' });
  }

  async supprimer(id: number): Promise<void> {
    await this.produitService.supprimer(id);
  }
}
