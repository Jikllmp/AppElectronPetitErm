/*
 * MAIN.TS (renderer)
 *
 * Point d'entree de l'application Angular. Demarre le composant racine
 * App avec la configuration definie dans app.config.ts (qui enregistre
 * le routeur). C'est ce fichier que le build Angular utilise comme
 * point de depart pour generer le bundle JS final.
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig);
