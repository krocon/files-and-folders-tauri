import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ACTION_EN } from '../../core/actions/action-texts';

/** Polskie komunikaty systemu akcji i skrótów klawiszowych (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Domyślne skróty',
  shortcutFile: 'Plik skrótów',
  invalidShortcut: (source, raw, id) =>
    `${source}: „${raw}” dla ${id} nie jest prawidłowym skrótem.`,
  reservedShortcut: (source, raw, id) =>
    `${source}: „${raw}” dla ${id} jest zastrzeżony i został zignorowany.`,
  unknownDefault: (id) => `Domyślne skróty: nieznana akcja ${id}.`,
  unknownOverride: (id) => `Plik skrótów: nieznana akcja ${id} została zignorowana.`,
  conflict: (s, owner, id) =>
    `Skrót ${s} jest używany przez ${owner} oraz ${id}; zachowuje go ${owner}.`,
  chordBlocked: (first, s) => `Skrót ${first} blokuje sekwencję ${s}.`,
  extraInvalid: (label, shortcut) => `${label}: skrót „${shortcut}” jest nieprawidłowy.`,
  extraTaken: (label, shortcut, owner) =>
    `${label}: skrót ${shortcut} jest już zajęty przez „${owner}”.`,
  comingIn: (label, prompt) => `${label} – pojawi się w kroku ${prompt}.`,
  failed: (label, message) => `${label}: ${message}`,
  loadFailed: (message) => `Nie udało się wczytać skrótów klawiszowych: ${message}`,
  saveFailed: (message) => `Nie udało się zapisać skrótów klawiszowych: ${message}`,
  menuFailed: (message) => `Menu: ${message}`,
  jobsUnavailable: (message) => `Zadania są niedostępne: ${message}`,
  themesLoadFailed: (message) => `Nie udało się wczytać schematów kolorów: ${message}`,
  themesSaveFailed: (message) => `Nie udało się zapisać schematów kolorów: ${message}`,
  cancel: 'Anuluj',
};
