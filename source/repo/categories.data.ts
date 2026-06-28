/*
 * CATEGORIES.DATA.TS
 *
 * Ce fichier regroupe les fonctions liees a la table Categorie, ainsi que
 * la gestion de la table de jonction ProduitCategorie qui represente la
 * relation N:M entre Produit et Categorie.
 */

import { prisma } from './prisma.client.js';
import type {
  CreerCategorieDTO,
  ModifierCategorieDTO,
  LierProduitCategorieDTO,
} from '../../commun/modeles.js';

export async function listerCategories() {
  return prisma.categorie.findMany({
    orderBy: { nom: 'asc' },
  });
}

export async function creerCategorie(dto: CreerCategorieDTO) {
  return prisma.categorie.create({
    data: dto,
  });
}

export async function modifierCategorie(id: number, dto: ModifierCategorieDTO) {
  return prisma.categorie.update({
    where: { id },
    data: dto,
  });
}

export async function supprimerCategorie(id: number) {
  return prisma.categorie.delete({
    where: { id },
  });
}

export async function lierProduitCategorie(dto: LierProduitCategorieDTO) {
  return prisma.produitCategorie.create({
    data: {
      produitId: dto.produitId,
      categorieId: dto.categorieId,
    },
  });
}

export async function delierProduitCategorie(dto: LierProduitCategorieDTO) {
  return prisma.produitCategorie.delete({
    where: {
      produitId_categorieId: {
        produitId: dto.produitId,
        categorieId: dto.categorieId,
      },
    },
  });
}