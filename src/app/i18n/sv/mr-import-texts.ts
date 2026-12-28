import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importera från Files and Folders (gamla versionen)',
  intro:
    'Tar över det du har ändrat i den gamla versionen (files-and-folders-mr): kortkommandon, knappar, filtyper, sökmönster, verktyg, färgscheman och två inställningar.',
  folder: 'Den gamla installationens mapp',
  folderHelp: 'Repository-mappen, apps/fnf-api/src/assets eller dess assets-mapp.',
  search: 'Sök',
  searching: 'Söker…',
  found: (root: string) => `Hittades: ${root}`,
  notFound: (path: string) => `Ingen konfiguration från den gamla versionen hittades i ${path}.`,
  areasLegend: 'Vad ska importeras',
  areaNames: {
    shortcuts: 'Kortkommandon',
    buttons: 'Knappar',
    fileTypes: 'Filtyper',
    search: 'Sökmönster',
    tools: 'Verktyg',
    colors: 'Färgscheman',
    setup: 'Inställningar',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Kortkommandon (${os})`,
  toImport: (n: number) => `${n} att importera`,
  conflicts: (n: number) => (n === 1 ? '1 konflikt' : `${n} konflikter`),
  skipped: (n: number) => (n === 1 ? '1 överförs inte' : `${n} överförs inte`),
  unchanged: (n: number) => (n === 1 ? '1 oförändrad' : `${n} oförändrade`),
  nothingNew: 'inget nytt',
  notFoundArea: 'hittades inte',
  details: 'Detaljer',
  conflictsHeading: 'Konflikter',
  skippedHeading: 'Överförs inte',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – din egen post ersätts`,
  copied: (name: string) => `${name} – finns redan, läggs till som en kopia`,
  changedSetting: (name: string) => `${name} – ditt eget värde ersätts`,
  reasons: {
    table_navigation: 'navigeringstangenterna hör numera till fillistan',
    no_equivalent: 'den här funktionen finns inte längre',
    unknown_action: 'okänd åtgärd',
    never_fired: 'fungerade aldrig i den gamla versionen',
    meta_key: 'använder Windows-tangenten',
    unknown_key: 'okänd tangent',
    removed: 'borttaget i den gamla versionen – lämnas som det är',
    too_many: 'för många poster',
    old_script: 'använder ett skript från den gamla versionen',
    invalid: 'ogiltig post',
    not_applicable: 'behövs inte – dialogrutor öppnas i huvudfönstret',
    too_big: 'filen är för stor',
    broken: 'filen är ogiltig',
    unreadable: 'filen gick inte att läsa',
    invalid_shortcut: 'ogiltigt kortkommando',
    reserved: 'reserverat kortkommando',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Verktyg startar program – kontrollera dem efter importen.',
  modeLegend: 'Vid konflikter',
  merge: 'Slå samman – importen gäller',
  replace: 'Ersätt mina egna poster i de valda områdena',
  modeHelp:
    'Färgscheman läggs alltid till. Verktyg: när du ersätter behålls terminalinställningen.',
  backupsNote: 'En säkerhetskopia (.bak) sparas bredvid varje fil som ändras.',
  importButton: 'Importera',
  close: 'Stäng',
  confirmTitle: 'Vill du importera den gamla konfigurationen?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? '1 befintlig post ändras' : `${n} befintliga poster ändras`} (se ”Detaljer”). Säkerhetskopior sparas bredvid filerna.`,
  confirmReplace:
    'Ersätt: dina egna poster i de valda områdena tas bort. Säkerhetskopior sparas bredvid filerna.',
  importing: 'Importerar…',
  done: (areas: string) => `Importerat: ${areas}.`,
  doneNothing: 'Inget har importerats.',
  backups: (n: number) =>
    n === 1 ? '1 säkerhetskopia har skapats.' : `${n} säkerhetskopior har skapats.`,
  partFailed: (part: string, path: string) => `${part} kunde inte skrivas (${path}).`,
  partSkipped: (part: string) =>
    `${part} hoppades över: den befintliga filen gick inte att läsa eller hör till en nyare version.`,
  sourceChanged:
    'Verktygen importerades inte: den gamla versionens fil ändrades efter förhandsgranskningen – sök igen.',
  tooManyTools: 'Verktygen importerades inte: det skulle bli för många verktyg (högst 200).',
  valueRefused: (key: string) =>
    `${key} ändrades inte: det importerade värdet är för stort eller ogiltigt.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} hör till ${owner} – verktyget får inget kortkommando`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importen misslyckades: ${reason}`,
};
