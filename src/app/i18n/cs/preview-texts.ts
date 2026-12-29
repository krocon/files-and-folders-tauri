import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, folderWord, form } from './words';

const fileCount = (n: number) => `${formatCount(n)} ${fileWord(n)}`;
const folderCount = (n: number) => `${formatCount(n)} ${folderWord(n)}`;
const byteWord = (n: number) => form(n, { one: 'bajt', few: 'bajty', other: 'bajtů' });

/** Texty prohlížeče, rychlého náhledu a vlastností. */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Zobrazení – ${name}`,
  propertiesTitle: (name: string) => `Vlastnosti – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Předchozí soubor (←)',
  next: 'Další soubor (→)',
  encoding: 'Kódování',
  auto: (detected: string | null) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Zobrazit jako',
  modes: { auto: 'Automaticky', text: 'Text', hex: 'Hex' } as const,
  wrap: 'Zalamovat řádky',
  find: 'Najít',
  findPlaceholder: 'Najít v textu',
  findPrev: 'Předchozí shoda (Shift+Enter)',
  findNext: 'Další shoda (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Žádné shody' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Přizpůsobit',
  actual: '100 %',
  zoomIn: 'Zvětšit (+)',
  zoomOut: 'Zmenšit (−)',
  close: 'Zavřít',
  copy: 'Kopírovat',
  copied: 'Zkopírováno do schránky.',
  loading: 'Načítání…',
  noFile: 'Umístěte kurzor na soubor, který chcete zobrazit.',
  noFolder: 'Složky nelze zobrazit – použijte Vlastnosti (Alt+Enter).',
  folder: 'Složka',
  other: 'Speciální soubor (zařízení, roura nebo socket) – neotevřeno.',
  quickViewLabel: 'Rychlý náhled',
  quickViewEmpty: 'Pod kurzorem není žádný soubor.',
  quickViewClose: 'Zavřít rychlý náhled',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Obsah je ${label}, ačkoli přípona říká .${ext}` : `Obsah je ${label}`,
  truncated: (shown: number, total: number) =>
    `Zobrazeno prvních ${formatSize(shown)} z ${formatSize(total)}`,
  lossy: 'Některé bajty nejsou v tomto kódování platné (zobrazeny jako �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Obrázek se nepodařilo zobrazit.',
  // metadata (design 083 E-m)
  metaPane: 'Metadata',
  tabGeneral: 'Obecné',
  tabMetadata: 'Metadata',
  metaTable: 'Metadata',
  metaFilter: 'Filtrovat metadata',
  metaOrderFile: 'Řazení: jako v souboru',
  metaOrderName: 'Řazení: tag A–Z',
  metaGroup: 'Skupina',
  metaTag: 'Tag',
  metaValue: 'Hodnota',
  metaBinary: '(binární)',
  metaCut: (value: string) => `${value} … (zkráceno)`,
  metaNone: 'Tento soubor nemá žádná metadata.',
  metaUnreadable: 'Metadata tohoto souboru se nepodařilo přečíst.',
  metaUnavailable: 'Metadata zde nejsou dostupná.',
  metaCopyValue: 'Kopírovat hodnotu',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder
      ? `Kopírovat jako zástupný symbol: ${placeholder}`
      : 'Kopírovat jako zástupný symbol',
  // properties
  name: 'Název',
  path: 'Cesta',
  type: 'Typ',
  size: 'Velikost',
  bytes: (n: number) => `${formatCount(n)} ${byteWord(n)}`,
  created: 'Vytvořeno',
  modified: 'Změněno',
  accessed: 'Poslední přístup',
  permissions: 'Oprávnění',
  owner: 'Vlastník',
  attributes: 'Atributy',
  linkTarget: 'Cíl odkazu',
  dangling: '(cíl chybí)',
  readonly: 'Jen pro čtení',
  hidden: 'Skrytý',
  system: 'Systémový',
  archive: 'Archivovat',
  yes: 'ano',
  no: 'ne',
  unknown: '–',
  calcSize: 'Spočítat',
  calculating: 'Počítání…',
  cancel: 'Zrušit',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\n${fileCount(files)}, ${folderCount(dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} ${byteWord(bytes)})\n` +
    `${fileCount(files)}, ${folderCount(dirs)}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${form(unreadable, { one: 'nečitelná', few: 'nečitelné', other: 'nečitelných' })}`
      : ''),
  kinds: {
    file: 'Soubor',
    directory: 'Složka',
    symlink: 'Symbolický odkaz',
    unknown: 'Neznámé',
  } as const,
  changeAttributes: 'Změnit…',
  changeAttributesHint: 'Změnit oprávnění, atributy a časy (design 024)',
};
