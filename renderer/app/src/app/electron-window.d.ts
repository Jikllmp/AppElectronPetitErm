/*
 * ELECTRON-WINDOW.D.TS
 *
 * Ce fichier declare le type de window.api pour qu'Angular et TypeScript
 * sachent que cette propriete existe sur l'objet window, et qu'elle respecte
 * l'interface ElectronAPI definie dans commun/pont-api.ts.
 *
 * Sans ce fichier, TypeScript ne connait pas window.api et refuse de compiler.
 */

import type { ElectronAPI } from '../../../../commun/pont-api';

declare global {
  interface Window {
    api: ElectronAPI;
  }
}

export {};
