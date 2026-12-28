import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Aus Files and Folders (al Versioun) importéieren',
  intro:
    'Iwwerhëlt, wat Dir an der aler Versioun (files-and-folders-mr) geännert hutt: Raccourcien, Knäpp, Fichierstyppen, Sichmusteren, Tools, Faarfschemaen an zwou Astellungen.',
  folder: 'Dossier vun der aler Installatioun',
  folderHelp: 'De Repository-Dossier, apps/fnf-api/src/assets oder säin assets-Dossier.',
  search: 'Sichen',
  searching: 'D’Sich leeft…',
  found: (root: string) => `Fonnt: ${root}`,
  notFound: (path: string) => `An ${path} gouf keng Konfiguratioun vun der aler Versioun fonnt.`,
  areasLegend: 'Wat importéiert gëtt',
  areaNames: {
    shortcuts: 'Raccourcien',
    buttons: 'Knäpp',
    fileTypes: 'Fichierstyppen',
    search: 'Sichmusteren',
    tools: 'Tools',
    colors: 'Faarfschemaen',
    setup: 'Astellungen',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Raccourcien (${os})`,
  toImport: (n: number) => `${n} fir z’importéieren`,
  conflicts: (n: number) => (n === 1 ? '1 Konflikt' : `${n} Konflikter`),
  skipped: (n: number) => `${n} net iwwerholl`,
  unchanged: (n: number) => `${n} onverännert`,
  nothingNew: 'näischt Neies',
  notFoundArea: 'net fonnt',
  details: 'Detailer',
  conflictsHeading: 'Konflikter',
  skippedHeading: 'Net iwwerholl',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – Äert eegent Element gëtt ersat`,
  copied: (name: string) => `${name} – gëtt et schonn, gëtt als Kopie dobäigesat`,
  changedSetting: (name: string) => `${name} – Ären eegene Wäert gëtt ersat`,
  reasons: {
    table_navigation: 'd’Navigatiounstaste gehéieren elo der Fichierslëscht',
    no_equivalent: 'dës Funktioun gëtt et net méi',
    unknown_action: 'onbekannt Aktioun',
    never_fired: 'huet an der aler Versioun ni fonctionnéiert',
    meta_key: 'benotzt d’Windows-Tast',
    unknown_key: 'onbekannt Tast',
    removed: 'an der aler Versioun ewechgeholl – bleift, wéi et ass',
    too_many: 'ze vill Elementer',
    old_script: 'benotzt e Skript vun der aler Versioun',
    invalid: 'net valabelt Element',
    not_applicable: 'net gebraucht – Dialoge ginn an der Haaptfënster op',
    too_big: 'de Fichier ass ze grouss',
    broken: 'de Fichier ass net valabel',
    unreadable: 'de Fichier konnt net gelies ginn',
    invalid_shortcut: 'net valabele Raccourci',
    reserved: 'reservéierte Raccourci',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Tools starte Programmer – kontrolléiert se nom Import.',
  modeLegend: 'Bei Konflikter',
  merge: 'Zesummeféieren – den Import huet Virrang',
  replace: 'Meng eegen Elementer an de gewielte Beräicher ersetzen',
  modeHelp:
    'Faarfschemae ginn ëmmer dobäigesat. Tools: beim Ersetze bleift d’Astellung fir den Terminal.',
  backupsNote: 'Nieft all Fichier, dee geännert gëtt, bleift e Backup (.bak).',
  importButton: 'Importéieren',
  close: 'Zoumaachen',
  confirmTitle: 'Déi al Konfiguratioun importéieren?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? '1 Element, dat et scho gëtt, ännert' : `${n} Elementer, déi et scho gëtt, änneren`} (kuckt bei „Detailer“). Backups bleiwen nieft de Fichieren.`,
  confirmReplace:
    'Ersetzen: Är eegen Elementer an de gewielte Beräicher gi geläscht. Backups bleiwen nieft de Fichieren.',
  importing: 'Den Import leeft…',
  done: (areas: string) => `Importéiert: ${areas}.`,
  doneNothing: 'Näischt gouf importéiert.',
  backups: (n: number) => (n === 1 ? '1 Backup gemaach.' : `${n} Backups gemaach.`),
  partFailed: (part: string, path: string) => `${part}: konnt net geschriwwe ginn (${path}).`,
  partSkipped: (part: string) =>
    `${part}: iwwersprongen – de Fichier, deen et scho gëtt, konnt net gelies ginn oder gehéiert zu enger méi neier Versioun.`,
  sourceChanged:
    'D’Tools goufen net importéiert: de Fichier vun der aler Versioun gouf no der Virschau geännert – sicht nach eng Kéier.',
  tooManyTools: 'D’Tools goufen net importéiert: et wieren ze vill Tools (héchstens 200).',
  valueRefused: (key: string) =>
    `${key} gouf net geännert: den importéierte Wäert ass ze grouss oder net valabel.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} gehéiert zu ${owner} – den Tool kritt kee Raccourci`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Den Import ass feelgeschloen: ${reason}`,
};
