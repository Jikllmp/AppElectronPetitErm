/*
 * SEED.TS
 *
 * Script qui remplit la base de donnees avec des donnees de test :
 * quelques clients, produits, categories, et une facture d'exemple.
 * Se lance avec : npx tsx prisma/seed.ts
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const client1 = await prisma.client.create({
    data: { nom: 'Dupont SARL', email: 'contact@dupont.fr', adresse: '12 rue de la Paix, Paris' },
  });

  const client2 = await prisma.client.create({
    data: { nom: 'Martin Consulting', email: 'martin@consulting.be', adresse: 'Avenue Louise 200, Bruxelles' },
  });

  const categorieService = await prisma.categorie.create({ data: { nom: 'Service' } });
  const categorieMateriel = await prisma.categorie.create({ data: { nom: 'Materiel' } });

  const produit1 = await prisma.produit.create({
    data: {
      nom: 'Heure de developpement',
      prixUnitaire: 65,
      categories: { create: [{ categorieId: categorieService.id }] },
    },
  });

  const produit2 = await prisma.produit.create({
    data: {
      nom: 'Ordinateur portable',
      prixUnitaire: 899,
      categories: { create: [{ categorieId: categorieMateriel.id }] },
    },
  });

  await prisma.facture.create({
    data: {
      numero: 'F-DEMO-001',
      clientId: client1.id,
      dateEcheance: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      statut: 'ENVOYEE',
      lignes: {
        create: [
          { produitId: produit1.id, quantite: 10, prixUnitaire: produit1.prixUnitaire },
          { produitId: produit2.id, quantite: 1, prixUnitaire: produit2.prixUnitaire },
        ],
      },
    },
  });

  await prisma.facture.create({
    data: {
      numero: 'F-DEMO-002',
      clientId: client2.id,
      dateEcheance: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      statut: 'PAYEE',
      lignes: {
        create: [{ produitId: produit1.id, quantite: 5, prixUnitaire: produit1.prixUnitaire }],
      },
    },
  });

  console.log('Base remplie avec des donnees de test.');
}

main()
  .catch((erreur) => {
    console.error(erreur);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
