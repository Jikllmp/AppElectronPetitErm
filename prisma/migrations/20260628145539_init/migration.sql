-- CreateTable
CREATE TABLE "clients" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "email" TEXT,
    "adresse" TEXT,
    "cree_le" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "produits" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL,
    "prix_unitaire" REAL NOT NULL,
    "cree_le" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "categories" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nom" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "produit_categorie" (
    "produit_id" INTEGER NOT NULL,
    "categorie_id" INTEGER NOT NULL,

    PRIMARY KEY ("produit_id", "categorie_id"),
    CONSTRAINT "produit_categorie_produit_id_fkey" FOREIGN KEY ("produit_id") REFERENCES "produits" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "produit_categorie_categorie_id_fkey" FOREIGN KEY ("categorie_id") REFERENCES "categories" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "factures" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "numero" TEXT NOT NULL,
    "client_id" INTEGER NOT NULL,
    "date_creation" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "date_echeance" DATETIME NOT NULL,
    "statut" TEXT NOT NULL DEFAULT 'BROUILLON',
    CONSTRAINT "factures_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "lignes_facture" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "facture_id" INTEGER NOT NULL,
    "produit_id" INTEGER NOT NULL,
    "quantite" INTEGER NOT NULL,
    "prix_unitaire" REAL NOT NULL,
    CONSTRAINT "lignes_facture_facture_id_fkey" FOREIGN KEY ("facture_id") REFERENCES "factures" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "lignes_facture_produit_id_fkey" FOREIGN KEY ("produit_id") REFERENCES "produits" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "paiements" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "facture_id" INTEGER NOT NULL,
    "montant" REAL NOT NULL,
    "date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mode" TEXT NOT NULL,
    CONSTRAINT "paiements_facture_id_fkey" FOREIGN KEY ("facture_id") REFERENCES "factures" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "historique_actions" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "action" TEXT NOT NULL,
    "entite" TEXT NOT NULL,
    "entite_id" INTEGER NOT NULL,
    "auteur" TEXT NOT NULL DEFAULT 'Utilisateur',
    "details" TEXT,
    "date_action" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "categories_nom_key" ON "categories"("nom");

-- CreateIndex
CREATE UNIQUE INDEX "factures_numero_key" ON "factures"("numero");
