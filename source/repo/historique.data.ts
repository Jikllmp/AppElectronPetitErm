/*
 * HISTORIQUE.DATA.TS
 *
 * Ce fichier regroupe les fonctions liees a la table HistoriqueAction.
 * Cette table sert de journal : elle garde une trace de chaque action
 * (creation, modification, suppression) faite sur les autres entites.
 */

import { prisma } from './prisma.client.js';
import type { CreerHistoriqueDTO } from '../../commun/modeles.js';

export async function listerHistorique() {
  return prisma.historiqueAction.findMany({
    orderBy: { dateAction: 'desc' },
  });
}

export async function enregistrerAction(dto: CreerHistoriqueDTO) {
  return prisma.historiqueAction.create({
    data: dto,
  });
}

export async function compterActionsAujourdhui(): Promise<number> {
  const debutJour = new Date();
  debutJour.setHours(0, 0, 0, 0);

  return prisma.historiqueAction.count({
    where: { dateAction: { gte: debutJour } },
  });
}