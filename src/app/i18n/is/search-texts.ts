import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folderWord, folderWordDat, form } from './words';

const hitWord = (n: number) => form(n, { one: 'niðurstaða', other: 'niðurstöður' });

/** Texts of the search (design 009), in one place for prompt 015 (i18n). */
export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Leit: „${label}“`,
  headerTitle: 'Tvísmellur: breyta leitinni',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `í ${roots[0]}` : `í ${roots.length} ${folderWordDat(roots.length)}`,
  hits: (n: number) => `${formatCount(n)} ${hitWord(n)}`,
  searching: 'Leita…',
  scanned: (dirs: number, ms: number) =>
    `${formatCount(dirs)} ${folderWord(dirs)} · ${(ms / 1000).toFixed(1).replace('.', ',')} sek.`,
  truncated: (n: number) =>
    `stöðvað við ${formatCount(n)} ${form(n, { one: 'niðurstöðu', other: 'niðurstöður' })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'ólæsileg mappa', other: 'ólæsilegar möppur' })}`,
  cancelled: 'stöðvað',
  stop: 'Stöðva',
  again: 'Leita aftur',
  gotoFile: 'Fara í skrá',
  finished: (hits: number, unreadable: number) =>
    `Leit lokið: ${hits} ${hitWord(hits)}` +
    (unreadable > 0
      ? `, ${unreadable} ${form(unreadable, { one: 'ólæsileg mappa', other: 'ólæsilegar möppur' })}`
      : ''),
  failed: (msg: string) => `Leit mistókst: ${msg}`,
  // find dialog
  title: 'Finna skrár',
  searchIn: 'Leita í',
  currentFolder: 'Núverandi mappa',
  markedFolders: (n: number) => `${n} ${form(n, { one: 'merkt mappa', other: 'merktar möppur' })}`,
  name: 'Nafn',
  namePlaceholder: '*.mp3;*.flac  (autt = allt)',
  mode: 'Mynstur',
  modes: { glob: 'Algildistákn', regex: 'Regluleg segð', text: 'Texti' } as Record<string, string>,
  template: 'Sniðmát',
  templateNone: '– sniðmát –',
  caseSensitive: 'Greina há- og lágstafi',
  wholeName: 'Allt nafnið',
  kinds: 'Tegundir',
  files: 'Skrár',
  folders: 'Möppur',
  links: 'Tenglar',
  size: 'Stærð',
  min: 'lágm.',
  max: 'hám.',
  modified: 'Breytt',
  anyTime: 'hvenær sem er',
  lastDays: 'síðustu',
  days: 'daga',
  between: 'milli',
  and: 'og',
  content: 'Inniheldur texta',
  contentPlaceholder: 'texti í skránni (valfrjálst)',
  maxFileSize: 'hámarksstærð skrár (MB)',
  hidden: 'Falin atriði',
  followLinks: 'Fylgja tenglum',
  depth: 'Hámarksdýpt',
  depthPlaceholder: 'allt',
  excludes: 'Útiloka',
  maxHits: 'Hámarksfjöldi niðurstaðna',
  newTab: 'Opna í nýjum flipa',
  saveTemplate: 'Vista sem sniðmát…',
  templateName: 'Heiti sniðmáts',
  deleteTemplate: (label: string) => `Eyða sniðmátinu „${label}“`,
  templatesFull: (max: number) => `Að hámarki ${max} eigin sniðmát – eyddu einu fyrst.`,
  templateSaved: (label: string) => `Sniðmátið „${label}“ var vistað.`,
  recent: 'Nýlegar leitir',
  find: 'Finna',
  cancel: 'Hætta við',
  noFolder: 'Það er engin mappa til að leita í.',
  tooManyTabs: 'Of margir flipar eru opnir – lokaðu nokkrum fyrst.',
  invalidNumber: 'Sláðu inn tölu.',
  tooLarge: (max: number) => `Að hámarki ${formatCount(max)}.`,
  noKind: 'Veldu að minnsta kosti eina tegund.',
  // folder finder
  finderTitle: (root: string) => `Finna möppu – ${root}`,
  filter: 'Sía',
  filterPlaceholder: 'sláðu inn til að sía (óskýr leit)',
  folderColumn: 'Mappa',
  open: 'Opna',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? `${formatCount(all)} ${folderWord(all)}`
      : `${formatCount(shown)} af ${formatCount(all)} ${folderWordDat(all)}`,
  depthAll: '∞',
  own: 'Eigin',
  metaSection: 'Lýsigögn (ExifTool)',
  metaTag: 'Merki',
  metaOperator: 'Virki',
  metaValue: 'Gildi',
  metaOperators: {
    exists: 'er til',
    missing: 'vantar',
    equals: 'er jafnt og',
    contains: 'inniheldur',
    regex: 'passar við (regluleg segð)',
    gt: 'stærra en',
    lt: 'minna en',
    before: 'fyrir',
    after: 'eftir',
  } as Record<string, string>,
  metaDatePlaceholder: 'ÁÁÁÁ-MM-DD',
  metaHelp: 'Aðeins skrár geta passað. Lína án merkis er ekki notuð.',
  metaBlocked: 'Þessi skilyrði þurfa ExifTool. Settu það upp eða fjarlægðu þau.',
  metaClear: 'Fjarlægja skilyrði',
  metaSeeSection: 'Sjá „Lýsigögn (ExifTool)“ hér fyrir ofan.',
  metaProblems: {
    invalidKey: 'Sláðu inn merki eins og Artist, EXIF:Model eða @taken.',
    barredGroup: 'Ekki er hægt að nota þennan hóp í skilyrði.',
    emptyValue: 'Sláðu inn gildi.',
    metaNumber: 'Sláðu inn tölu.',
    invalidDate: 'Sláðu inn gilda dagsetningu sem ÁÁÁÁ-MM-DD.',
  },
  metaChecked: (n: number) =>
    `lýsigögn athuguð í ${formatCount(n)} ${form(n, { one: 'skrá', other: 'skrám' })}`,
  metaLimit: (max: number) =>
    `stöðvað eftir að lýsigögn voru athuguð í ${formatCount(max)} ${form(max, { one: 'skrá', other: 'skrám' })} – þrengdu leitina`,
};
