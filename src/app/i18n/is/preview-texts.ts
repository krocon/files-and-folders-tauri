import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWordDat, folderWordDat, form } from './words';

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Skoða – ${name}`,
  propertiesTitle: (name: string) => `Eiginleikar – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Fyrri skrá (←)',
  next: 'Næsta skrá (→)',
  encoding: 'Stafakóðun',
  auto: (detected: string | null) => (detected ? `Sjálfvirkt (${detected})` : 'Sjálfvirkt'),
  mode: 'Sýna sem',
  modes: { auto: 'Sjálfvirkt', text: 'Texti', hex: 'Hex' } as const,
  wrap: 'Skipta línum',
  find: 'Finna',
  findPlaceholder: 'Finna í texta',
  findPrev: 'Fyrri samsvörun (Shift+Enter)',
  findNext: 'Næsta samsvörun (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Engin samsvörun' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Laga að glugga',
  actual: '100 %',
  zoomIn: 'Auka aðdrátt (+)',
  zoomOut: 'Minnka aðdrátt (−)',
  close: 'Loka',
  copy: 'Afrita',
  copied: 'Afritað á klippispjaldið.',
  loading: 'Hleð inn…',
  noFile: 'Settu bendilinn á skrá til að skoða hana.',
  noFolder: 'Ekki er hægt að skoða möppur – notaðu Eiginleika (Alt+Enter).',
  folder: 'Mappa',
  other: 'Sérstök skrá (tæki, pípa eða sökkull) – ekki opnuð.',
  quickViewLabel: 'Flýtiskoðun',
  quickViewEmpty: 'Engin skrá undir bendlinum.',
  quickViewClose: 'Loka flýtiskoðun',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Innihaldið er ${label} þótt endingin sé .${ext}` : `Innihaldið er ${label}`,
  truncated: (shown: number, total: number) =>
    `Sýni fyrstu ${formatSize(shown)} af ${formatSize(total)}`,
  lossy: 'Sum bæti eru ógild í þessari stafakóðun (sýnd sem �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Ekki var hægt að sýna myndina.',
  // metadata (design 083 E-m)
  metaPane: 'Lýsigögn',
  tabGeneral: 'Almennt',
  tabMetadata: 'Lýsigögn',
  metaTable: 'Lýsigögn',
  metaFilter: 'Sía lýsigögn',
  metaOrderFile: 'Röð: eins og í skránni',
  metaOrderName: 'Röð: merki A–Ö',
  metaGroup: 'Hópur',
  metaTag: 'Merki',
  metaValue: 'Gildi',
  metaBinary: '(tvíundagögn)',
  metaCut: (value: string) => `${value} … (stytt)`,
  metaNone: 'Þessi skrá hefur engin lýsigögn.',
  metaUnreadable: 'Ekki var hægt að lesa lýsigögn þessarar skrár.',
  metaUnavailable: 'Lýsigögn eru ekki tiltæk hér.',
  metaCopyValue: 'Afrita gildi',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Afrita sem staðgengil: ${placeholder}` : 'Afrita sem staðgengil',
  // properties
  name: 'Nafn',
  path: 'Slóð',
  type: 'Tegund',
  size: 'Stærð',
  bytes: (n: number) => `${formatCount(n)} bæti`,
  created: 'Stofnað',
  modified: 'Breytt',
  accessed: 'Opnað',
  permissions: 'Heimildir',
  owner: 'Eigandi',
  attributes: 'Eigindi',
  linkTarget: 'Vísar á',
  dangling: '(áfangastað vantar)',
  readonly: 'Skrifvarið',
  hidden: 'Falið',
  system: 'Kerfi',
  archive: 'Safnmerki',
  yes: 'já',
  no: 'nei',
  unknown: '–',
  calcSize: 'Reikna',
  calculating: 'Reikna…',
  cancel: 'Hætta við',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\ní ${formatCount(files)} ${fileWordDat(files)}, ${formatCount(dirs)} ${folderWordDat(dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} bæti)\n` +
    `í ${formatCount(files)} ${fileWordDat(files)}, ${formatCount(dirs)} ${folderWordDat(dirs)}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${form(unreadable, { one: 'ólæsilegt', other: 'ólæsileg' })}`
      : ''),
  kinds: {
    file: 'Skrá',
    directory: 'Mappa',
    symlink: 'Tákntengill',
    unknown: 'Óþekkt',
  } as const,
  changeAttributes: 'Breyta…',
  changeAttributesHint: 'Breyta heimildum, eigindum og tímum',
};
