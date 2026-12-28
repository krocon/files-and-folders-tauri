import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, files as countFiles, folders, form } from './words';

const countBytes = (n: number) => counted('octet', 'octeți')(n, formatCount(n));

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Vizualizare – ${name}`,
  propertiesTitle: (name: string) => `Proprietăți – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Fișierul anterior (←)',
  next: 'Fișierul următor (→)',
  encoding: 'Codificare',
  auto: (detected: string | null) => (detected ? `Automat (${detected})` : 'Automat'),
  mode: 'Afișează ca',
  modes: { auto: 'Automat', text: 'Text', hex: 'Hexazecimal' } as const,
  wrap: 'Încadrează liniile',
  find: 'Caută',
  findPlaceholder: 'Caută în text',
  findPrev: 'Potrivirea anterioară (Shift+Enter)',
  findNext: 'Potrivirea următoare (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Nicio potrivire' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Potrivește',
  actual: '100 %',
  zoomIn: 'Mărește (+)',
  zoomOut: 'Micșorează (−)',
  close: 'Închide',
  copy: 'Copiază',
  copied: 'Copiat în clipboard.',
  loading: 'Se încarcă…',
  noFile: 'Puneți cursorul pe un fișier pentru a-l vizualiza.',
  noFolder: 'Dosarele nu pot fi vizualizate – folosiți Proprietăți (Alt+Enter).',
  folder: 'Dosar',
  other: 'Fișier special (dispozitiv, pipe sau socket) – nu se deschide.',
  quickViewLabel: 'Vizualizare rapidă',
  quickViewEmpty: 'Niciun fișier sub cursor.',
  quickViewClose: 'Închide vizualizarea rapidă',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Conținutul este ${label}, deși extensia este .${ext}` : `Conținutul este ${label}`,
  truncated: (shown: number, total: number) =>
    `Se afișează primii ${formatSize(shown)} din ${formatSize(total)}`,
  lossy: 'Unii octeți nu sunt valizi în această codificare (afișați ca �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Imaginea nu a putut fi afișată.',
  metaPane: 'Metadate',
  tabGeneral: 'General',
  tabMetadata: 'Metadate',
  metaTable: 'Metadate',
  metaFilter: 'Filtrează metadatele',
  metaOrderFile: 'Ordine: ca în fișier',
  metaOrderName: 'Ordine: etichetă A–Z',
  metaGroup: 'Grup',
  metaTag: 'Etichetă',
  metaValue: 'Valoare',
  metaBinary: '(binar)',
  metaCut: (value: string) => `${value} … (scurtat)`,
  metaNone: 'Acest fișier nu are metadate.',
  metaUnreadable: 'Metadatele acestui fișier nu au putut fi citite.',
  metaUnavailable: 'Metadatele nu sunt disponibile aici.',
  metaCopyValue: 'Copiază valoarea',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Copiază ca substituent: ${placeholder}` : 'Copiază ca substituent',
  name: 'Nume',
  path: 'Cale',
  type: 'Tip',
  size: 'Dimensiune',
  bytes: (n: number) => countBytes(n),
  created: 'Creat',
  modified: 'Modificat',
  accessed: 'Accesat',
  permissions: 'Permisiuni',
  owner: 'Proprietar',
  attributes: 'Atribute',
  linkTarget: 'Ținta legăturii',
  dangling: '(ținta lipsește)',
  readonly: 'Doar citire',
  hidden: 'Ascuns',
  system: 'Sistem',
  archive: 'Arhivă',
  yes: 'da',
  no: 'nu',
  unknown: '–',
  calcSize: 'Calculează',
  calculating: 'Se calculează…',
  cancel: 'Anulează',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\nîn ${countFiles(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${countBytes(bytes)})\n` +
    `în ${countFiles(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${form(unreadable, { one: 'necitibil', other: 'necitibile' })}`
      : ''),
  kinds: {
    file: 'Fișier',
    directory: 'Dosar',
    symlink: 'Legătură simbolică',
    unknown: 'Necunoscut',
  } as const,
  changeAttributes: 'Modifică…',
  changeAttributesHint: 'Modifică permisiunile, atributele și datele (design 024)',
};
