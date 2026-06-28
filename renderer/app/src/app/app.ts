/*
 * APP.TS
 *
 * Composant racine de l'application. Affiche la barre de navigation
 * laterale (avec routerLink vers chaque page), le router-outlet ou
 * s'affichent les pages selon la route active, et la liste des
 * notifications de succes/erreur (NotificationService) en superposition.
 */

import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  notification = inject(NotificationService);
}
