/*
 * CLIENT.SERVICE.TS
 *
 * Ce service est la seule porte d'entree utilisee par les composants Angular
 * pour acceder aux donnees des clients. Il ne contient aucune logique metier,
 * il se contente d'appeler window.api (expose par preload.ts) et de renvoyer
 * le resultat.
 *
 * Chaque action declenche une notification de succes ou d'erreur via
 * NotificationService, pour que l'utilisateur sache toujours si l'operation
 * a vraiment fonctionne cote base de donnees.
 *
 * Il est fourni en singleton via providedIn: 'root', donc une seule instance
 * est partagee dans toute l'application.
 */

import { Injectable, inject, signal } from '@angular/core';
import type { Client, CreerClientDTO, ModifierClientDTO } from '../../../../../commun/modeles';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private notification = inject(NotificationService);

  clients = signal<Client[]>([]);

  async charger(): Promise<void> {
    try {
      const liste = await window.api.clientLister();
      this.clients.set(liste);
    } catch (erreur) {
      this.notification.erreur('Impossible de charger les clients.');
    }
  }

  async creer(dto: CreerClientDTO): Promise<void> {
    try {
      await window.api.clientCreer(dto);
      await this.charger();
      this.notification.succes('Client cree avec succes.');
    } catch (erreur) {
      this.notification.erreur('La creation du client a echoue.');
    }
  }

  async modifier(id: number, dto: ModifierClientDTO): Promise<void> {
    try {
      await window.api.clientModifier(id, dto);
      await this.charger();
      this.notification.succes('Client modifie avec succes.');
    } catch (erreur) {
      this.notification.erreur('La modification du client a echoue.');
    }
  }

  async supprimer(id: number): Promise<void> {
    try {
      await window.api.clientSupprimer(id);
      await this.charger();
      this.notification.succes('Client supprime.');
    } catch (erreur) {
      this.notification.erreur('La suppression a echoue (le client a peut-etre des factures liees).');
    }
  }
}
