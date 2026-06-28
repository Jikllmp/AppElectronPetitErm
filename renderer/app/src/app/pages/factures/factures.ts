/*
 * FACTURES.TS
 *
 * Page de gestion des factures. Demontre en plus des autres pages :
 * - un FormArray pour ajouter dynamiquement des lignes de facture
 * - computed() pour calculer le total de la facture en cours de saisie,
 *   recalcule automatiquement quand les lignes changent
 * - le changement de statut d'une facture (enum StatutFacture)
 */

import { Component, computed, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { FactureService } from '../../services/facture.service';
import { ProduitService } from '../../services/produit.service';
import { ClientService } from '../../services/client.service';
import type { StatutFacture } from '../../../../../../commun/modeles';

@Component({
  selector: 'app-factures',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './factures.html',
  styleUrl: './factures.css',
})
export class FacturesComponent {
  factureService = inject(FactureService);
  produitService = inject(ProduitService);
  clientService = inject(ClientService);
  formBuilder = inject(FormBuilder);

  formulaire = this.formBuilder.group({
    clientId: [null as number | null, Validators.required],
    dateEcheance: ['', Validators.required],
    lignes: this.formBuilder.array([]),
  });

  totalEstime = computed(() => {
    const produits = this.produitService.produits();
    const lignes = this.lignesFormArray.value as { produitId: number; quantite: number }[];

    return lignes.reduce((total, ligne) => {
      const produit = produits.find((p) => p.id === Number(ligne.produitId));
      const prix = produit?.prixUnitaire ?? 0;
      return total + prix * (ligne.quantite ?? 0);
    }, 0);
  });

  get lignesFormArray(): FormArray {
    return this.formulaire.get('lignes') as FormArray;
  }

  constructor() {
    this.factureService.charger();
    this.produitService.charger();
    this.clientService.charger();
  }

  ajouterLigne(): void {
    this.lignesFormArray.push(
      this.formBuilder.group({
        produitId: [null, Validators.required],
        quantite: [1, Validators.required],
      })
    );
  }

  retirerLigne(index: number): void {
    this.lignesFormArray.removeAt(index);
  }

  async creerFacture(): Promise<void> {
    const valeurs = this.formulaire.getRawValue();
    await this.factureService.creer({
      clientId: Number(valeurs.clientId),
      dateEcheance: valeurs.dateEcheance ?? '',
      lignes: (valeurs.lignes as any[]).map((l) => ({
        produitId: Number(l.produitId),
        quantite: Number(l.quantite),
      })),
    });

    this.formulaire.reset({ clientId: null, dateEcheance: '' });
    this.lignesFormArray.clear();
  }

  async changerStatut(factureId: number, statut: StatutFacture): Promise<void> {
    await this.factureService.changerStatut({ factureId, statut });
  }

  async supprimer(id: number): Promise<void> {
    await this.factureService.supprimer(id);
  }

  classeEtiquette(statut: string): string {
    switch (statut) {
      case 'PAYEE': return 'etiquette-payee';
      case 'ENVOYEE': return 'etiquette-envoyee';
      case 'EN_RETARD': return 'etiquette-retard';
      default: return 'etiquette-brouillon';
    }
  }
}
