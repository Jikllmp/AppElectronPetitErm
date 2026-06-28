/*
 * MODELES.TS
 *
 * Ce fichier contient toutes les interfaces TypeScript utilisees dans le projet.
 * Elles representent les memes donnees que les tables definies dans prisma/schema.prisma.
 *
 * Il est importe a la fois cote main process (source/main.ts, source/repo/*.data.ts)
 * et cote renderer Angular (services), pour que les deux parties du projet
 * utilisent exactement les memes types de donnees.
 *
 * On retrouve pour chaque entite :
 * - une interface principale (ex: Client) qui represente la ligne complete en base
 * - des DTO (Data Transfer Object) qui representent les donnees envoyees
 *   lors d'une creation ou d'une modification (sans id, sans champs auto-generes)
 */

export type StatutFacture = 'BROUILLON' | 'ENVOYEE' | 'PAYEE' | 'EN_RETARD';

export type TypeAction = 'CREATION' | 'MODIFICATION' | 'SUPPRESSION';

export interface Client {
  id: number;
  nom: string;
  email: string | null;
  adresse: string | null;
  creeLe: Date;
}

export interface CreerClientDTO {
  nom: string;
  email?: string;
  adresse?: string;
}

export interface ModifierClientDTO {
  nom?: string;
  email?: string;
  adresse?: string;
}

export interface Produit {
  id: number;
  nom: string;
  prixUnitaire: number;
  creeLe: Date;
}

export interface CreerProduitDTO {
  nom: string;
  prixUnitaire: number;
}

export interface ModifierProduitDTO {
  nom?: string;
  prixUnitaire?: number;
}

export interface Categorie {
  id: number;
  nom: string;
}

export interface CreerCategorieDTO {
  nom: string;
}

export interface ModifierCategorieDTO {
  nom?: string;
}

export interface LierProduitCategorieDTO {
  produitId: number;
  categorieId: number;
}

export interface Facture {
  id: number;
  numero: string;
  clientId: number;
  dateCreation: Date;
  dateEcheance: Date;
  statut: StatutFacture;
}

export interface FactureDetail extends Facture {
  client: Client;
  lignes: LigneFacture[];
  paiements: Paiement[];
}

export interface LigneFactureDTO {
  produitId: number;
  quantite: number;
}

export interface CreerFactureDTO {
  clientId: number;
  dateEcheance: string;
  lignes: LigneFactureDTO[];
}

export interface ModifierStatutFactureDTO {
  factureId: number;
  statut: StatutFacture;
}

export interface LigneFacture {
  id: number;
  factureId: number;
  produitId: number;
  quantite: number;
  prixUnitaire: number;
}

export interface Paiement {
  id: number;
  factureId: number;
  montant: number;
  date: Date;
  mode: string;
}

export interface CreerPaiementDTO {
  factureId: number;
  montant: number;
  mode: string;
}

export interface HistoriqueAction {
  id: number;
  action: TypeAction;
  entite: string;
  entiteId: number;
  auteur: string;
  details: string | null;
  dateAction: Date;
}

export interface CreerHistoriqueDTO {
  action: TypeAction;
  entite: string;
  entiteId: number;
  details?: string;
}

export interface StatistiquesDashboard {
  chiffreAffairesMois: number;
  nombreFacturesImpayees: number;
  nombreClients: number;
  nombreProduits: number;
}