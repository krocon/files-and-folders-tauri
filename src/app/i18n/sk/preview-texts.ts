import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const inFiles = (n: number) => `${formatCount(n)} ${form(n, { one: 'súbore', other: 'súboroch' })}`;
const inFolders = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'priečinku', other: 'priečinkoch' })}`;
const byteCount = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'bajt', few: 'bajty', other: 'bajtov' })}`;

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Zobrazenie – ${name}`,
  propertiesTitle: (name: string) => `Vlastnosti – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Predchádzajúci súbor (←)',
  next: 'Nasledujúci súbor (→)',
  encoding: 'Kódovanie',
  auto: (detected: string | null) => (detected ? `Automaticky (${detected})` : 'Automaticky'),
  mode: 'Zobraziť ako',
  modes: { auto: 'Automaticky', text: 'Text', hex: 'Hex' } as const,
  wrap: 'Zalamovať riadky',
  find: 'Hľadať',
  findPlaceholder: 'Hľadať v texte',
  findPrev: 'Predchádzajúci výskyt (Shift+Enter)',
  findNext: 'Nasledujúci výskyt (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Žiadne výskyty' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Prispôsobiť',
  actual: '100 %',
  zoomIn: 'Priblížiť (+)',
  zoomOut: 'Oddialiť (−)',
  close: 'Zavrieť',
  copy: 'Kopírovať',
  copied: 'Skopírované do schránky.',
  loading: 'Načítava sa…',
  noFile: 'Umiestnite kurzor na súbor, ktorý chcete zobraziť.',
  noFolder: 'Priečinky nemožno zobraziť – použite Vlastnosti (Alt+Enter).',
  folder: 'Priečinok',
  other: 'Špeciálny súbor (zariadenie, rúra alebo socket) – neotvorený.',
  quickViewLabel: 'Rýchly náhľad',
  quickViewEmpty: 'Pod kurzorom nie je žiadny súbor.',
  quickViewClose: 'Zavrieť rýchly náhľad',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Obsah je ${label}, hoci prípona hovorí .${ext}` : `Obsah je ${label}`,
  truncated: (shown: number, total: number) =>
    `Zobrazuje sa prvých ${formatSize(shown)} z ${formatSize(total)}`,
  lossy: 'Niektoré bajty nie sú v tomto kódovaní platné (zobrazené ako �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Obrázok sa nepodarilo zobraziť.',
  // metadata (design 083 E-m)
  metaPane: 'Metaúdaje',
  tabGeneral: 'Všeobecné',
  tabMetadata: 'Metaúdaje',
  metaTable: 'Metaúdaje',
  metaFilter: 'Filtrovať metaúdaje',
  metaOrderFile: 'Poradie: ako v súbore',
  metaOrderName: 'Poradie: značka A–Z',
  metaGroup: 'Skupina',
  metaTag: 'Značka',
  metaValue: 'Hodnota',
  metaBinary: '(binárne)',
  metaCut: (value: string) => `${value} … (skrátené)`,
  metaNone: 'Tento súbor nemá žiadne metaúdaje.',
  metaUnreadable: 'Metaúdaje tohto súboru sa nepodarilo prečítať.',
  metaUnavailable: 'Metaúdaje tu nie sú dostupné.',
  metaCopyValue: 'Kopírovať hodnotu',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopírovať ako zástupný znak: ${placeholder}` : 'Kopírovať ako zástupný znak',
  // properties
  name: 'Názov',
  path: 'Cesta',
  type: 'Typ',
  size: 'Veľkosť',
  bytes: (n: number) => byteCount(n),
  created: 'Vytvorené',
  modified: 'Zmenené',
  accessed: 'Posledný prístup',
  permissions: 'Oprávnenia',
  owner: 'Vlastník',
  attributes: 'Atribúty',
  linkTarget: 'Cieľ odkazu',
  dangling: '(cieľ chýba)',
  readonly: 'Iba na čítanie',
  hidden: 'Skrytý',
  system: 'Systémový',
  archive: 'Archív',
  yes: 'áno',
  no: 'nie',
  unknown: '–',
  calcSize: 'Vypočítať',
  calculating: 'Počíta sa…',
  cancel: 'Zrušiť',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\nv ${inFiles(files)}, ${inFolders(dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${byteCount(bytes)})\n` +
    `v ${inFiles(files)}, ${inFolders(dirs)}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${form(unreadable, {
          one: 'nečitateľná položka',
          few: 'nečitateľné položky',
          other: 'nečitateľných položiek',
        })}`
      : ''),
  kinds: {
    file: 'Súbor',
    directory: 'Priečinok',
    symlink: 'Symbolický odkaz',
    unknown: 'Neznámy',
  } as const,
  changeAttributes: 'Zmeniť…',
  changeAttributesHint: 'Zmeniť oprávnenia, atribúty a časy (design 024)',
};
