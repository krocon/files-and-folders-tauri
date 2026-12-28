import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const contents = (files: number, dirs: number) =>
  `${formatCount(files)} fitxategi, ${formatCount(dirs)} karpeta`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Ikusi – ${name}`,
  propertiesTitle: (name: string) => `Propietateak – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Aurreko fitxategia (←)',
  next: 'Hurrengo fitxategia (→)',
  encoding: 'Kodeketa',
  auto: (detected: string | null) => (detected ? `Automatikoa (${detected})` : 'Automatikoa'),
  mode: 'Erakutsi honela',
  modes: { auto: 'Automatikoa', text: 'Testua', hex: 'Hex' } as const,
  wrap: 'Itzulbiratu lerroak',
  find: 'Bilatu',
  findPlaceholder: 'Bilatu testuan',
  findPrev: 'Aurreko emaitza (Shift+Enter)',
  findNext: 'Hurrengo emaitza (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Emaitzarik ez' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Doitu',
  actual: '% 100',
  zoomIn: 'Handitu (+)',
  zoomOut: 'Txikitu (−)',
  close: 'Itxi',
  copy: 'Kopiatu',
  copied: 'Arbelera kopiatu da.',
  loading: 'Kargatzen…',
  noFile: 'Jarri kurtsorea fitxategi batean ikusteko.',
  noFolder: 'Karpetak ezin dira ikusi – erabili Propietateak (Alt+Enter).',
  folder: 'Karpeta',
  other: 'Fitxategi berezia (gailua, kanalizazioa edo socketa) – ez da ireki.',
  quickViewLabel: 'Ikuspegi bizkorra',
  quickViewEmpty: 'Ez dago fitxategirik kurtsorearen azpian.',
  quickViewClose: 'Itxi ikuspegi bizkorra',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Edukia ${label} da, luzapenak .${ext} badio ere` : `Edukia ${label} da`,
  truncated: (shown: number, total: number) =>
    `Lehen zatia erakusten: ${formatSize(shown)} / ${formatSize(total)}`,
  lossy: 'Byte batzuk ez dira baliozkoak kodeketa honetan (� gisa erakusten dira).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Ezin izan da irudia erakutsi.',
  // metadata (design 083 E-m)
  metaPane: 'Metadatuak',
  tabGeneral: 'Orokorra',
  tabMetadata: 'Metadatuak',
  metaTable: 'Metadatuak',
  metaFilter: 'Iragazi metadatuak',
  metaOrderFile: 'Ordena: fitxategian bezala',
  metaOrderName: 'Ordena: etiketa A–Z',
  metaGroup: 'Taldea',
  metaTag: 'Etiketa',
  metaValue: 'Balioa',
  metaBinary: '(bitarra)',
  metaCut: (value: string) => `${value} … (laburtuta)`,
  metaNone: 'Fitxategi honek ez du metadaturik.',
  metaUnreadable: 'Ezin izan dira fitxategi honen metadatuak irakurri.',
  metaUnavailable: 'Metadatuak ez daude hemen erabilgarri.',
  metaCopyValue: 'Kopiatu balioa',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopiatu leku-marka gisa: ${placeholder}` : 'Kopiatu leku-marka gisa',
  // properties
  name: 'Izena',
  path: 'Bide-izena',
  type: 'Mota',
  size: 'Tamaina',
  bytes: (n: number) => `${formatCount(n)} byte`,
  created: 'Sortze-data',
  modified: 'Aldatze-data',
  accessed: 'Atzitze-data',
  permissions: 'Baimenak',
  owner: 'Jabea',
  attributes: 'Atributuak',
  linkTarget: 'Estekaren helburua',
  dangling: '(helburua falta da)',
  readonly: 'Irakurtzeko soilik',
  hidden: 'Ezkutukoa',
  system: 'Sistemakoa',
  archive: 'Artxiboa',
  yes: 'bai',
  no: 'ez',
  unknown: '–',
  calcSize: 'Kalkulatu',
  calculating: 'Kalkulatzen…',
  cancel: 'Utzi',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\n${contents(files, dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} byte)\n` +
    contents(files, dirs) +
    (unreadable ? `, irakurri ezin direnak: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Fitxategia',
    directory: 'Karpeta',
    symlink: 'Esteka sinbolikoa',
    unknown: 'Ezezaguna',
  } as const,
  changeAttributes: 'Aldatu…',
  changeAttributesHint: 'Aldatu baimenak, atributuak eta datak (024 diseinua)',
};
