/*
 * APP.CONFIG.TS
 *
 * Configuration racine de l'application Angular standalone. Enregistre
 * le routeur via provideRouter(routes), ce qui rend <router-outlet> et
 * routerLink fonctionnels dans toute l'application.
 *
 * Ce fichier remplace le AppModule classique des anciennes versions
 * d'Angular, qui n'est pas utilise puisque tous les composants sont
 * standalone.
 */

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)],
};
