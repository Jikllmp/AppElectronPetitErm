/*
 * NOTIFICATION.SERVICE.TS
 *
 * Service partage qui gere les messages de succes/erreur affiches a
 * l'ecran apres chaque action (creation, modification, suppression...).
 * Chaque notification disparait automatiquement apres 4 secondes.
 *
 * Utilise par tous les composants pour informer l'utilisateur du resultat
 * reel d'une action, au lieu de laisser l'interface silencieuse en cas
 * d'echec (ce qui donnait l'impression que "la base ne repond pas").
 */

import { Injectable, signal } from '@angular/core';

export interface NotificationMessage {
  id: number;
  type: 'succes' | 'erreur';
  texte: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  messages = signal<NotificationMessage[]>([]);
  private compteur = 0;

  succes(texte: string): void {
    this.ajouter('succes', texte);
  }

  erreur(texte: string): void {
    this.ajouter('erreur', texte);
  }

  private ajouter(type: 'succes' | 'erreur', texte: string): void {
    const id = ++this.compteur;
    this.messages.update((liste) => [...liste, { id, type, texte }]);

    setTimeout(() => {
      this.messages.update((liste) => liste.filter((m) => m.id !== id));
    }, 4000);
  }
}
