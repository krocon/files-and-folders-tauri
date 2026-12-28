import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, folders, form } from './words';

const bytesOf = (n: number) =>
  `${formatCount(n)} ${form(n, { one: 'baitas', few: 'baitai', other: 'baitų' })}`;
const inside = (f: number, dirs: number) =>
  `${files(f, formatCount(f))}, ${folders(dirs, formatCount(dirs))}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Peržiūra – ${name}`,
  propertiesTitle: (name: string) => `Savybės – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Ankstesnis failas (←)',
  next: 'Kitas failas (→)',
  encoding: 'Koduotė',
  auto: (detected: string | null) => (detected ? `Automatinė (${detected})` : 'Automatinė'),
  mode: 'Rodyti kaip',
  modes: { auto: 'Automatiškai', text: 'Tekstas', hex: 'Šešioliktainis' } as const,
  wrap: 'Laužyti eilutes',
  find: 'Ieškoti',
  findPlaceholder: 'Ieškoti tekste',
  findPrev: 'Ankstesnė atitiktis (Shift+Enter)',
  findNext: 'Kita atitiktis (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Atitikčių nėra' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Sutalpinti',
  actual: '100 %',
  zoomIn: 'Didinti (+)',
  zoomOut: 'Mažinti (−)',
  close: 'Uždaryti',
  copy: 'Kopijuoti',
  copied: 'Nukopijuota į iškarpinę.',
  loading: 'Įkeliama…',
  noFile: 'Pastatykite žymeklį ant failo, kad jį peržiūrėtumėte.',
  noFolder: 'Aplankų peržiūrėti negalima – naudokite „Savybės“ (Alt+Enter).',
  folder: 'Aplankas',
  other: 'Specialusis failas (įrenginys, konvejeris arba lizdas) – neatidaryta.',
  quickViewLabel: 'Greitoji peržiūra',
  quickViewEmpty: 'Žymeklis yra ne ant failo.',
  quickViewClose: 'Uždaryti greitąją peržiūrą',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Turinys yra ${label}, nors plėtinys – .${ext}` : `Turinys yra ${label}`,
  truncated: (shown: number, total: number) =>
    `Rodoma pradžia: ${formatSize(shown)} iš ${formatSize(total)}`,
  lossy: 'Kai kurie baitai šioje koduotėje netinkami (rodomi kaip �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Paveikslėlio parodyti nepavyko.',
  metaPane: 'Metaduomenys',
  tabGeneral: 'Bendra',
  tabMetadata: 'Metaduomenys',
  metaTable: 'Metaduomenys',
  metaFilter: 'Filtruoti metaduomenis',
  metaOrderFile: 'Tvarka: kaip faile',
  metaOrderName: 'Tvarka: gairės A–Ž',
  metaGroup: 'Grupė',
  metaTag: 'Gairė',
  metaValue: 'Reikšmė',
  metaBinary: '(dvejetainė)',
  metaCut: (value: string) => `${value} … (sutrumpinta)`,
  metaNone: 'Šis failas metaduomenų neturi.',
  metaUnreadable: 'Šio failo metaduomenų perskaityti nepavyko.',
  metaUnavailable: 'Metaduomenys čia neprieinami.',
  metaCopyValue: 'Kopijuoti reikšmę',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopijuoti kaip vietaženklį: ${placeholder}` : 'Kopijuoti kaip vietaženklį',
  name: 'Pavadinimas',
  path: 'Kelias',
  type: 'Tipas',
  size: 'Dydis',
  bytes: (n: number) => bytesOf(n),
  created: 'Sukurta',
  modified: 'Pakeista',
  accessed: 'Paskutinė prieiga',
  permissions: 'Teisės',
  owner: 'Savininkas',
  attributes: 'Atributai',
  linkTarget: 'Nuorodos paskirtis',
  dangling: '(paskirties nėra)',
  readonly: 'Tik skaityti',
  hidden: 'Paslėptas',
  system: 'Sisteminis',
  archive: 'Archyvinis',
  yes: 'taip',
  no: 'ne',
  unknown: '–',
  calcSize: 'Apskaičiuoti',
  calculating: 'Skaičiuojama…',
  cancel: 'Atšaukti',
  dirSizeSoFar: (bytes: number, f: number, dirs: number) =>
    `${formatSize(bytes)}\n${inside(f, dirs)} …`,
  dirSize: (bytes: number, f: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${bytesOf(bytes)})\n${inside(f, dirs)}` +
    (unreadable ? `, neperskaitoma: ${formatCount(unreadable)}` : ''),
  kinds: {
    file: 'Failas',
    directory: 'Aplankas',
    symlink: 'Simbolinė nuoroda',
    unknown: 'Nežinomas',
  } as const,
  changeAttributes: 'Keisti…',
  changeAttributesHint: 'Keisti teises, atributus ir laiką',
};
