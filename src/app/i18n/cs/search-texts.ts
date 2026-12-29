import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folderWord, form } from './words';

const hitWord = (n: number) => form(n, { one: 'výsledek', few: 'výsledky', other: 'výsledků' });
const unreadableFolders = (n: number) =>
  `${n} ${form(n, { one: 'nečitelná složka', few: 'nečitelné složky', other: 'nečitelných složek' })}`;
const checkedFiles = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'souboru', other: 'souborů' })}`;

/** Texty hledání. */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Hledání: „${label}“`,
  headerTitle: 'Dvojklik: změnit hledání',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `v ${roots[0]}` : `prohledávané složky: ${roots.length}`,
  hits: (n: number) => `${formatCount(n)} ${hitWord(n)}`,
  searching: 'Hledání…',
  scanned: (dirs: number, ms: number) =>
    `${formatCount(dirs)} ${folderWord(dirs)} · ${(ms / 1000).toFixed(1).replace('.', ',')} s`,
  truncated: (n: number) =>
    `zastaveno po dosažení ${formatCount(n)} ${form(n, { one: 'výsledku', other: 'výsledků' })}`,
  unreadable: unreadableFolders,
  cancelled: 'zastaveno',
  stop: 'Zastavit',
  again: 'Hledat znovu',
  gotoFile: 'Přejít na soubor',
  finished: (hits: number, unreadable: number) =>
    `Hledání dokončeno: ${hits} ${hitWord(hits)}` +
    (unreadable > 0 ? `, ${unreadableFolders(unreadable)}` : ''),
  failed: (msg: string) => `Hledání se nezdařilo: ${msg}`,
  // find dialog
  title: 'Hledat soubory',
  searchIn: 'Hledat v',
  currentFolder: 'Současná složka',
  markedFolders: (n: number) =>
    `${n} ${form(n, { one: 'označená složka', few: 'označené složky', other: 'označených složek' })}`,
  name: 'Název',
  namePlaceholder: '*.mp3;*.flac  (prázdné = vše)',
  mode: 'Vzor',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Text' } as Record<string, string>,
  template: 'Šablona',
  templateNone: '– šablona –',
  caseSensitive: 'Rozlišovat velikost písmen',
  wholeName: 'Celý název',
  kinds: 'Druhy',
  files: 'Soubory',
  folders: 'Složky',
  links: 'Odkazy',
  size: 'Velikost',
  min: 'min',
  max: 'max',
  modified: 'Změněno',
  anyTime: 'kdykoli',
  lastDays: 'za posledních',
  days: 'dní',
  between: 'mezi',
  and: 'a',
  content: 'Obsahuje text',
  contentPlaceholder: 'text v souboru (nepovinné)',
  maxFileSize: 'max. velikost souboru (MB)',
  hidden: 'Skryté položky',
  followLinks: 'Následovat odkazy',
  depth: 'Max. hloubka',
  depthPlaceholder: 'vše',
  excludes: 'Vyloučit',
  maxHits: 'Max. výsledků',
  newTab: 'Otevřít na nové kartě',
  saveTemplate: 'Uložit jako šablonu…',
  templateName: 'Název šablony',
  deleteTemplate: (label: string) => `Smazat šablonu „${label}“`,
  templatesFull: (max: number) =>
    `Vlastních šablon může být nejvýše ${max} – nejprve některou smažte.`,
  templateSaved: (label: string) => `Šablona „${label}“ uložena.`,
  recent: 'Nedávná hledání',
  find: 'Hledat',
  cancel: 'Zrušit',
  noFolder: 'Není k dispozici žádná složka k prohledání.',
  tooManyTabs: 'Je otevřeno příliš mnoho karet – nejprve některé zavřete.',
  invalidNumber: 'Zadejte číslo.',
  tooLarge: (max: number) => `Nejvýše ${formatCount(max)}.`,
  noKind: 'Vyberte alespoň jeden druh.',
  // folder finder
  finderTitle: (root: string) => `Najít složku – ${root}`,
  filter: 'Filtr',
  filterPlaceholder: 'pište pro filtrování (přibližná shoda)',
  folderColumn: 'Složka',
  open: 'Otevřít',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? `${formatCount(all)} ${folderWord(all)}`
      : `${formatCount(shown)} z ${formatCount(all)} ${form(all, { one: 'složky', other: 'složek' })}`,
  depthAll: '∞',
  own: 'Vlastní',
  metaSection: 'Metadata (ExifTool)',
  metaTag: 'Tag',
  metaOperator: 'Operátor',
  metaValue: 'Hodnota',
  metaOperators: {
    exists: 'existuje',
    missing: 'chybí',
    equals: 'rovná se',
    contains: 'obsahuje',
    regex: 'odpovídá (regulární výraz)',
    gt: 'větší než',
    lt: 'menší než',
    before: 'před',
    after: 'po',
  } as Record<string, string>,
  metaDatePlaceholder: 'RRRR-MM-DD',
  metaHelp: 'Vyhovět mohou jen soubory. Řádek bez tagu se nepoužije.',
  metaBlocked: 'Tyto podmínky vyžadují ExifTool. Nainstalujte ho, nebo je odeberte.',
  metaClear: 'Odebrat podmínky',
  metaSeeSection: 'Viz „Metadata (ExifTool)“ výše.',
  metaProblems: {
    invalidKey: 'Zadejte tag, například Artist, EXIF:Model nebo @taken.',
    barredGroup: 'Tuto skupinu nelze v podmínce použít.',
    emptyValue: 'Zadejte hodnotu.',
    metaNumber: 'Zadejte číslo.',
    invalidDate: 'Zadejte platné datum ve tvaru RRRR-MM-DD.',
  },
  metaChecked: (n: number) => `metadata zkontrolována u ${checkedFiles(n)}`,
  metaLimit: (max: number) =>
    `zastaveno po kontrole metadat u ${checkedFiles(max)} – zužte hledání`,
};
