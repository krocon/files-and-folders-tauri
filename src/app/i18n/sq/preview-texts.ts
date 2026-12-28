import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => `${formatCount(n)} ${n === 1 ? 'skedar' : 'skedarë'}`;

const bytes = (n: number) => `${formatCount(n)} ${n === 1 ? 'bajt' : 'bajte'}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Shiko – ${name}`,
  propertiesTitle: (name: string) => `Vetitë – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Skedari i mëparshëm (←)',
  next: 'Skedari tjetër (→)',
  encoding: 'Kodimi',
  auto: (detected: string | null) => (detected ? `Automatik (${detected})` : 'Automatik'),
  mode: 'Shfaq si',
  modes: { auto: 'Automatik', text: 'Tekst', hex: 'Heks' } as const,
  wrap: 'Mbështill rreshtat',
  find: 'Gjej',
  findPlaceholder: 'Gjej në tekst',
  findPrev: 'Përputhja e mëparshme (Shift+Enter)',
  findNext: 'Përputhja tjetër (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Asnjë përputhje' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Përshtat',
  actual: '100 %',
  zoomIn: 'Zmadho (+)',
  zoomOut: 'Zvogëlo (−)',
  close: 'Mbyll',
  copy: 'Kopjo',
  copied: 'U kopjua në kujtesën e fragmenteve.',
  loading: 'Po ngarkohet…',
  noFile: 'Vendosni kursorin te një skedar për ta parë.',
  noFolder: 'Dosjet nuk mund të shihen këtu – përdorni Vetitë (Alt+Enter).',
  folder: 'Dosje',
  other: 'Skedar i veçantë (pajisje, pipe ose socket) – nuk hapet.',
  quickViewLabel: 'Pamja e shpejtë',
  quickViewEmpty: 'Nuk ka skedar nën kursor.',
  quickViewClose: 'Mbyll pamjen e shpejtë',
  mismatch: (label: string, ext: string | null) =>
    ext
      ? `Përmbajtja është ${label}, megjithëse prapashtesa thotë .${ext}`
      : `Përmbajtja është ${label}`,
  truncated: (shown: number, total: number) =>
    `Shfaqen ${formatSize(shown)} e para nga ${formatSize(total)}`,
  lossy: 'Disa bajte nuk janë të vlefshme në këtë kodim (shfaqen si �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Imazhi nuk u shfaq dot.',
  metaPane: 'Metadatat',
  tabGeneral: 'Të përgjithshme',
  tabMetadata: 'Metadatat',
  metaTable: 'Metadatat',
  metaFilter: 'Filtro metadatat',
  metaOrderFile: 'Renditja: si në skedar',
  metaOrderName: 'Renditja: etiketa A–Z',
  metaGroup: 'Grupi',
  metaTag: 'Etiketa',
  metaValue: 'Vlera',
  metaBinary: '(binare)',
  metaCut: (value: string) => `${value} … (shkurtuar)`,
  metaNone: 'Ky skedar nuk ka metadata.',
  metaUnreadable: 'Metadatat e këtij skedari nuk u lexuan dot.',
  metaUnavailable: 'Metadatat nuk janë të disponueshme këtu.',
  metaCopyValue: 'Kopjo vlerën',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopjo si vendmbajtës: ${placeholder}` : 'Kopjo si vendmbajtës',
  name: 'Emri',
  path: 'Shtegu',
  type: 'Lloji',
  size: 'Madhësia',
  bytes: (n: number) => bytes(n),
  created: 'Krijuar',
  modified: 'Ndryshuar',
  accessed: 'Qasja e fundit',
  permissions: 'Lejet',
  owner: 'Pronari',
  attributes: 'Atributet',
  linkTarget: 'Objektivi i lidhjes',
  dangling: '(objektivi mungon)',
  readonly: 'Vetëm për lexim',
  hidden: 'I fshehur',
  system: 'Sistemi',
  archive: 'Arkivi',
  yes: 'po',
  no: 'jo',
  unknown: '–',
  calcSize: 'Llogarit',
  calculating: 'Po llogaritet…',
  cancel: 'Anulo',
  dirSizeSoFar: (size: number, f: number, dirs: number) =>
    `${formatSize(size)}\nnë ${files(f)}, ${formatCount(dirs)} dosje …`,
  dirSize: (size: number, f: number, dirs: number, unreadable: number) =>
    `${formatSize(size)} (${bytes(size)})\n` +
    `në ${files(f)}, ${formatCount(dirs)} dosje` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${unreadable === 1 ? 'nuk lexohet' : 'nuk lexohen'}`
      : ''),
  kinds: {
    file: 'Skedar',
    directory: 'Dosje',
    symlink: 'Lidhje simbolike',
    unknown: 'I panjohur',
  } as const,
  changeAttributes: 'Ndrysho…',
  changeAttributesHint: 'Ndrysho lejet, atributet dhe kohët (design 024)',
};
