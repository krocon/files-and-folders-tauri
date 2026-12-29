import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importeren uit Files and Folders (oude versie)',
  intro:
    'Neemt over wat je in de oude versie (files-and-folders-mr) hebt gewijzigd: sneltoetsen, knoppen, bestandstypen, zoekpatronen, hulpprogramma’s, kleurenschema’s en twee instellingen.',
  folder: 'Map van de oude installatie',
  folderHelp: 'De map van de repository, apps/fnf-api/src/assets of de map assets daarin.',
  search: 'Zoeken',
  searching: 'Zoeken…',
  found: (root: string) => `Gevonden: ${root}`,
  notFound: (path: string) => `Er is geen configuratie van de oude versie gevonden in ${path}.`,
  areasLegend: 'Wat importeren',
  areaNames: {
    shortcuts: 'Sneltoetsen',
    buttons: 'Knoppen',
    fileTypes: 'Bestandstypen',
    search: 'Zoekpatronen',
    tools: 'Hulpprogramma’s',
    colors: 'Kleurenschema’s',
    setup: 'Instellingen',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Sneltoetsen (${os})`,
  toImport: (n: number) => `${n} te importeren`,
  conflicts: (n: number) => (n === 1 ? '1 conflict' : `${n} conflicten`),
  skipped: (n: number) => `${n} niet overgenomen`,
  unchanged: (n: number) => `${n} ongewijzigd`,
  nothingNew: 'niets nieuws',
  notFoundArea: 'niet gevonden',
  details: 'Details',
  conflictsHeading: 'Conflicten',
  skippedHeading: 'Niet overgenomen',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – je eigen item wordt vervangen`,
  copied: (name: string) => `${name} – bestaat al, toegevoegd als kopie`,
  changedSetting: (name: string) => `${name} – je eigen waarde wordt vervangen`,
  reasons: {
    table_navigation: 'navigatietoetsen horen nu bij de bestandslijst',
    no_equivalent: 'deze functie bestaat niet meer',
    unknown_action: 'onbekende actie',
    never_fired: 'werkte nooit in de oude versie',
    meta_key: 'gebruikt de Windows-toets',
    unknown_key: 'onbekende toets',
    removed: 'verwijderd in de oude versie – blijft zoals het is',
    too_many: 'te veel items',
    old_script: 'gebruikt een script van de oude versie',
    invalid: 'ongeldig item',
    not_applicable: 'niet nodig – dialoogvensters openen in het hoofdvenster',
    too_big: 'het bestand is te groot',
    broken: 'het bestand is ongeldig',
    unreadable: 'het bestand kan niet worden gelezen',
    invalid_shortcut: 'ongeldige sneltoets',
    reserved: 'gereserveerde sneltoets',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Hulpprogramma’s starten programma’s – controleer ze na het importeren.',
  modeLegend: 'Bij conflicten',
  merge: 'Samenvoegen – de import gaat voor',
  replace: 'Mijn eigen items in de gekozen onderdelen vervangen',
  modeHelp:
    'Kleurenschema’s worden altijd toegevoegd. Hulpprogramma’s: bij vervangen blijft de terminalinstelling behouden.',
  backupsNote: 'Naast elk bestand dat wijzigt, wordt een reservekopie (.bak) bewaard.',
  importButton: 'Importeren',
  close: 'Sluiten',
  confirmTitle: 'De oude configuratie importeren?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? '1 bestaand item wijzigt' : `${n} bestaande items wijzigen`} (zie “Details”). Reservekopieën worden naast de bestanden bewaard.`,
  confirmReplace:
    'Vervangen: je eigen items in de gekozen onderdelen vervallen. Reservekopieën worden naast de bestanden bewaard.',
  importing: 'Importeren…',
  done: (areas: string) => `Geïmporteerd: ${areas}.`,
  doneNothing: 'Er is niets geïmporteerd.',
  backups: (n: number) => (n === 1 ? '1 reservekopie gemaakt.' : `${n} reservekopieën gemaakt.`),
  partFailed: (part: string, path: string) => `${part}: schrijven niet mogelijk (${path}).`,
  partSkipped: (part: string) =>
    `${part}: overgeslagen, omdat het bestaande bestand niet kan worden gelezen of bij een nieuwere versie hoort.`,
  sourceChanged:
    'Hulpprogramma’s zijn niet geïmporteerd: het bestand van de oude versie is na de voorvertoning gewijzigd – zoek opnieuw.',
  tooManyTools:
    'Hulpprogramma’s zijn niet geïmporteerd: het zouden er te veel worden (hoogstens 200).',
  valueRefused: (key: string) =>
    `${key} is niet gewijzigd: de geïmporteerde waarde is te groot of ongeldig.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} hoort bij ${owner} – het hulpprogramma krijgt geen sneltoets`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importeren mislukt: ${reason}`,
};
