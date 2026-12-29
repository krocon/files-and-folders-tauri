import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const folderCount = (n: number) => `${formatCount(n)} ${n === 1 ? 'mapp' : 'mappar'}`;

/** Texts of the search (design 009), in one place for prompt 015 (i18n). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Sökning: ”${label}”`,
  headerTitle: 'Dubbelklicka: ändra sökningen',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `i ${roots[0]}` : `i ${roots.length} mappar`,
  hits: (n: number) => (n === 1 ? '1 träff' : `${formatCount(n)} träffar`),
  searching: 'Söker…',
  scanned: (dirs: number, ms: number) => `${folderCount(dirs)} · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) => `stoppad vid ${formatCount(n)} träffar`,
  unreadable: (n: number) =>
    n === 1 ? '1 mapp gick inte att läsa' : `${n} mappar gick inte att läsa`,
  cancelled: 'stoppad',
  stop: 'Stoppa',
  again: 'Sök igen',
  gotoFile: 'Gå till fil',
  finished: (hits: number, unreadable: number) =>
    `Sökningen är klar: ${hits === 1 ? '1 träff' : `${hits} träffar`}` +
    (unreadable > 0
      ? `, ${unreadable} ${unreadable === 1 ? 'mapp' : 'mappar'} gick inte att läsa`
      : ''),
  failed: (msg: string) => `Sökningen misslyckades: ${msg}`,
  // find dialog
  title: 'Sök filer',
  searchIn: 'Sök i',
  currentFolder: 'Aktuell mapp',
  markedFolders: (n: number) => (n === 1 ? '1 markerad mapp' : `${n} markerade mappar`),
  name: 'Namn',
  namePlaceholder: '*.mp3;*.flac  (tomt = alla)',
  mode: 'Mönster',
  modes: { glob: 'Jokertecken', regex: 'Regex', text: 'Text' } as Record<string, string>,
  template: 'Mall',
  templateNone: '– mall –',
  caseSensitive: 'Skilj på versaler och gemener',
  wholeName: 'Hela namnet',
  kinds: 'Typer',
  files: 'Filer',
  folders: 'Mappar',
  links: 'Länkar',
  size: 'Storlek',
  min: 'min',
  max: 'max',
  modified: 'Ändrad',
  anyTime: 'när som helst',
  lastDays: 'under de senaste',
  days: 'dagarna',
  between: 'mellan',
  and: 'och',
  content: 'Innehåller texten',
  contentPlaceholder: 'text i filen (valfritt)',
  maxFileSize: 'max. filstorlek (MB)',
  hidden: 'Dolda objekt',
  followLinks: 'Följ länkar',
  depth: 'Max. djup',
  depthPlaceholder: 'alla',
  excludes: 'Uteslut',
  maxHits: 'Max. antal träffar',
  newTab: 'Öppna i en ny flik',
  saveTemplate: 'Spara som mall…',
  templateName: 'Mallens namn',
  deleteTemplate: (label: string) => `Ta bort mallen ”${label}”`,
  templatesFull: (max: number) => `Högst ${max} egna mallar – ta bort en först.`,
  templateSaved: (label: string) => `Mallen ”${label}” har sparats.`,
  recent: 'Senaste sökningar',
  find: 'Sök',
  cancel: 'Avbryt',
  noFolder: 'Det finns ingen mapp att söka i.',
  tooManyTabs: 'För många flikar är öppna – stäng några först.',
  invalidNumber: 'Ange ett tal.',
  tooLarge: (max: number) => `Högst ${formatCount(max)}.`,
  noKind: 'Välj minst en typ.',
  // folder finder
  finderTitle: (root: string) => `Sök mapp – ${root}`,
  filter: 'Filter',
  filterPlaceholder: 'skriv för att filtrera (ungefärlig)',
  folderColumn: 'Mapp',
  open: 'Öppna',
  finderCount: (shown: number, all: number) =>
    shown === all ? folderCount(all) : `${formatCount(shown)} av ${folderCount(all)}`,
  depthAll: '∞',
  own: 'Egna',
  metaSection: 'Metadata (ExifTool)',
  metaTag: 'Tagg',
  metaOperator: 'Operator',
  metaValue: 'Värde',
  metaOperators: {
    exists: 'finns',
    missing: 'saknas',
    equals: 'är lika med',
    contains: 'innehåller',
    regex: 'matchar (reguljärt uttryck)',
    gt: 'större än',
    lt: 'mindre än',
    before: 'före',
    after: 'efter',
  } as Record<string, string>,
  metaDatePlaceholder: 'ÅÅÅÅ-MM-DD',
  metaHelp: 'Bara filer kan matcha. En rad utan tagg används inte.',
  metaBlocked: 'De här villkoren kräver ExifTool. Installera det eller ta bort dem.',
  metaClear: 'Ta bort villkoren',
  metaSeeSection: 'Se ”Metadata (ExifTool)” ovan.',
  metaProblems: {
    invalidKey: 'Ange en tagg som Artist, EXIF:Model eller @taken.',
    barredGroup: 'Den här gruppen kan inte användas i ett villkor.',
    emptyValue: 'Ange ett värde.',
    metaNumber: 'Ange ett tal.',
    invalidDate: 'Ange ett giltigt datum som ÅÅÅÅ-MM-DD.',
  },
  metaChecked: (n: number) =>
    n === 1
      ? '1 fils metadata har kontrollerats'
      : `${formatCount(n)} filers metadata har kontrollerats`,
  metaLimit: (max: number) =>
    `stoppades efter att ${formatCount(max)} filers metadata hade kontrollerats – begränsa sökningen`,
};
