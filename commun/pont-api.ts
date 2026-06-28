/*
 * PONT-API.TS
 *
 * Ce fichier definit l'interface ElectronAPI : la liste complete de toutes
 * les methodes que le processus main expose au renderer Angular.
 *
 * Ce fichier est importe a la fois par source/preload.ts (qui implemente
 * cette interface avec contextBridge) et plus tard par les services Angular
 * (qui declarent le type de window.api). Ca garantit que les deux cotes
 * du projet utilisent exactement les memes noms de methodes et les memes
 * types de parametres.
 *
 * Chaque methode ici correspond a un canal IPC defini dans source/main.ts
 * (ipcMain.handle) et appele depuis source/preload.ts (ipcRenderer.invoke).
 */

import type {
  Client,
  CreerClientDTO,
  ModifierClientDTO,
  Produit,
  CreerProduitDTO,
  ModifierProduitDTO,
  Categorie,
  CreerCategorieDTO,
  ModifierCategorieDTO,
  LierProduitCategorieDTO,
  Facture,
  FactureDetail,
  CreerFactureDTO,
  ModifierStatutFactureDTO,
  Paiement,
  CreerPaiementDTO,
  HistoriqueAction,
  StatistiquesDashboard,
} from './modeles.js';

export interface ElectronAPI {
  clientLister: () => Promise<Client[]>;
  clientParId: (id: number) => Promise<Client | null>;
  clientCreer: (dto: CreerClientDTO) => Promise<Client>;
  clientModifier: (id: number, dto: ModifierClientDTO) => Promise<Client>;
  clientSupprimer: (id: number) => Promise<void>;

  produitLister: () => Promise<Produit[]>;
  produitParId: (id: number) => Promise<Produit | null>;
  produitCreer: (dto: CreerProduitDTO) => Promise<Produit>;
  produitModifier: (id: number, dto: ModifierProduitDTO) => Promise<Produit>;
  produitSupprimer: (id: number) => Promise<void>;

  categorieLister: () => Promise<Categorie[]>;
  categorieCreer: (dto: CreerCategorieDTO) => Promise<Categorie>;
  categorieModifier: (id: number, dto: ModifierCategorieDTO) => Promise<Categorie>;
  categorieSupprimer: (id: number) => Promise<void>;
  produitCategorieLier: (dto: LierProduitCategorieDTO) => Promise<void>;
  produitCategorieDelier: (dto: LierProduitCategorieDTO) => Promise<void>;

  factureLister: () => Promise<Facture[]>;
  factureParId: (id: number) => Promise<FactureDetail | null>;
  factureCreer: (dto: CreerFactureDTO) => Promise<Facture>;
  factureChangerStatut: (dto: ModifierStatutFactureDTO) => Promise<Facture>;
  factureSupprimer: (id: number) => Promise<void>;
  factureCalculerTotal: (factureId: number) => Promise<number>;
  facturesImpayees: () => Promise<Facture[]>;

  paiementListerParFacture: (factureId: number) => Promise<Paiement[]>;
  paiementAjouter: (dto: CreerPaiementDTO) => Promise<Paiement>;
  paiementSupprimer: (id: number) => Promise<void>;

  historiqueLister: () => Promise<HistoriqueAction[]>;

  dashboardStatistiques: () => Promise<StatistiquesDashboard>;
}