# Facturation App

Application de bureau pour la gestion de facturation, destinee aux
independants et petites entreprises.

Construite avec **Electron** (application de bureau), **Angular** (interface)
et **Prisma + SQLite** (base de donnees locale, sans cloud).

---

## 1. A quoi sert cette application

L'application permet de :

- **Gerer des clients** (nom, email, adresse) : creer, modifier, supprimer
- **Gerer un catalogue de produits/services**, avec un prix unitaire, et les
  classer par **categories** (un produit peut appartenir a plusieurs
  categories)
- **Creer des factures** pour un client, avec plusieurs lignes (produit +
  quantite), et suivre leur **statut** (brouillon, envoyee, payee, en retard)
- **Enregistrer des paiements** sur une facture
- **Consulter un historique** de toutes les actions effectuees dans
  l'application (qui a ete cree, modifie ou supprime, et quand)
- **Visualiser un dashboard** avec le chiffre d'affaires du mois, le nombre
  de factures impayees, et un graphique du nombre de factures par statut

Toutes les donnees sont stockees **localement** sur l'ordinateur, dans un
fichier de base de donnees SQLite. Aucune connexion internet n'est requise
pour utiliser l'application une fois installee.

---

## 2. Architecture du projet (pour comprendre la structure)

```
facturation-app/
├── commun/              Types et interfaces partages entre le frontend et le backend
├── source/               Processus principal Electron (backend, acces a la base de donnees)
│   └── repo/             Un fichier par table de la base de donnees
├── prisma/               Schema de la base de donnees et fichier de migration
└── renderer/app/         Application Angular (interface utilisateur)
```

- **Electron** affiche une fenetre de bureau qui charge l'interface Angular
- **Angular** communique avec Electron via une API securisee (`window.api`),
  jamais directement avec la base de donnees
- **Prisma** est l'outil qui traduit le code TypeScript en requetes SQL vers
  la base **SQLite** (un simple fichier `.db`, pas de serveur de base de
  donnees a installer)

---

## 3. Logiciels a installer avant de commencer

Voici la liste exacte des logiciels necessaires, avec les versions
recommandees. Si vous avez deja Node.js installe, passez a la section 4 pour
verifier votre version.

| Logiciel | Version recommandee | Lien de telechargement |
|---|---|---|
| Node.js | 22.x (LTS) ou plus recent | https://nodejs.org |
| npm | fourni avec Node.js (10.x ou plus recent) | inclus avec Node.js |
| Git | une version recente | https://git-scm.com |
| Visual Studio Code (optionnel, pour ouvrir le code) | une version recente | https://code.visualstudio.com |

### Installation de Node.js (qui inclut npm)

1. Allez sur https://nodejs.org
2. Telechargez la version **LTS** (recommandee pour la plupart des
   utilisateurs)
3. Lancez l'installeur et suivez les etapes par defaut
4. Redemarrez votre ordinateur si l'installeur le demande

---

## 4. Verifier que tout est bien installe

Ouvrez un terminal (sur Windows : **PowerShell**, accessible via le menu
Demarrer en tapant "PowerShell"), puis tapez ces commandes une par une :

```powershell
node -v
```
Doit afficher une version comme `v22.x.x` ou plus recente.

```powershell
npm -v
```
Doit afficher une version comme `10.x.x` ou plus recente.

```powershell
git --version
```
Doit afficher un numero de version.

Si une de ces commandes affiche une erreur du type "commande non reconnue",
le logiciel correspondant n'est pas installe correctement : recommencez
l'installation de la section 3.

---

## 5. Recuperer le projet

Si vous avez recu le projet sous forme de dossier ou de fichier `.zip`,
dezippez-le et passez directement a la section 6.

Si vous recuperez le projet depuis GitHub, ouvrez un terminal a l'endroit ou
vous voulez installer le projet, puis tapez :

```powershell
git clone https://github.com/Jikllmp/AppElectronPetitErm.git
cd AppElectronPetitErm
```

---

## 6. Installation des dependances

Toutes les commandes suivantes doivent etre lancees **depuis la racine du
projet** (le dossier qui contient le fichier `package.json` principal).

### 6.1. Dependances du backend (Electron + Prisma)

```powershell
npm install
```

### 6.2. Dependances du frontend (Angular)

```powershell
cd renderer/app
npm install
cd ../..
```

> Cette etape peut prendre plusieurs minutes, c'est normal.

---

## 7. Initialiser la base de donnees

Ces commandes creent le fichier de base de donnees et y ajoutent quelques
donnees d'exemple (clients, produits, factures).

```powershell
npx prisma generate
npx prisma migrate dev --name init
```

> La commande `migrate dev` remplit automatiquement la base avec des
> donnees de test la premiere fois. Vous n'avez rien d'autre a faire.

---

## 8. Lancer l'application

Une seule commande, depuis la racine du projet :

```powershell
npm run start
```

Cette commande va :
1. Compiler le code du backend (TypeScript vers JavaScript)
2. Compiler l'interface Angular
3. Ouvrir la fenetre de l'application

La premiere fois, cette etape peut prendre une minute ou deux. Les fois
suivantes seront plus rapides.

Une fenetre nommee **"Facturation"** doit s'ouvrir, avec un menu de
navigation a gauche (Dashboard, Clients, Produits, Factures, Historique).

---

## 9. Problemes frequents

### "npm n'est pas reconnu comme commande"
Node.js n'est pas installe ou pas redemarre apres l'installation.
Reinstallez Node.js (section 3) et redemarrez le terminal.

### Erreur `ERESOLVE` lors de `npm install` dans `renderer/app`
Cela signifie generalement une incompatibilite de version de TypeScript.
Verifiez que `renderer/app/package.json` contient bien :
```
"typescript": "~6.0.0"
```
dans la section `devDependencies`, puis relancez `npm install`.

### La fenetre s'ouvre mais reste blanche, ou affiche des erreurs rouges
Ouvrez les outils de developpement dans la fenetre (raccourci
`Ctrl+Shift+I`), onglet **Console**, pour voir le message d'erreur exact.

### Message "The table ... does not exist in the current database"
La base de donnees n'a pas ete initialisee correctement. Relancez :
```powershell
npx prisma migrate dev --name init
```

### Recommencer entierement avec une base de donnees vide
```powershell
Remove-Item prisma\facturation.db
npx prisma migrate dev --name init
```

---

## 10. Commandes utiles (recapitulatif)

| Commande | Effet |
|---|---|
| `npm install` | Installe les dependances du backend |
| `cd renderer/app && npm install` | Installe les dependances du frontend |
| `npx prisma generate` | Genere le client Prisma a partir du schema |
| `npx prisma migrate dev --name init` | Cree/met a jour la base de donnees |
| `npm run db:seed` | Reinjecte des donnees de test (a utiliser seulement si la base est vide) |
| `npm run start` | Compile et lance l'application complete |
| `npx prisma studio` | Ouvre une interface web pour consulter/modifier la base de donnees directement |

---

## 11. Technologies utilisees

- **Electron** : permet de transformer une application web en application de
  bureau (Windows, macOS, Linux)
- **Angular** (composants standalone, signals, formulaires reactifs,
  routage) : construit l'interface utilisateur
- **Prisma** : ORM qui genere automatiquement les requetes SQL a partir
  d'un schema de base de donnees ecrit en TypeScript
- **SQLite** : base de donnees stockee dans un simple fichier local, sans
  serveur a installer ni connexion internet requise
- **TypeScript** : utilise partout (backend et frontend) pour detecter les
  erreurs avant l'execution du programme
