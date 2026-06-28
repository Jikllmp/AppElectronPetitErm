/*
 * PAIEMENTS.DATA.TS
 *
 * Ce fichier regroupe les fonctions liees a la table Paiement.
 * Un paiement est toujours rattache a une facture (factureId).
 */

import { prisma } from './prisma.client.js';
import type { CreerPaiementDTO } from '../../commun/modeles.js';

export async function listerPaiementsParFacture(factureId: number) {
  return prisma.paiement.findMany({
    where: { factureId },
    orderBy: { date: 'desc' },
  });
}

export async function ajouterPaiement(dto: CreerPaiementDTO) {
  return prisma.paiement.create({
    data: dto,
  });
}

export async function supprimerPaiement(id: number) {
  return prisma.paiement.delete({
    where: { id },
  });
}