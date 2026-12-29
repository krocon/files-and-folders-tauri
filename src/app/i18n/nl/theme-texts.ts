import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Kleurenschema’s',
  followSystem: 'Systeem volgen',
  lightScheme: 'Licht systeem',
  darkScheme: 'Donker systeem',
  schemes: 'Schema’s',
  builtIn: 'ingebouwd',
  name: 'Naam',
  dark: 'Donker schema',
  more: 'Meer (onbekend in deze versie)',
  pickColor: (label: string) => `${label}: kies een kleur`,
  valueOf: (label: string) => `${label}: waarde`,
  invalidValue: 'Geen geldige waarde – wordt niet toegepast.',
  contrastOk: 'Alle contrastcontroles zijn in orde (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 contrastprobleem (WCAG AA):' : `${n} contrastproblemen (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: kleur kan niet worden bepaald`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (min. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Laag contrast – zie de lijst bovenaan',
  save: 'Opslaan',
  saveAs: 'Opslaan als nieuw',
  delete: 'Verwijderen',
  reset: 'Terugzetten',
  import: 'Importeren',
  export: 'Exporteren',
  exportLegacy: 'Exporteren (oude indeling)',
  close: 'Sluiten',
  importHelp:
    'Importeren leest het bestand onder de cursor (ook oude *.json-schema’s); exporteren schrijft naar de map van het actieve paneel.',
  unsavedFirst: 'Sla je wijzigingen eerst op of zet ze terug.',
  builtInReadOnly: 'Ingebouwde schema’s zijn alleen-lezen – gebruik “Opslaan als nieuw”.',
  saved: (name: string) => `“${name}” opgeslagen.`,
  deleted: (name: string) => `“${name}” verwijderd.`,
  noFile: 'Plaats de cursor op een schemabestand (*.json) om het te importeren.',
  noFolder: 'Het actieve paneel toont geen map om naar te exporteren.',
  imported: (name: string, unknown: number, dropped: number) =>
    `“${name}” geïmporteerd.` +
    (unknown
      ? ` ${unknown} ${unknown === 1 ? 'variabele is onbekend in deze versie en is' : 'variabelen zijn onbekend in deze versie en zijn'} behouden.`
      : '') +
    (dropped ? ` ${dropped} ${dropped === 1 ? 'waarde is' : 'waarden zijn'} geweigerd.` : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 kleur is' : `${n} kleuren zijn`} licht aangepast voor het contrast (WCAG AA).`,
  notSelected: (n: number) =>
    `Het is niet geselecteerd: ${n === 1 ? '1 contrastprobleem' : `${n} contrastproblemen`} – corrigeer de waarden en sla op (Opslaan selecteert het ook).`,
  noPicker: 'Transparant – typ een kleur om dit te vervangen',
  exported: (path: string) => `Geëxporteerd naar ${path}`,
  menuLabel: 'Kleurenschema',
  menuEdit: 'Kleurenschema’s bewerken…',
  menuEditLive: 'Live bewerken…',
  menuFollow: 'Systeem volgen',
  paletteEntry: (name: string) => `Kleurenschema: ${name}`,
  pickerTitle: 'Kleurenschema',
  pickerOpen: 'Kleurenschema…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Naam, licht, donker …',
  pickerList: 'Kleurenschema’s',
  pickerHint: 'Pijltoetsen proberen een schema uit, Enter behoudt het, Esc gaat terug.',
  pickerCountOf: (n: number, total: number) => `${n} van ${total} schema’s`,
  pickerClear: 'Filter wissen',
  pickerNone: 'Geen schema past op het filter.',
  groupOwn: 'Eigen schema’s',
  groupBuiltIn: 'Ingebouwd',
  groupClassic: 'Ontwerpen van de oude versie',
  wordLight: 'licht',
  wordDark: 'donker',
  ok: 'OK',
  cancel: 'Annuleren',
};
