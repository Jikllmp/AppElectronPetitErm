/*
 * MAIN.TS
 *
 * Ce fichier est le point d'entree du processus principal Electron.
 * Il fait 3 choses :
 *
 * 1. Configure l'URL de la base de donnees et cree la fenetre de l'application,
 *    en chargeant le build Angular via loadFile (jamais loadURL sur le port 4200).
 *
 * 2. Declare tous les handlers IPC (ipcMain.handle) : chaque handler recoit
 *    un message envoye par preload.ts, appelle la fonction correspondante
 *    dans un fichier .data.ts (jamais de requete Prisma ici directement),
 *    enregistre l'action dans l'historique si besoin, et renvoie le resultat.
 *
 * 3. Gere le cycle de vie de l'application (fermeture de la fenetre,
 *    fermeture propre de la connexion a la base de donnees).
 */

import path from 'path';
import { app, BrowserWindow, ipcMain } from 'electron';

process.env['DATABASE_URL'] = 'file:' + path.join(__dirname, '..', '..', 'prisma', 'facturation.db');

import * as clientsData from './repo/clients.data.js';
import * as produitsData from './repo/produits.data.js';
import * as categoriesData from './repo/categories.data.js';
import * as facturesData from './repo/factures.data.js';
import * as paiementsData from './repo/paiements.data.js';
import * as historiqueData from './repo/historique.data.js';
import { closeDb } from './repo/prisma.client.js';
import type {
  CreerClientDTO,
  ModifierClientDTO,
  CreerProduitDTO,
  ModifierProduitDTO,
  CreerCategorieDTO,
  ModifierCategorieDTO,
  LierProduitCategorieDTO,
  CreerFactureDTO,
  ModifierStatutFactureDTO,
  CreerPaiementDTO,
} from '../commun/modeles.js';

function creerFenetre(): void {
  const fenetre = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'Facturation',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const indexHtml = path.join(__dirname, '..', '..', 'renderer', 'app', 'dist', 'app', 'browser', 'index.html');
  fenetre.loadFile(indexHtml);
}

app.whenReady().then(() => {
  creerFenetre();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) creerFenetre();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('before-quit', () => {
  closeDb().catch(console.error);
});

function gererErreur(erreur: unknown): never {
  throw new Error(erreur instanceof Error ? erreur.message : 'Erreur serveur.');
}

function tracer(action: 'CREATION' | 'MODIFICATION' | 'SUPPRESSION', entite: string, entiteId: number, details?: string): void {
  historiqueData.enregistrerAction({ action, entite, entiteId, details }).catch(console.error);
}

ipcMain.handle('client:lister', async () => {
  try {
    return await clientsData.listerClients();
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('client:par-id', async (_evt, id: number) => {
  try {
    return await clientsData.clientParId(id);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('client:creer', async (_evt, dto: CreerClientDTO) => {
  try {
    const client = await clientsData.creerClient(dto);
    tracer('CREATION', 'Client', client.id, `Client "${client.nom}" cree`);
    return client;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('client:modifier', async (_evt, id: number, dto: ModifierClientDTO) => {
  try {
    const client = await clientsData.modifierClient(id, dto);
    tracer('MODIFICATION', 'Client', client.id, `Client "${client.nom}" modifie`);
    return client;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('client:supprimer', async (_evt, id: number) => {
  try {
    const resultat = await clientsData.supprimerClient(id);
    tracer('SUPPRESSION', 'Client', id, 'Client supprime');
    return resultat;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit:lister', async () => {
  try {
    return await produitsData.listerProduits();
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit:par-id', async (_evt, id: number) => {
  try {
    return await produitsData.produitParId(id);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit:creer', async (_evt, dto: CreerProduitDTO) => {
  try {
    const produit = await produitsData.creerProduit(dto);
    tracer('CREATION', 'Produit', produit.id, `Produit "${produit.nom}" cree`);
    return produit;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit:modifier', async (_evt, id: number, dto: ModifierProduitDTO) => {
  try {
    const produit = await produitsData.modifierProduit(id, dto);
    tracer('MODIFICATION', 'Produit', produit.id, `Produit "${produit.nom}" modifie`);
    return produit;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit:supprimer', async (_evt, id: number) => {
  try {
    const resultat = await produitsData.supprimerProduit(id);
    tracer('SUPPRESSION', 'Produit', id, 'Produit supprime');
    return resultat;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('categorie:lister', async () => {
  try {
    return await categoriesData.listerCategories();
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('categorie:creer', async (_evt, dto: CreerCategorieDTO) => {
  try {
    const categorie = await categoriesData.creerCategorie(dto);
    tracer('CREATION', 'Categorie', categorie.id, `Categorie "${categorie.nom}" creee`);
    return categorie;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('categorie:modifier', async (_evt, id: number, dto: ModifierCategorieDTO) => {
  try {
    const categorie = await categoriesData.modifierCategorie(id, dto);
    tracer('MODIFICATION', 'Categorie', categorie.id, `Categorie "${categorie.nom}" modifiee`);
    return categorie;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('categorie:supprimer', async (_evt, id: number) => {
  try {
    const resultat = await categoriesData.supprimerCategorie(id);
    tracer('SUPPRESSION', 'Categorie', id, 'Categorie supprimee');
    return resultat;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit-categorie:lier', async (_evt, dto: LierProduitCategorieDTO) => {
  try {
    return await categoriesData.lierProduitCategorie(dto);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('produit-categorie:delier', async (_evt, dto: LierProduitCategorieDTO) => {
  try {
    return await categoriesData.delierProduitCategorie(dto);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:lister', async () => {
  try {
    return await facturesData.listerFactures();
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:par-id', async (_evt, id: number) => {
  try {
    return await facturesData.factureParId(id);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:creer', async (_evt, dto: CreerFactureDTO) => {
  try {
    const facture = await facturesData.creerFacture(dto);
    tracer('CREATION', 'Facture', facture.id, `Facture "${facture.numero}" creee`);
    return facture;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:changer-statut', async (_evt, dto: ModifierStatutFactureDTO) => {
  try {
    const facture = await facturesData.changerStatutFacture(dto.factureId, dto.statut);
    tracer('MODIFICATION', 'Facture', facture.id, `Statut change en ${dto.statut}`);
    return facture;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:supprimer', async (_evt, id: number) => {
  try {
    const resultat = await facturesData.supprimerFacture(id);
    tracer('SUPPRESSION', 'Facture', id, 'Facture supprimee');
    return resultat;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:calculer-total', async (_evt, factureId: number) => {
  try {
    return await facturesData.calculerTotalFacture(factureId);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('facture:impayees', async () => {
  try {
    return await facturesData.facturesImpayees();
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('paiement:lister-par-facture', async (_evt, factureId: number) => {
  try {
    return await paiementsData.listerPaiementsParFacture(factureId);
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('paiement:ajouter', async (_evt, dto: CreerPaiementDTO) => {
  try {
    const paiement = await paiementsData.ajouterPaiement(dto);
    tracer('CREATION', 'Paiement', paiement.id, `Paiement de ${paiement.montant} EUR enregistre`);
    return paiement;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('paiement:supprimer', async (_evt, id: number) => {
  try {
    const resultat = await paiementsData.supprimerPaiement(id);
    tracer('SUPPRESSION', 'Paiement', id, 'Paiement supprime');
    return resultat;
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('historique:lister', async () => {
  try {
    return await historiqueData.listerHistorique();
  } catch (erreur) {
    gererErreur(erreur);
  }
});

ipcMain.handle('dashboard:statistiques', async () => {
  try {
    const [chiffreAffairesMois, nombreFacturesImpayees, nombreClients, nombreProduits] = await Promise.all([
      facturesData.chiffreAffairesMoisEnCours(),
      facturesData.compterFacturesImpayees(),
      clientsData.compterClients(),
      produitsData.compterProduits(),
    ]);
    return { chiffreAffairesMois, nombreFacturesImpayees, nombreClients, nombreProduits };
  } catch (erreur) {
    gererErreur(erreur);
  }
});
