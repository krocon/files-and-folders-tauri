import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const bytesWord = (n: number) =>
  `${formatCount(n)} ${form(n, { zero: 'baitu', one: 'baits', other: 'baiti' })}`;
/** “12 failos, 3 mapēs”. */
const inside = (files: number, dirs: number) =>
  `${formatCount(files)} ${form(files, { one: 'failā', other: 'failos' })}, ${formatCount(dirs)} ${form(
    dirs,
    { one: 'mapē', other: 'mapēs' },
  )}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Skatīt – ${name}`,
  propertiesTitle: (name: string) => `Rekvizīti – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Iepriekšējais fails (←)',
  next: 'Nākamais fails (→)',
  encoding: 'Kodējums',
  auto: (detected: string | null) => (detected ? `Automātiski (${detected})` : 'Automātiski'),
  mode: 'Rādīt kā',
  modes: { auto: 'Automātiski', text: 'Teksts', hex: 'Hex' } as const,
  wrap: 'Aplauzt rindas',
  find: 'Meklēt',
  findPlaceholder: 'Meklēt tekstā',
  findPrev: 'Iepriekšējā atbilstība (Shift+Enter)',
  findNext: 'Nākamā atbilstība (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Nav atbilstību' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Pielāgot',
  actual: '100 %',
  zoomIn: 'Tuvināt (+)',
  zoomOut: 'Tālināt (−)',
  close: 'Aizvērt',
  copy: 'Kopēt',
  copied: 'Nokopēts starpliktuvē.',
  loading: 'Ielādē…',
  noFile: 'Novietojiet kursoru uz faila, lai to skatītu.',
  noFolder: 'Mapes nevar skatīt – izmantojiet „Rekvizīti” (Alt+Enter).',
  folder: 'Mape',
  other: 'Īpašs fails (ierīce, konveijers vai ligzda) – netiek atvērts.',
  quickViewLabel: 'Ātrais skats',
  quickViewEmpty: 'Zem kursora nav faila.',
  quickViewClose: 'Aizvērt ātro skatu',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Saturs ir ${label}, lai gan paplašinājums ir .${ext}` : `Saturs ir ${label}`,
  truncated: (shown: number, total: number) =>
    `Parādīti pirmie ${formatSize(shown)} no ${formatSize(total)}`,
  lossy: 'Daži baiti šajā kodējumā nav derīgi (parādīti kā �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Attēlu nevarēja parādīt.',
  metaPane: 'Metadati',
  tabGeneral: 'Vispārīgi',
  tabMetadata: 'Metadati',
  metaTable: 'Metadati',
  metaFilter: 'Filtrēt metadatus',
  metaOrderFile: 'Secība: kā failā',
  metaOrderName: 'Secība: tagi A–Z',
  metaGroup: 'Grupa',
  metaTag: 'Tags',
  metaValue: 'Vērtība',
  metaBinary: '(bināra)',
  metaCut: (value: string) => `${value} … (saīsināts)`,
  metaNone: 'Šim failam nav metadatu.',
  metaUnreadable: 'Šī faila metadatus nevarēja nolasīt.',
  metaUnavailable: 'Metadati šeit nav pieejami.',
  metaCopyValue: 'Kopēt vērtību',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopēt kā vietturi: ${placeholder}` : 'Kopēt kā vietturi',
  // properties
  name: 'Nosaukums',
  path: 'Ceļš',
  type: 'Tips',
  size: 'Lielums',
  bytes: (n: number) => bytesWord(n),
  created: 'Izveidots',
  modified: 'Modificēts',
  accessed: 'Pēdējā piekļuve',
  permissions: 'Atļaujas',
  owner: 'Īpašnieks',
  attributes: 'Atribūti',
  linkTarget: 'Saites mērķis',
  dangling: '(mērķa trūkst)',
  readonly: 'Tikai lasāms',
  hidden: 'Slēpts',
  system: 'Sistēmas',
  archive: 'Arhivējams',
  yes: 'jā',
  no: 'nē',
  unknown: '–',
  calcSize: 'Aprēķināt',
  calculating: 'Aprēķina…',
  cancel: 'Atcelt',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\n${inside(files, dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${bytesWord(bytes)})\n` +
    inside(files, dirs) +
    (unreadable ? `, nav nolasāmi: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Fails',
    directory: 'Mape',
    symlink: 'Simboliskā saite',
    unknown: 'Nezināms',
  } as const,
  changeAttributes: 'Mainīt…',
  changeAttributesHint: 'Mainīt atļaujas, atribūtus un laikus (design 024)',
};
