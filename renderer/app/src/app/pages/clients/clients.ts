/*
 * CLIENTS.TS
 *
 * Page principale de gestion des clients. Demontre :
 * - composant standalone
 * - service + inject() (injection de dependance)
 * - signal (via client.service.ts)
 * - @for pour afficher la liste, @if pour le mode edition
 * - formulaire reactif (ReactiveFormsModule) pour creer/modifier un client
 * - utilisation du sous-composant ligne-client avec input()/output()
 */

import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ClientService } from '../../services/client.service';
import { LigneClientComponent } from '../../composants/ligne-client.component';
import type { Client } from '../../../../../../commun/modeles';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [ReactiveFormsModule, LigneClientComponent],
  templateUrl: './clients.html',
  styleUrl: './clients.css',
})
export class ClientsComponent {
  clientService = inject(ClientService);
  formBuilder = inject(FormBuilder);

  clientEnEdition = signal<Client | null>(null);

  formulaire = this.formBuilder.group({
    nom: ['', Validators.required],
    email: [''],
    adresse: [''],
  });

  constructor() {
    this.clientService.charger();
  }

  commencerEdition(client: Client): void {
    this.clientEnEdition.set(client);
    this.formulaire.setValue({
      nom: client.nom,
      email: client.email ?? '',
      adresse: client.adresse ?? '',
    });
  }

  annulerEdition(): void {
    this.clientEnEdition.set(null);
    this.formulaire.reset();
  }

  async valider(): Promise<void> {
    const valeurs = this.formulaire.getRawValue();
    const dto = {
      nom: valeurs.nom ?? '',
      email: valeurs.email || undefined,
      adresse: valeurs.adresse || undefined,
    };

    const enEdition = this.clientEnEdition();
    if (enEdition) {
      await this.clientService.modifier(enEdition.id, dto);
    } else {
      await this.clientService.creer(dto);
    }

    this.annulerEdition();
  }

  async supprimer(id: number): Promise<void> {
    await this.clientService.supprimer(id);
  }
}
