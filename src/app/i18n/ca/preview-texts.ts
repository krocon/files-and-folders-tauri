import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const byteCount = (n: number) => `${formatCount(n)} ${n === 1 ? 'byte' : 'bytes'}`;

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'fitxer' : 'fitxers'}`;

const folders = (n: number) => `${formatCount(n)} ${n === 1 ? 'carpeta' : 'carpetes'}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Visualització – ${name}`,
  propertiesTitle: (name: string) => `Propietats – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Fitxer anterior (←)',
  next: 'Fitxer següent (→)',
  encoding: 'Codificació',
  auto: (detected: string | null) => (detected ? `Automàtica (${detected})` : 'Automàtica'),
  mode: 'Mostra com a',
  modes: { auto: 'Automàtic', text: 'Text', hex: 'Hexadecimal' } as const,
  wrap: 'Ajusta les línies',
  find: 'Cerca',
  findPlaceholder: 'Cerca al text',
  findPrev: 'Coincidència anterior (Shift+Enter)',
  findNext: 'Coincidència següent (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Cap coincidència' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Ajusta',
  actual: '100 %',
  zoomIn: 'Amplia (+)',
  zoomOut: 'Redueix (−)',
  close: 'Tanca',
  copy: 'Copia',
  copied: 'S’ha copiat al porta-retalls.',
  loading: 'S’està carregant…',
  noFile: 'Situeu el cursor en un fitxer per a visualitzar-lo.',
  noFolder: 'Les carpetes no es poden visualitzar: feu servir Propietats (Alt+Enter).',
  folder: 'Carpeta',
  other: 'Fitxer especial (dispositiu, conducte o sòcol): no s’obre.',
  quickViewLabel: 'Vista ràpida',
  quickViewEmpty: 'No hi ha cap fitxer sota el cursor.',
  quickViewClose: 'Tanca la vista ràpida',
  mismatch: (label: string, ext: string | null) =>
    ext ? `El contingut és ${label}, tot i que l’extensió és .${ext}` : `El contingut és ${label}`,
  truncated: (shown: number, total: number) =>
    `Es mostren els primers ${formatSize(shown)} de ${formatSize(total)}`,
  lossy: 'Alguns bytes no són vàlids en aquesta codificació (es mostren com a �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'No s’ha pogut mostrar la imatge.',
  metaPane: 'Metadades',
  tabGeneral: 'General',
  tabMetadata: 'Metadades',
  metaTable: 'Metadades',
  metaFilter: 'Filtra les metadades',
  metaOrderFile: 'Ordre: com al fitxer',
  metaOrderName: 'Ordre: etiqueta A–Z',
  metaGroup: 'Grup',
  metaTag: 'Etiqueta',
  metaValue: 'Valor',
  metaBinary: '(binari)',
  metaCut: (value: string) => `${value} … (escurçat)`,
  metaNone: 'Aquest fitxer no té metadades.',
  metaUnreadable: 'No s’han pogut llegir les metadades d’aquest fitxer.',
  metaUnavailable: 'Les metadades no estan disponibles aquí.',
  metaCopyValue: 'Copia el valor',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Copia com a variable: ${placeholder}` : 'Copia com a variable',
  name: 'Nom',
  path: 'Camí',
  type: 'Tipus',
  size: 'Mida',
  bytes: (n: number) => byteCount(n),
  created: 'Creació',
  modified: 'Modificació',
  accessed: 'Accés',
  permissions: 'Permisos',
  owner: 'Propietari',
  attributes: 'Atributs',
  linkTarget: 'Destinació de l’enllaç',
  dangling: '(la destinació no existeix)',
  readonly: 'Només lectura',
  hidden: 'Ocult',
  system: 'Sistema',
  archive: 'Arxiu',
  yes: 'sí',
  no: 'no',
  unknown: '–',
  calcSize: 'Calcula',
  calculating: 'S’està calculant…',
  cancel: 'Cancel·la',
  dirSizeSoFar: (bytes: number, f: number, d: number) =>
    `${formatSize(bytes)}\nen ${files(f)}, ${folders(d)} …`,
  dirSize: (bytes: number, f: number, d: number, unreadable: number) =>
    `${formatSize(bytes)} (${byteCount(bytes)})\n` +
    `en ${files(f)}, ${folders(d)}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${unreadable === 1 ? 'no llegible' : 'no llegibles'}`
      : ''),
  kinds: {
    file: 'Fitxer',
    directory: 'Carpeta',
    symlink: 'Enllaç simbòlic',
    unknown: 'Desconegut',
  } as const,
  changeAttributes: 'Canvia…',
  changeAttributesHint: 'Canvia els permisos, els atributs i les dates (design 024)',
};
