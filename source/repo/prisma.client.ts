/*
 * PRISMA.CLIENT.TS
 *
 * Ce fichier cree une seule instance de PrismaClient pour toute l'application.
 * Tous les fichiers .data.ts importent cette instance plutot que de creer
 * chacun leur propre connexion, pour eviter d'ouvrir plusieurs connexions
 * inutiles vers la base SQLite.
 *
 * La fonction closeDb() est appelee dans source/main.ts quand l'application
 * se ferme, pour fermer proprement la connexion a la base.
 */

import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

export async function closeDb(): Promise<void> {
  await prisma.$disconnect();
}