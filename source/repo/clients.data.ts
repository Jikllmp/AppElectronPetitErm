/*
 * CLIENTS.DATA.TS
 *
 * Ce fichier regroupe toutes les fonctions qui accedent a la table Client
 * via Prisma. C'est la seule couche du projet qui a le droit d'appeler
 * prisma.client.xxx(). Aucune requete Prisma ne doit se trouver ailleurs
 * (ni dans main.ts, ni cote Angular).
 */

import { prisma } from './prisma.client.js';
import type { CreerClientDTO, ModifierClientDTO } from '../../commun/modeles.js';

export async function listerClients() {
  return prisma.client.findMany({
    orderBy: { nom: 'asc' },
  });
}

export async function clientParId(id: number) {
  return prisma.client.findUnique({
    where: { id },
    include: { factures: true },
  });
}

export async function creerClient(dto: CreerClientDTO) {
  return prisma.client.create({
    data: dto,
  });
}

export async function modifierClient(id: number, dto: ModifierClientDTO) {
  return prisma.client.update({
    where: { id },
    data: dto,
  });
}

export async function supprimerClient(id: number) {
  return prisma.client.delete({
    where: { id },
  });
}

export async function compterClients() {
  return prisma.client.count();
}