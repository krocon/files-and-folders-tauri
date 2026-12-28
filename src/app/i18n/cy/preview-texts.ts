import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files, folders, form } from './words';

const bytesOf = (n: number) => `${formatCount(n)} ${form(n, { two: 'feit', other: 'beit' })}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Gweld – ${name}`,
  propertiesTitle: (name: string) => `Priodweddau – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Ffeil flaenorol (←)',
  next: 'Ffeil nesaf (→)',
  encoding: 'Amgodiad',
  auto: (detected: string | null) => (detected ? `Awto (${detected})` : 'Awto'),
  mode: 'Dangos fel',
  modes: { auto: 'Awtomatig', text: 'Testun', hex: 'Hecs' } as const,
  wrap: 'Amlapio llinellau',
  find: 'Canfod',
  findPlaceholder: 'Canfod yn y testun',
  findPrev: 'Cyfatebiad blaenorol (Shift+Enter)',
  findNext: 'Cyfatebiad nesaf (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Dim cyfatebiadau' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Ffitio',
  actual: '100 %',
  zoomIn: 'Chwyddo (+)',
  zoomOut: 'Lleihau (−)',
  close: 'Cau',
  copy: 'Copïo',
  copied: 'Copïwyd i’r clipfwrdd.',
  loading: 'Yn llwytho…',
  noFile: 'Rhowch y cyrchwr ar ffeil i’w gweld.',
  noFolder: 'Nid oes modd gweld ffolderi – defnyddiwch Priodweddau (Alt+Enter).',
  folder: 'Ffolder',
  other: 'Ffeil arbennig (dyfais, pibell neu soced) – heb ei hagor.',
  quickViewLabel: 'Rhagolwg cyflym',
  quickViewEmpty: 'Dim ffeil dan y cyrchwr.',
  quickViewClose: 'Cau’r rhagolwg cyflym',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Y cynnwys yw ${label}, er bod yr estyniad yn dweud .${ext}` : `Y cynnwys yw ${label}`,
  truncated: (shown: number, total: number) =>
    `Yn dangos y ${formatSize(shown)} cyntaf o ${formatSize(total)}`,
  lossy: 'Nid yw rhai beitiau’n ddilys yn yr amgodiad hwn (dangosir fel �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Methwyd dangos y ddelwedd.',
  // metadata (design 083 E-m)
  metaPane: 'Metadata',
  tabGeneral: 'Cyffredinol',
  tabMetadata: 'Metadata',
  metaTable: 'Metadata',
  metaFilter: 'Hidlo’r metadata',
  metaOrderFile: 'Trefn: fel yn y ffeil',
  metaOrderName: 'Trefn: tag A–Z',
  metaGroup: 'Grŵp',
  metaTag: 'Tag',
  metaValue: 'Gwerth',
  metaBinary: '(deuaidd)',
  metaCut: (value: string) => `${value} … (wedi’i fyrhau)`,
  metaNone: 'Nid oes metadata yn y ffeil hon.',
  metaUnreadable: 'Methwyd darllen metadata’r ffeil hon.',
  metaUnavailable: 'Nid yw metadata ar gael yma.',
  metaCopyValue: 'Copïo’r gwerth',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Copïo fel dalfan: ${placeholder}` : 'Copïo fel dalfan',
  // properties
  name: 'Enw',
  path: 'Llwybr',
  type: 'Math',
  size: 'Maint',
  bytes: (n: number) => bytesOf(n),
  created: 'Crëwyd',
  modified: 'Newidiwyd',
  accessed: 'Cyrchwyd',
  permissions: 'Caniatadau',
  owner: 'Perchennog',
  attributes: 'Priodoleddau',
  linkTarget: 'Targed y ddolen',
  dangling: '(targed ar goll)',
  readonly: 'Darllen yn unig',
  hidden: 'Cudd',
  system: 'System',
  archive: 'Archif',
  yes: 'ie',
  no: 'na',
  unknown: '–',
  calcSize: 'Cyfrifo',
  calculating: 'Yn cyfrifo…',
  cancel: 'Canslo',
  dirSizeSoFar: (bytes: number, f: number, dirs: number) =>
    `${formatSize(bytes)}\nmewn ${files(formatCount(f))}, ${folders(formatCount(dirs))} …`,
  dirSize: (bytes: number, f: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${bytesOf(bytes)})\n` +
    `mewn ${files(formatCount(f))}, ${folders(formatCount(dirs))}` +
    (unreadable ? `, ${formatCount(unreadable)} annarllenadwy` : ''),
  kinds: {
    file: 'Ffeil',
    directory: 'Ffolder',
    symlink: 'Dolen symbolaidd',
    unknown: 'Anhysbys',
  } as const,
  changeAttributes: 'Newid…',
  changeAttributesHint: 'Newid caniatadau, priodoleddau ac amserau (dyluniad 024)',
};
