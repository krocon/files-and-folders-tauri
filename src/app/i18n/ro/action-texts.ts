import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Scurtăturile implicite',
  shortcutFile: 'Fișierul de scurtături',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: „${raw}” pentru „${action}” nu este o scurtătură validă.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: scurtătura ${shortcut} pentru „${action}” este rezervată și a fost ignorată.`,
  unknownDefault: (id: string) => `Scurtăturile implicite: acțiune necunoscută „${id}”.`,
  unknownOverride: (id: string) =>
    `Fișierul de scurtături: acțiunea necunoscută „${id}” a fost ignorată.`,
  conflict: (s: string, owner: string, action: string) =>
    `Scurtătura ${s} este folosită de „${owner}” și de „${action}”; rămâne la „${owner}”.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Scurtătura ${s} pentru „${action}” nu are efect: este începutul combinației ${chord} („${owner}”).`,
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
