import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importer fra Files and Folders (gammel versjon)',
  intro:
    'Overtar det du har endret i den gamle versjonen (files-and-folders-mr): hurtigtaster, knapper, filtyper, søkemønstre, verktøy, fargetemaer og to innstillinger.',
  folder: 'Mappen til den gamle installasjonen',
  folderHelp: 'Mappen til kodelageret, apps/fnf-api/src/assets eller assets-mappen i den.',
  search: 'Søk',
  searching: 'Søker…',
  found: (root: string) => `Funnet: ${root}`,
  notFound: (path: string) => `Ingen konfigurasjon fra den gamle versjonen ble funnet i ${path}.`,
  areasLegend: 'Hva skal importeres',
  areaNames: {
    shortcuts: 'Hurtigtaster',
    buttons: 'Knapper',
    fileTypes: 'Filtyper',
    search: 'Søkemønstre',
    tools: 'Verktøy',
    colors: 'Fargetemaer',
    setup: 'Innstillinger',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Hurtigtaster (${os})`,
  toImport: (n: number) => `${n} importeres`,
  conflicts: (n: number) => (n === 1 ? '1 konflikt' : `${n} konflikter`),
  skipped: (n: number) => `${n} ikke overført`,
  unchanged: (n: number) => `${n} uendret`,
  nothingNew: 'ingenting nytt',
  notFoundArea: 'ikke funnet',
  details: 'Detaljer',
  conflictsHeading: 'Konflikter',
  skippedHeading: 'Ikke overført',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – din egen oppføring erstattes`,
  copied: (name: string) => `${name} – finnes allerede, legges til som en kopi`,
  changedSetting: (name: string) => `${name} – din egen verdi erstattes`,
  reasons: {
    table_navigation: 'navigeringstastene tilhører nå fillisten',
    no_equivalent: 'denne funksjonen finnes ikke lenger',
    unknown_action: 'ukjent handling',
    never_fired: 'virket aldri i den gamle versjonen',
    meta_key: 'bruker Windows-tasten',
    unknown_key: 'ukjent tast',
    removed: 'fjernet i den gamle versjonen – forblir som det er',
    too_many: 'for mange oppføringer',
    old_script: 'bruker et skript fra den gamle versjonen',
    invalid: 'ugyldig oppføring',
    not_applicable: 'ikke nødvendig – dialoger åpnes i hovedvinduet',
    too_big: 'filen er for stor',
    broken: 'filen er ugyldig',
    unreadable: 'filen kunne ikke leses',
    invalid_shortcut: 'ugyldig hurtigtast',
    reserved: 'reservert hurtigtast',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Verktøy starter programmer – kontroller dem etter importen.',
  modeLegend: 'Ved konflikter',
  merge: 'Slå sammen – importen vinner',
  replace: 'Erstatt mine egne oppføringer i de valgte områdene',
  modeHelp: 'Fargetemaer legges alltid til. Verktøy: «Erstatt» beholder terminalinnstillingen.',
  backupsNote: 'En sikkerhetskopi (.bak) beholdes ved siden av hver fil som endres.',
  importButton: 'Importer',
  close: 'Lukk',
  confirmTitle: 'Importere den gamle konfigurasjonen?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? '1 eksisterende oppføring endres' : `${n} eksisterende oppføringer endres`} (se «Detaljer»). Sikkerhetskopier beholdes ved siden av filene.`,
  confirmReplace:
    'Erstatt: dine egne oppføringer i de valgte områdene forkastes. Sikkerhetskopier beholdes ved siden av filene.',
  importing: 'Importerer…',
  done: (areas: string) => `Importert: ${areas}.`,
  doneNothing: 'Ingenting ble importert.',
  backups: (n: number) =>
    n === 1 ? '1 sikkerhetskopi er laget.' : `${n} sikkerhetskopier er laget.`,
  partFailed: (part: string, path: string) => `${part} kunne ikke skrives (${path}).`,
  partSkipped: (part: string) =>
    `${part} ble hoppet over: den eksisterende filen kunne ikke leses eller tilhører en nyere versjon.`,
  sourceChanged:
    'Verktøy ble ikke importert: filen fra den gamle versjonen er endret etter forhåndsvisningen – søk på nytt.',
  tooManyTools: 'Verktøy ble ikke importert: det ville blitt for mange verktøy (høyst 200).',
  valueRefused: (key: string) =>
    `${key} ble ikke endret: den importerte verdien er for stor eller ugyldig.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} tilhører ${owner} – verktøyet får ingen hurtigtast`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importen mislyktes: ${reason}`,
};
