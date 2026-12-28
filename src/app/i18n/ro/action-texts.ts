import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Scurtăturile implicite',
  shortcutFile: 'Fișierul de scurtături',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}” pentru ${id} nu este o scurtătură validă.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}” pentru ${id} este rezervată și a fost ignorată.`,
  unknownDefault: (id: string) => `Scurtăturile implicite: acțiune necunoscută ${id}.`,
  unknownOverride: (id: string) =>
    `Fișierul de scurtături: acțiunea necunoscută ${id} a fost ignorată.`,
  conflict: (s: string, owner: string, id: string) =>
    `Scurtătura ${s} este folosită de ${owner} și de ${id}; rămâne la ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Scurtătura ${first} blochează combinația în doi pași ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: scurtătura „${shortcut}” nu este validă.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: scurtătura ${shortcut} este deja folosită de „${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – va fi disponibil cu promptul ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) =>
    `Scurtăturile de la tastatură nu au putut fi încărcate: ${message}`,
  saveFailed: (message: string) =>
    `Scurtăturile de la tastatură nu au putut fi salvate: ${message}`,
  menuFailed: (message: string) => `Meniu: ${message}`,
  jobsUnavailable: (message: string) => `Activitățile nu sunt disponibile: ${message}`,
  themesLoadFailed: (message: string) => `Schemele de culori nu au putut fi încărcate: ${message}`,
  themesSaveFailed: (message: string) => `Schemele de culori nu au putut fi salvate: ${message}`,
  cancel: 'Anulează',
};
