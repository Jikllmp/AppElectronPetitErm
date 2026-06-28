/*
 * PRODUITS.DATA.TS
 *
 * Ce fichier regroupe toutes les fonctions qui accedent a la table Produit
 * via Prisma. Il gere aussi l'affichage des categories liees a chaque produit
 * grace a la relation N:M avec Categorie.
 */

import { prisma } from './prisma.client.js';
import type { CreerProduitDTO, ModifierProduitDTO } from '../../commun/modeles.js';

export async function listerProduits() {
  return prisma.produit.findMany({
    orderBy: { nom: 'asc' },
    include: { categories: { include: { categorie: true } } },
  });
}

export async function produitParId(id: number) {
  return prisma.produit.findUnique({
    where: { id },
    include: { categories: { include: { categorie: true } } },
  });
}

export async function creerProduit(dto: CreerProduitDTO) {
  return prisma.produit.create({
    data: dto,
  });
}

export async function modifierProduit(id: number, dto: ModifierProduitDTO) {
  return prisma.produit.update({
    where: { id },
    data: dto,
  });
}

export async function supprimerProduit(id: number) {
  return prisma.produit.delete({
    where: { id },
  });
}

export async function compterProduits() {
  return prisma.produit.count();
}