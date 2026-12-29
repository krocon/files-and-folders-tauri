import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as filesOf, folders } from './words';

const bytesOf = counted('byte', 'bytes');
const content = (files: number, dirs: number) =>
  `${filesOf(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Ara – ${name}`,
  propertiesTitle: (name: string) => `Proprjetajiet – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Fajl preċedenti (←)',
  next: 'Fajl li jmiss (→)',
  encoding: 'Kodifikazzjoni',
  auto: (detected: string | null) => (detected ? `Awtomatika (${detected})` : 'Awtomatika'),
  mode: 'Uri bħala',
  modes: { auto: 'Awtomatiku', text: 'Test', hex: 'Hex' } as const,
  wrap: 'Kisser il-linji t-twal',
  find: 'Fittex',
  findPlaceholder: 'Fittex fit-test',
  findPrev: 'Riżultat preċedenti (Shift+Enter)',
  findNext: 'Riżultat li jmiss (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'L-ebda riżultat' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Addatta',
  actual: '100 %',
  zoomIn: 'Kabbar (+)',
  zoomOut: 'Ċekken (−)',
  close: 'Agħlaq',
  copy: 'Ikkopja',
  copied: 'Ikkopjat fil-clipboard.',
  loading: 'Qed jitgħabba…',
  noFile: 'Poġġi l-kursur fuq fajl biex tarah.',
  noFolder: 'Il-folders ma jistgħux jintwerew hawn – uża Proprjetajiet (Alt+Enter).',
  folder: 'Folder',
  other: 'Fajl speċjali (apparat, pipe jew socket) – ma nfetaħx.',
  quickViewLabel: 'Dehra rapida',
  quickViewEmpty: 'L-ebda fajl taħt il-kursur.',
  quickViewClose: 'Agħlaq id-dehra rapida',
  mismatch: (label: string, ext: string | null) =>
    ext
      ? `Il-kontenut huwa ${label}, għalkemm l-estensjoni tgħid .${ext}`
      : `Il-kontenut huwa ${label}`,
  truncated: (shown: number, total: number) =>
    `Qed jintwerew l-ewwel ${formatSize(shown)} minn ${formatSize(total)}`,
  lossy: 'Xi bytes mhumiex validi f’din il-kodifikazzjoni (murija bħala �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'L-immaġni ma setgħetx tintwera.',
  // metadata (design 083 E-m)
  metaPane: 'Metadata',
  tabGeneral: 'Ġenerali',
  tabMetadata: 'Metadata',
  metaTable: 'Metadata',
  metaFilter: 'Iffiltra l-metadata',
  metaOrderFile: 'Ordni: bħal fil-fajl',
  metaOrderName: 'Ordni: tag A–Z',
  metaGroup: 'Grupp',
  metaTag: 'Tag',
  metaValue: 'Valur',
  metaBinary: '(binarju)',
  metaCut: (value: string) => `${value} … (imqassar)`,
  metaNone: 'Dan il-fajl m’għandux metadata.',
  metaUnreadable: 'Il-metadata ta’ dan il-fajl ma setgħetx tinqara.',
  metaUnavailable: 'Il-metadata mhijiex disponibbli hawn.',
  metaCopyValue: 'Ikkopja l-valur',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Ikkopja bħala placeholder: ${placeholder}` : 'Ikkopja bħala placeholder',
  // properties
  name: 'Isem',
  path: 'Mogħdija',
  type: 'Tip',
  size: 'Daqs',
  bytes: (n: number) => bytesOf(n, formatCount(n)),
  created: 'Maħluq',
  modified: 'Immodifikat',
  accessed: 'Aċċessat',
  permissions: 'Permessi',
  owner: 'Sid',
  attributes: 'Attributi',
  linkTarget: 'Destinazzjoni tal-link',
  dangling: '(id-destinazzjoni nieqsa)',
  readonly: 'Għall-qari biss',
  hidden: 'Moħbi',
  system: 'Sistema',
  archive: 'Arkivju',
  yes: 'iva',
  no: 'le',
  unknown: '–',
  calcSize: 'Ikkalkula',
  calculating: 'Qed jikkalkula…',
  cancel: 'Ikkanċella',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\nf’${content(files, dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${bytesOf(bytes, formatCount(bytes))})\n` +
    `f’${content(files, dirs)}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${unreadable === 1 ? 'ma jinqarax' : 'ma jinqrawx'}`
      : ''),
  kinds: {
    file: 'Fajl',
    directory: 'Folder',
    symlink: 'Link simboliku',
    unknown: 'Mhux magħruf',
  } as const,
  changeAttributes: 'Biddel…',
  changeAttributesHint: 'Biddel il-permessi, l-attributi u l-ħinijiet (design 024)',
};
