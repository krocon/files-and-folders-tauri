import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { grouped } from './words';

const inFiles = (files: number, dirs: number) =>
  `${grouped(files, 'tiedosto', 'tiedostoa')}, ${grouped(dirs, 'kansio', 'kansiota')}`;

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Näytä – ${name}`,
  propertiesTitle: (name: string) => `Ominaisuudet – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Edellinen tiedosto (←)',
  next: 'Seuraava tiedosto (→)',
  encoding: 'Koodaus',
  auto: (detected: string | null) => (detected ? `Automaattinen (${detected})` : 'Automaattinen'),
  mode: 'Näytä muodossa',
  modes: { auto: 'Automaattinen', text: 'Teksti', hex: 'Heksa' } as const,
  wrap: 'Rivitä pitkät rivit',
  find: 'Etsi',
  findPlaceholder: 'Etsi tekstistä',
  findPrev: 'Edellinen osuma (Shift+Enter)',
  findNext: 'Seuraava osuma (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Ei osumia' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Sovita',
  actual: '100 %',
  zoomIn: 'Lähennä (+)',
  zoomOut: 'Loitonna (−)',
  close: 'Sulje',
  copy: 'Kopioi',
  copied: 'Kopioitu leikepöydälle.',
  loading: 'Ladataan…',
  noFile: 'Näytä tiedosto siirtämällä kohdistin siihen.',
  noFolder: 'Kansioita ei voi näyttää – käytä Ominaisuuksia (Alt+Enter).',
  folder: 'Kansio',
  other: 'Erikoistiedosto (laite, putki tai pistoke) – ei avattu.',
  quickViewLabel: 'Pikakatselu',
  quickViewEmpty: 'Kohdistin ei ole tiedostossa.',
  quickViewClose: 'Sulje pikakatselu',
  mismatch: (label: string, ext: string | null) =>
    ext ? `Sisältö on ${label}, vaikka tunniste on .${ext}` : `Sisältö on ${label}`,
  truncated: (shown: number, total: number) =>
    `Näytetään alusta ${formatSize(shown)}, koko ${formatSize(total)}`,
  lossy: 'Osa tavuista ei kelpaa tässä koodauksessa (näytetään merkkinä �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Kuvaa ei voitu näyttää.',
  // metadata (design 083 E-m)
  metaPane: 'Metatiedot',
  tabGeneral: 'Yleiset',
  tabMetadata: 'Metatiedot',
  metaTable: 'Metatiedot',
  metaFilter: 'Suodata metatietoja',
  metaOrderFile: 'Järjestys: kuten tiedostossa',
  metaOrderName: 'Järjestys: tagi A–Ö',
  metaGroup: 'Ryhmä',
  metaTag: 'Tagi',
  metaValue: 'Arvo',
  metaBinary: '(binaari)',
  metaCut: (value: string) => `${value} … (lyhennetty)`,
  metaNone: 'Tässä tiedostossa ei ole metatietoja.',
  metaUnreadable: 'Tämän tiedoston metatietoja ei voitu lukea.',
  metaUnavailable: 'Metatiedot eivät ole käytettävissä täällä.',
  metaCopyValue: 'Kopioi arvo',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder ? `Kopioi paikkamerkkinä: ${placeholder}` : 'Kopioi paikkamerkkinä',
  // properties
  name: 'Nimi',
  path: 'Polku',
  type: 'Tyyppi',
  size: 'Koko',
  bytes: (n: number) => grouped(n, 'tavu', 'tavua'),
  created: 'Luotu',
  modified: 'Muokattu',
  accessed: 'Käytetty',
  permissions: 'Oikeudet',
  owner: 'Omistaja',
  attributes: 'Määritteet',
  linkTarget: 'Linkin kohde',
  dangling: '(kohde puuttuu)',
  readonly: 'Vain luku',
  hidden: 'Piilotettu',
  system: 'Järjestelmä',
  archive: 'Arkistoitava',
  yes: 'kyllä',
  no: 'ei',
  unknown: '–',
  calcSize: 'Laske',
  calculating: 'Lasketaan…',
  cancel: 'Peruuta',
  dirSizeSoFar: (bytes: number, files: number, dirs: number) =>
    `${formatSize(bytes)}\n${inFiles(files, dirs)} …`,
  dirSize: (bytes: number, files: number, dirs: number, unreadable: number) =>
    `${formatSize(bytes)} (${grouped(bytes, 'tavu', 'tavua')})\n` +
    inFiles(files, dirs) +
    (unreadable ? `, ${formatCount(unreadable)} ei luettavissa` : ''),
  kinds: {
    file: 'Tiedosto',
    directory: 'Kansio',
    symlink: 'Symbolinen linkki',
    unknown: 'Tuntematon',
  } as const,
  changeAttributes: 'Muuta…',
  changeAttributesHint: 'Muuta oikeuksia, määritteitä ja aikoja',
};
