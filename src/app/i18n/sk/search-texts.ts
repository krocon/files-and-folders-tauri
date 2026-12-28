import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, fileWordGen, folderWord, folderWordGen, form } from './words';

const hitWord = (n: number) => form(n, { one: 'výsledok', few: 'výsledky', other: 'výsledkov' });

/** Texts of the search (design 009), in one place for prompt 015 (i18n). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Hľadanie: „${label}“`,
  headerTitle: 'Dvojité kliknutie: zmeniť hľadanie',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1
      ? `v ${roots[0]}`
      : `v ${roots.length} ${form(roots.length, { one: 'priečinku', other: 'priečinkoch' })}`,
  hits: (n: number) => `${formatCount(n)} ${hitWord(n)}`,
  searching: 'Hľadá sa…',
  scanned: (dirs: number, ms: number) =>
    `${formatCount(dirs)} ${folderWord(dirs)} · ${(ms / 1000).toFixed(1)} s`,
  truncated: (n: number) =>
    `zastavené pri ${formatCount(n)} ${form(n, { one: 'výsledku', other: 'výsledkoch' })}`,
  unreadable: (n: number) =>
    form(n, {
      one: `${n} nečitateľný priečinok`,
      few: `${n} nečitateľné priečinky`,
      other: `${n} nečitateľných priečinkov`,
    }),
  cancelled: 'zastavené',
  stop: 'Zastaviť',
  again: 'Hľadať znova',
  gotoFile: 'Prejsť na súbor',
  finished: (hits: number, unreadable: number) =>
    `Hľadanie dokončené: ${hits} ${hitWord(hits)}` +
    (unreadable > 0
      ? `, ${form(unreadable, {
          one: `${unreadable} nečitateľný priečinok`,
          few: `${unreadable} nečitateľné priečinky`,
          other: `${unreadable} nečitateľných priečinkov`,
        })}`
      : ''),
  failed: (msg: string) => `Hľadanie zlyhalo: ${msg}`,
  // find dialog
  title: 'Hľadať súbory',
  searchIn: 'Hľadať v',
  currentFolder: 'Aktuálny priečinok',
  markedFolders: (n: number) =>
    form(n, {
      one: `${n} označený priečinok`,
      few: `${n} označené priečinky`,
      other: `${n} označených priečinkov`,
    }),
  name: 'Názov',
  namePlaceholder: '*.mp3;*.flac  (prázdne = všetky)',
  mode: 'Vzor',
  modes: { glob: 'Glob', regex: 'Regulárny výraz', text: 'Text' } as Record<string, string>,
  template: 'Šablóna',
  templateNone: '– šablóna –',
  caseSensitive: 'Rozlišovať veľkosť písmen',
  wholeName: 'Celý názov',
  kinds: 'Druhy',
  files: 'Súbory',
  folders: 'Priečinky',
  links: 'Odkazy',
  size: 'Veľkosť',
  min: 'min.',
  max: 'max.',
  modified: 'Zmenené',
  anyTime: 'kedykoľvek',
  lastDays: 'za posledných',
  days: 'dní',
  between: 'medzi',
  and: 'a',
  content: 'Obsahuje text',
  contentPlaceholder: 'text v súbore (voliteľné)',
  maxFileSize: 'max. veľkosť súboru (MB)',
  hidden: 'Skryté položky',
  followLinks: 'Nasledovať odkazy',
  depth: 'Max. hĺbka',
  depthPlaceholder: 'všetko',
  excludes: 'Vylúčiť',
  maxHits: 'Max. výsledkov',
  newTab: 'Otvoriť na novej karte',
  saveTemplate: 'Uložiť ako šablónu…',
  templateName: 'Názov šablóny',
  deleteTemplate: (label: string) => `Odstrániť šablónu „${label}“`,
  templatesFull: (max: number) =>
    `Najviac ${max} ${form(max, { one: 'vlastná šablóna', few: 'vlastné šablóny', other: 'vlastných šablón' })} – najprv niektorú odstráňte.`,
  templateSaved: (label: string) => `Šablóna „${label}“ uložená.`,
  recent: 'Nedávne hľadania',
  find: 'Hľadať',
  cancel: 'Zrušiť',
  noFolder: 'Nie je k dispozícii priečinok, v ktorom by sa dalo hľadať.',
  tooManyTabs: 'Je otvorených príliš veľa kariet – najprv niektoré zavrite.',
  invalidNumber: 'Zadajte číslo.',
  tooLarge: (max: number) => `Najviac ${formatCount(max)}.`,
  noKind: 'Vyberte aspoň jeden druh.',
  // folder finder
  finderTitle: (root: string) => `Nájsť priečinok – ${root}`,
  filter: 'Filter',
  filterPlaceholder: 'píšte a filtrujte (približne)',
  folderColumn: 'Priečinok',
  open: 'Otvoriť',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? `${formatCount(all)} ${folderWord(all)}`
      : `${formatCount(shown)} z ${formatCount(all)} ${folderWordGen(all)}`,
  depthAll: '∞',
  own: 'Vlastné',
  metaSection: 'Metaúdaje (ExifTool)',
  metaTag: 'Značka',
  metaOperator: 'Operátor',
  metaValue: 'Hodnota',
  metaOperators: {
    exists: 'existuje',
    missing: 'chýba',
    equals: 'rovná sa',
    contains: 'obsahuje',
    regex: 'zodpovedá (regulárny výraz)',
    gt: 'väčšie ako',
    lt: 'menšie ako',
    before: 'pred',
    after: 'po',
  } as Record<string, string>,
  metaDatePlaceholder: 'RRRR-MM-DD',
  metaHelp: 'Vyhovieť môžu iba súbory. Riadok bez značky sa nepoužije.',
  metaBlocked: 'Tieto podmienky vyžadujú ExifTool. Nainštalujte ho alebo ich odoberte.',
  metaClear: 'Odobrať podmienky',
  metaSeeSection: 'Pozrite časť „Metaúdaje (ExifTool)“ vyššie.',
  metaProblems: {
    invalidKey: 'Zadajte značku, napríklad Artist, EXIF:Model alebo @taken.',
    barredGroup: 'Túto skupinu nemožno v podmienke použiť.',
    emptyValue: 'Zadajte hodnotu.',
    metaNumber: 'Zadajte číslo.',
    invalidDate: 'Zadajte platný dátum v tvare RRRR-MM-DD.',
  },
  metaChecked: (n: number) => `metaúdaje skontrolované: ${formatCount(n)} ${fileWord(n)}`,
  metaLimit: (max: number) =>
    `zastavené po kontrole metaúdajov ${formatCount(max)} ${fileWordGen(max)} – zúžte hľadanie`,
};
