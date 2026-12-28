import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { grouped } from './words';

const images = (n: number) => grouped(n, 'kuva', 'kuvaa');

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Kuvien yleisnäkymä',
  gridLabel: (folder: string) => `Kuvat kansiossa ${folder}`,
  back: 'Sulje',
  backTitle: 'Takaisin paneeleihin (Mod+Shift+I tai Esc)',
  tree: 'Kansiopuu',
  treeTitle: 'Näytä tai piilota kansiopuu',
  treeLabel: 'Kansiot',
  treeResize: 'Kansiopuun leveys',
  up: 'Yläkansio',
  subfolders: 'Myös alikansiot',
  sortLabel: 'Järjestys',
  sorts: { name: 'Nimi', date: 'Päiväys', size: 'Koko', type: 'Tyyppi' } as Readonly<
    Record<string, string>
  >,
  filter: 'Suodatin',
  filterPlaceholder: 'Nimi sisältää…',
  clearFilter: 'Tyhjennä suodatin',
  sizeLabel: 'Ruudun koko',
  smaller: 'Pienemmät ruudut (Mod+-)',
  larger: 'Suuremmat ruudut (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total ? `${images(total)} (${size})` : `${formatCount(shown)} / ${images(total)}`,
  marked: (n: number, size: string) => `${formatCount(n)} valittu (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} / ${formatCount(n)}${marked ? ', valittu' : ''}`,
  loading: 'Etsitään kuvia…',
  empty: 'Tässä kansiossa ei ole kuvia.',
  emptyRecursive: 'Tässä kansiossa tai sen alikansioissa ei ole kuvia.',
  emptyFilter: 'Mikään kuva ei vastaa suodatinta.',
  truncated: (n: number) => `raja: näytetään vain ${images(n)} alusta`,
  unreadable: (n: number) => `${grouped(n, 'kansiota', 'kansiota')} ei voitu lukea`,
  failed: (why: string) => `Kansiota ei voi näyttää: ${why}`,
  notLocal: 'Kuvien yleisnäkymä toimii vain paikallisissa kansioissa.',
  notHere: 'Ei käytettävissä kuvien yleisnäkymässä',
  noPreview: 'ei esikatselua',
  largeLabel: (name: string) => `Kuva ${name}`,
  close: 'Sulje (Esc)',
  modeWindow: 'Ikkunassa',
  modeScreen: 'Koko näytöllä',
  toggleMode: 'Ikkuna tai koko näyttö (F)',
  fit: 'Sovita (Z)',
  actual: '100 % (Z)',
  previous: 'Edellinen kuva (←)',
  next: 'Seuraava kuva (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Tätä kuvaa ei voi näyttää.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
