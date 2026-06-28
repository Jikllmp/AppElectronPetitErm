/*
 * PRELOAD.TS
 *
 * Ce fichier est le seul pont autorise entre le renderer Angular (qui tourne
 * dans un contexte web isole, contextIsolation: true) et le processus main
 * (qui a acces a Node.js, a Prisma, au systeme de fichiers, etc).
 *
 * Le renderer ne peut JAMAIS appeler une fonction du main process directement.
 * A la place, chaque methode ci-dessous envoie un message sur un canal IPC
 * via ipcRenderer.invoke(), et c'est source/main.ts qui ecoute ce canal
 * avec ipcMain.handle() pour executer la vraie logique.
 *
 * contextBridge.exposeInMainWorld('api', api) rend cet objet disponible
 * cote Angular via window.api, et uniquement les methodes listees ici
 * sont accessibles, rien d'autre.
 */

import { contextBridge, ipcRenderer } from 'electron';
import type { ElectronAPI } from '../commun/pont-api.js';

const api: ElectronAPI = {
  clientLister: () => ipcRenderer.invoke('client:lister'),
  clientParId: (id) => ipcRenderer.invoke('client:par-id', id),
  clientCreer: (dto) => ipcRenderer.invoke('client:creer', dto),
  clientModifier: (id, dto) => ipcRenderer.invoke('client:modifier', id, dto),
  clientSupprimer: (id) => ipcRenderer.invoke('client:supprimer', id),

  produitLister: () => ipcRenderer.invoke('produit:lister'),
  produitParId: (id) => ipcRenderer.invoke('produit:par-id', id),
  produitCreer: (dto) => ipcRenderer.invoke('produit:creer', dto),
  produitModifier: (id, dto) => ipcRenderer.invoke('produit:modifier', id, dto),
  produitSupprimer: (id) => ipcRenderer.invoke('produit:supprimer', id),

  categorieLister: () => ipcRenderer.invoke('categorie:lister'),
  categorieCreer: (dto) => ipcRenderer.invoke('categorie:creer', dto),
  categorieModifier: (id, dto) => ipcRenderer.invoke('categorie:modifier', id, dto),
  categorieSupprimer: (id) => ipcRenderer.invoke('categorie:supprimer', id),
  produitCategorieLier: (dto) => ipcRenderer.invoke('produit-categorie:lier', dto),
  produitCategorieDelier: (dto) => ipcRenderer.invoke('produit-categorie:delier', dto),

  factureLister: () => ipcRenderer.invoke('facture:lister'),
  factureParId: (id) => ipcRenderer.invoke('facture:par-id', id),
  factureCreer: (dto) => ipcRenderer.invoke('facture:creer', dto),
  factureChangerStatut: (dto) => ipcRenderer.invoke('facture:changer-statut', dto),
  factureSupprimer: (id) => ipcRenderer.invoke('facture:supprimer', id),
  factureCalculerTotal: (factureId) => ipcRenderer.invoke('facture:calculer-total', factureId),
  facturesImpayees: () => ipcRenderer.invoke('facture:impayees'),

  paiementListerParFacture: (factureId) => ipcRenderer.invoke('paiement:lister-par-facture', factureId),
  paiementAjouter: (dto) => ipcRenderer.invoke('paiement:ajouter', dto),
  paiementSupprimer: (id) => ipcRenderer.invoke('paiement:supprimer', id),

  historiqueLister: () => ipcRenderer.invoke('historique:lister'),

  dashboardStatistiques: () => ipcRenderer.invoke('dashboard:statistiques'),
};

contextBridge.exposeInMainWorld('api', api);