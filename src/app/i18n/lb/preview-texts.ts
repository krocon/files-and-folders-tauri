import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const inside = (files: number, dirs: number) =>
  `${files === 1 ? '1 Fichier' : `${formatCount(files)} Fichieren`}, ${dirs === 1 ? '1 Dossier' : `${formatCount(dirs)} Dossieren`}`;

/** Texts of the viewer, quick view and properties (central, i18n in 015). */
export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Ukucken – ${name}`,
  propertiesTitle: (name: string) => `Eegenschaften – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Virege Fichier (←)',
  next: 'Nächste Fichier (→)',
  encoding: 'Kodéierung',
  auto: (detected: string | null) => (detected ? `Auto (${detected})` : 'Auto'),
  mode: 'Weisen als',
  modes: { auto: 'Automatesch', text: 'Text', hex: 'Hex' } as const,
  wrap: 'Zeilen ëmbriechen',
  find: 'Sichen',
  findPlaceholder: 'Am Text sichen',
  findPrev: 'Viregen Treffer (Shift+Enter)',
  findNext: 'Nächsten Treffer (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Keng Treffer' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Upassen',
  actual: '100 %',
  zoomIn: 'Méi grouss (+)',
  zoomOut: 'Méi kleng (−)',
  close: 'Zoumaachen',
  copy: 'Kopéieren',
  copied: 'An d’Zwëschenoflag kopéiert.',
  loading: 'Gëtt gelueden…',
  noFile: 'Setzt de Cursor op e Fichier, fir en unzekucken.',
  noFolder: 'Dossiere kann een net ukucken – benotzt „Eegenschaften“ (Alt+Enter).',
  folder: 'Dossier',
  other: 'Spezialfichier (Apparat, Pipe oder Socket) – net opgemaach.',
  quickViewLabel: 'Schnellvirschau',
  quickViewEmpty: 'Kee Fichier ënnert dem Cursor.',
  quickViewClose: 'Schnellvirschau zoumaachen',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Den Inhalt ass ${label}, obwuel d’Extensioun .${ext} ass` : `Den Inhalt ass ${label}`,
  truncated: (shown: number, total: number) =>
    `Gewise ginn déi éischt ${formatSize(shown)} vun ${formatSize(total)}`,
  lossy: 'E puer Bytes sinn an dëser Kodéierung net valabel (als � gewisen).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'D’Bild konnt net gewise ginn.',
  // metadata (design 083 E-m)
  metaPane: 'Metadaten',
  tabGeneral: 'Allgemeng',
  tabMetadata: 'Metadaten',
  metaTable: 'Metadaten',
  metaFilter: 'Metadate filteren',
  metaOrderFile: 'Reiefolleg: wéi am Fichier',
  metaOrderName: 'Reiefolleg: Tag A–Z',
  metaGroup: 'Grupp',
  metaTag: 'Tag',
  metaValue: 'Wäert',
  metaBinary: '(binär)',
  metaCut: (value: string) => `${value} … (verkierzt)`,
  metaNone: 'Dëse Fichier huet keng Metadaten.',
  metaUnreadable: 'D’Metadate vun dësem Fichier konnten net gelies ginn.',
  metaUnavailable: 'Metadate sinn hei net disponibel.',
  metaCopyValue: 'Wäert kopéieren',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Als Platzhalter kopéieren: ${placeholder}` : 'Als Platzhalter kopéieren',
  // properties
  name: 'Numm',
  path: 'Pad',
  type: 'Typ',
  size: 'Gréisst',
  bytes: (n: number) => (n === 1 ? '1 Byte' : `${formatCount(n)} Bytes`),
  created: 'Ugeluecht',
  modified: 'Geännert',
  accessed: 'Leschten Zougrëff',
  permissions: 'Rechter',
  owner: 'Besëtzer',
  attributes: 'Attributer',
  linkTarget: 'Zil vum Link',
  dangling: '(Zil feelt)',
  readonly: 'Schreifgeschützt',
  hidden: 'Verstoppt',
  system: 'System',
  archive: 'Archiv',
  yes: 'jo',
  no: 'nee',
  unknown: '–',
  calcSize: 'Ausrechnen',
  calculating: 'Gëtt ausgerechent…',
  cancel: 'Ofbriechen',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\nan ${inside(files, dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} Bytes)\n` +
    `an ${inside(files, dirs)}` +
    (unreadable ? `, ${formatCount(unreadable)} net liesbar` : ''),
  kinds: {
    file: 'Fichier',
    directory: 'Dossier',
    symlink: 'Symbolesche Link',
    unknown: 'Onbekannt',
  } as const,
  changeAttributes: 'Änneren…',
  changeAttributesHint: 'Rechter, Attributer an Zäiten änneren (Design 024)',
};
