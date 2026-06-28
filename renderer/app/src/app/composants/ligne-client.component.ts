/*
 * LIGNE-CLIENT.COMPONENT.TS
 *
 * Petit composant standalone reutilisable qui affiche un seul client
 * dans la liste. Il recoit le client a afficher via input() (donnee
 * envoyee du parent vers l'enfant), et previent le parent quand
 * l'utilisateur clique sur modifier/supprimer via output() (evenement
 * envoye de l'enfant vers le parent).
 *
 * C'est le composant qui demontre concretement input() et output(),
 * deux notions obligatoires de la consigne.
 */

import { Component, input, output } from '@angular/core';
import type { Client } from '../../../../../commun/modeles';

@Component({
  selector: 'app-ligne-client',
  standalone: true,
  template: `
    <tr>
      <td>{{ client().nom }}</td>
      <td>{{ client().email ?? '-' }}</td>
      <td>{{ client().adresse ?? '-' }}</td>
      <td style="text-align: right;">
        <button class="bouton bouton-secondaire bouton-petit" (click)="modifierDemande.emit(client())">Modifier</button>
        <button class="bouton bouton-danger bouton-petit" (click)="supprimerDemande.emit(client().id)">Supprimer</button>
      </td>
    </tr>
  `,
})
export class LigneClientComponent {
  client = input.required<Client>();
  modifierDemande = output<Client>();
  supprimerDemande = output<number>();
}
