import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) => `${formatCount(n)} ${form(n, { one: 'mynd', other: 'myndir' })}`;

/** Texts of the image overview (design 074). */
export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Myndayfirlit',
  gridLabel: (folder: string) => `Myndir í ${folder}`,
  back: 'Loka',
  backTitle: 'Til baka í spjöldin (Mod+Shift+I eða Esc)',
  tree: 'Möpputré',
  treeTitle: 'Sýna eða fela möpputréð',
  treeLabel: 'Möppur',
  treeResize: 'Breidd möpputrésins',
  up: 'Yfirmappa',
  subfolders: 'Taka undirmöppur með',
  sortLabel: 'Röð',
  sorts: { name: 'Nafn', date: 'Dagsetning', size: 'Stærð', type: 'Tegund' } as Readonly<
    Record<string, string>
  >,
  filter: 'Sía',
  filterPlaceholder: 'Nafn inniheldur…',
  clearFilter: 'Hreinsa síuna',
  sizeLabel: 'Stærð flísa',
  smaller: 'Minni flísar (Mod+-)',
  larger: 'Stærri flísar (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} af ${formatCount(total)} ${form(total, { one: 'mynd', other: 'myndum' })}`,
  marked: (n: number, size: string) =>
    `${formatCount(n)} ${form(n, { one: 'merkt', other: 'merktar' })} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} af ${formatCount(n)}${marked ? ', merkt' : ''}`,
  loading: 'Leita að myndum…',
  empty: 'Engar myndir í þessari möppu.',
  emptyRecursive: 'Engar myndir í þessari möppu eða undirmöppum hennar.',
  emptyFilter: 'Engin mynd passar við síuna.',
  truncated: (n: number) =>
    `aðeins ${images(n)} ${form(n, { one: 'sýnd', other: 'sýndar' })} – hámarki náð`,
  unreadable: (n: number) =>
    `ekki var hægt að lesa ${formatCount(n)} ${form(n, { one: 'möppu', other: 'möppur' })}`,
  failed: (why: string) => `Ekki er hægt að sýna möppuna: ${why}`,
  notLocal: 'Myndayfirlitið virkar aðeins fyrir staðbundnar möppur.',
  notHere: 'Ekki tiltækt í myndayfirlitinu',
  noPreview: 'engin forskoðun',
  largeLabel: (name: string) => `Myndin ${name}`,
  close: 'Loka (Esc)',
  modeWindow: 'Í glugganum',
  modeScreen: 'Allur skjárinn',
  toggleMode: 'Gluggi eða allur skjárinn (F)',
  fit: 'Laga að glugga (Z)',
  actual: '100 % (Z)',
  previous: 'Fyrri mynd (←)',
  next: 'Næsta mynd (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Ekki er hægt að sýna þessa mynd.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
