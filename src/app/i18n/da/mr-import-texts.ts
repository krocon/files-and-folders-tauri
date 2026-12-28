import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importér fra Files and Folders (gammel version)',
  intro:
    'Overtager det, du har ændret i den gamle version (files-and-folders-mr): genveje, knapper, filtyper, søgemønstre, værktøjer, farveskemaer og to indstillinger.',
  folder: 'Den gamle installations mappe',
  folderHelp: 'Repository-mappen, apps/fnf-api/src/assets eller dens assets-mappe.',
  search: 'Søg',
  searching: 'Søger…',
  found: (root: string) => `Fundet: ${root}`,
  notFound: (path: string) =>
    `Der blev ikke fundet nogen konfiguration fra den gamle version i ${path}.`,
  areasLegend: 'Hvad skal importeres',
  areaNames: {
    shortcuts: 'Tastaturgenveje',
    buttons: 'Knapper',
    fileTypes: 'Filtyper',
    search: 'Søgemønstre',
    tools: 'Værktøjer',
    colors: 'Farveskemaer',
    setup: 'Indstillinger',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Tastaturgenveje (${os})`,
  toImport: (n: number) => `${n} importeres`,
  conflicts: (n: number) => (n === 1 ? '1 konflikt' : `${n} konflikter`),
  skipped: (n: number) => `${n} overføres ikke`,
  unchanged: (n: number) => `${n} uændret`,
  nothingNew: 'intet nyt',
  notFoundArea: 'ikke fundet',
  details: 'Detaljer',
  conflictsHeading: 'Konflikter',
  skippedHeading: 'Overføres ikke',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – din egen post erstattes`,
  copied: (name: string) => `${name} – findes allerede, tilføjes som kopi`,
  changedSetting: (name: string) => `${name} – din egen værdi erstattes`,
  reasons: {
    table_navigation: 'navigationstasterne hører nu til fillisten',
    no_equivalent: 'denne funktion findes ikke længere',
    unknown_action: 'ukendt handling',
    never_fired: 'virkede aldrig i den gamle version',
    meta_key: 'bruger Windows-tasten',
    unknown_key: 'ukendt tast',
    removed: 'fjernet i den gamle version – forbliver, som det er',
    too_many: 'for mange poster',
    old_script: 'bruger et script fra den gamle version',
    invalid: 'ugyldig post',
    not_applicable: 'ikke nødvendigt – dialoger åbnes i hovedvinduet',
    too_big: 'filen er for stor',
    broken: 'filen er ugyldig',
    unreadable: 'filen kunne ikke læses',
    invalid_shortcut: 'ugyldig genvej',
    reserved: 'reserveret genvej',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Værktøjer starter programmer – kontrollér dem efter importen.',
  modeLegend: 'Ved konflikter',
  merge: 'Flet – importen vinder',
  replace: 'Erstat mine egne poster i de valgte områder',
  modeHelp: 'Farveskemaer tilføjes altid. Værktøjer: Ved erstatning bevares terminalindstillingen.',
  backupsNote: 'En sikkerhedskopi (.bak) gemmes ved siden af hver fil, der ændres.',
  importButton: 'Importér',
  close: 'Luk',
  confirmTitle: 'Importér den gamle konfiguration?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? '1 eksisterende post ændres' : `${n} eksisterende poster ændres`} (se ”Detaljer”). Sikkerhedskopier gemmes ved siden af filerne.`,
  confirmReplace:
    'Erstat: Dine egne poster i de valgte områder fjernes. Sikkerhedskopier gemmes ved siden af filerne.',
  importing: 'Importerer…',
  done: (areas: string) => `Importeret: ${areas}.`,
  doneNothing: 'Intet blev importeret.',
  backups: (n: number) =>
    n === 1 ? '1 sikkerhedskopi oprettet.' : `${n} sikkerhedskopier oprettet.`,
  partFailed: (part: string, path: string) => `${part} kunne ikke skrives (${path}).`,
  partSkipped: (part: string) =>
    `${part} blev sprunget over: Den eksisterende fil kunne ikke læses eller hører til en nyere version.`,
  sourceChanged:
    'Værktøjer blev ikke importeret: Den gamle versions fil er ændret efter forhåndsvisningen – søg igen.',
  tooManyTools: 'Værktøjer blev ikke importeret: Der ville blive for mange værktøjer (højst 200).',
  valueRefused: (key: string) =>
    `${key} blev ikke ændret: Den importerede værdi er for stor eller ugyldig.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} hører til ${owner} – værktøjet får ingen genvej`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importen mislykkedes: ${reason}`,
};
