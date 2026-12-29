import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Messages of the action system and the keymap (design 015). */
export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Zadani raspored prečaca',
  shortcutFile: 'Datoteka prečaca',
  invalidShortcut: (source, raw, action) =>
    `${source}: „${raw}” za radnju „${action}” nije valjan prečac.`,
  reservedShortcut: (source, shortcut, action) =>
    `${source}: prečac ${shortcut} za radnju „${action}” rezerviran je i zanemaren.`,
  unknownDefault: (id) => `Zadani raspored prečaca: nepoznata radnja „${id}”.`,
  unknownOverride: (id) => `Datoteka prečaca: nepoznata radnja „${id}” zanemarena je.`,
  conflict: (s, owner, action) =>
    `Prečac ${s} upotrebljavaju „${owner}” i „${action}”; zadržava ga „${owner}”.`,
  chordWins: (s, action, chord, owner) =>
    `Prečac ${s} za radnju „${action}” nema učinka: njime počinje ${chord} („${owner}”).`,
  extraInvalid: (label, shortcut) => `${label}: prečac „${shortcut}” nije valjan.`,
  extraTaken: (label, shortcut, owner) =>
    `${label}: „${owner}” već upotrebljava prečac ${shortcut}.`,
  comingIn: (label, prompt) => `${label} – u pripremi (prompt ${prompt}).`,
  failed: (label, message) => `${label}: ${message}`,
  loadFailed: (message) => `Tipkovnički prečaci nisu se mogli učitati: ${message}`,
  saveFailed: (message) => `Tipkovnički prečaci nisu se mogli spremiti: ${message}`,
  menuFailed: (message) => `Izbornik: ${message}`,
  jobsUnavailable: (message) => `Zadaci nisu dostupni: ${message}`,
  themesLoadFailed: (message) => `Sheme boja nisu se mogle učitati: ${message}`,
  themesSaveFailed: (message) => `Sheme boja nisu se mogle spremiti: ${message}`,
  cancel: 'Odustani',
};
