/*
 * FACTURES.DATA.TS
 *
 * Ce fichier regroupe les fonctions liees a la table Facture, ainsi que
 * la creation des lignes de facture associees (table LigneFacture).
 * Il contient aussi les fonctions d'agregation utilisees pour le dashboard
 * (chiffre d'affaires, nombre de factures impayees, etc).
 */

import { prisma } from './prisma.client.js';
import type { CreerFactureDTO, StatutFacture } from '../../commun/modeles.js';

export async function listerFactures() {
  return prisma.facture.findMany({
    orderBy: { dateCreation: 'desc' },
    include: { client: true },
  });
}

export async function factureParId(id: number) {
  return prisma.facture.findUnique({
    where: { id },
    include: {
      client: true,
      lignes: { include: { produit: true } },
      paiements: true,
    },
  });
}

export async function creerFacture(dto: CreerFactureDTO) {
  const produitsIds = dto.lignes.map((l) => l.produitId);
  const produits = await prisma.produit.findMany({
    where: { id: { in: produitsIds } },
  });

  const numero = `F-${Date.now()}`;

  return prisma.facture.create({
    data: {
      numero,
      clientId: dto.clientId,
      dateEcheance: new Date(dto.dateEcheance),
      statut: 'BROUILLON',
      lignes: {
        create: dto.lignes.map((ligne) => {
          const produit = produits.find((p: { id: number; prixUnitaire: number }) => p.id === ligne.produitId);
          return {
            produitId: ligne.produitId,
            quantite: ligne.quantite,
            prixUnitaire: produit?.prixUnitaire ?? 0,
          };
        }),
      },
    },
    include: { lignes: true },
  });
}

export async function changerStatutFacture(factureId: number, statut: StatutFacture) {
  return prisma.facture.update({
    where: { id: factureId },
    data: { statut },
  });
}

export async function supprimerFacture(id: number) {
  return prisma.facture.delete({
    where: { id },
  });
}

export async function calculerTotalFacture(factureId: number): Promise<number> {
  const lignes = await prisma.ligneFacture.findMany({
    where: { factureId },
  });
  return lignes.reduce((total: number, ligne: { quantite: number; prixUnitaire: number }) => total + ligne.quantite * ligne.prixUnitaire, 0);
}

export async function facturesImpayees() {
  return prisma.facture.findMany({
    where: { statut: { in: ['ENVOYEE', 'EN_RETARD'] } },
    include: { client: true },
  });
}

export async function compterFacturesImpayees() {
  return prisma.facture.count({
    where: { statut: { in: ['ENVOYEE', 'EN_RETARD'] } },
  });
}

export async function chiffreAffairesMoisEnCours(): Promise<number> {
  const debutMois = new Date();
  debutMois.setDate(1);
  debutMois.setHours(0, 0, 0, 0);

  const resultat = await prisma.paiement.aggregate({
    where: { date: { gte: debutMois } },
    _sum: { montant: true },
  });

  return resultat._sum.montant ?? 0;
}