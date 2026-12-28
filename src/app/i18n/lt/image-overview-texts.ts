import { formatCount } from '../../shared/format';
import type { IMAGE_OVERVIEW_EN } from '../../features/imageoverview/image-overview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const images = (n: number) =>
  `${formatCount(n)} ${form(n, {
    one: 'paveikslėlis',
    few: 'paveikslėliai',
    other: 'paveikslėlių',
  })}`;

export const imageOverview: PartialTranslation<typeof IMAGE_OVERVIEW_EN> = {
  region: 'Paveikslėlių apžvalga',
  gridLabel: (folder: string) => `Paveikslėliai aplanke ${folder}`,
  back: 'Uždaryti',
  backTitle: 'Grįžti į skydelius (Mod+Shift+I arba Esc)',
  tree: 'Aplankų medis',
  treeTitle: 'Rodyti arba slėpti aplankų medį',
  treeLabel: 'Aplankai',
  treeResize: 'Aplankų medžio plotis',
  up: 'Aukštesnio lygio aplankas',
  subfolders: 'Įtraukti poaplankius',
  sortLabel: 'Tvarka',
  sorts: { name: 'Pavadinimas', date: 'Data', size: 'Dydis', type: 'Tipas' } as Readonly<
    Record<string, string>
  >,
  filter: 'Filtras',
  filterPlaceholder: 'Pavadinime yra…',
  clearFilter: 'Išvalyti filtrą',
  sizeLabel: 'Plytelių dydis',
  smaller: 'Mažesnės plytelės (Mod+-)',
  larger: 'Didesnės plytelės (Mod+=)',
  count: (shown: number, total: number, size: string) =>
    shown === total
      ? `${images(total)} (${size})`
      : `${formatCount(shown)} iš ${formatCount(total)} ${form(total, {
          one: 'paveikslėlio',
          other: 'paveikslėlių',
        })}`,
  marked: (n: number, size: string) => `pažymėta: ${formatCount(n)} (${size})`,
  focused: (name: string, i: number, n: number, marked: boolean) =>
    `${name}, ${formatCount(i)} iš ${formatCount(n)}${marked ? ', pažymėtas' : ''}`,
  loading: 'Ieškoma paveikslėlių…',
  empty: 'Šiame aplanke paveikslėlių nėra.',
  emptyRecursive: 'Nei šiame aplanke, nei žemiau jo paveikslėlių nėra.',
  emptyFilter: 'Nė vienas paveikslėlis neatitinka filtro.',
  truncated: (n: number) =>
    `tik ${form(n, { one: 'pirmasis', few: 'pirmieji', other: 'pirmieji' })} ${images(n)} – riba`,
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'aplanko', other: 'aplankų' })} perskaityti nepavyko`,
  failed: (why: string) => `Aplanko parodyti negalima: ${why}`,
  notLocal: 'Paveikslėlių apžvalga veikia tik vietiniuose aplankuose.',
  notHere: 'Paveikslėlių apžvalgoje neveikia',
  noPreview: 'peržiūros nėra',
  largeLabel: (name: string) => `Paveikslėlis ${name}`,
  close: 'Uždaryti (Esc)',
  modeWindow: 'Lange',
  modeScreen: 'Visame ekrane',
  toggleMode: 'Lange arba visame ekrane (F)',
  fit: 'Sutalpinti (Z)',
  actual: '100 % (Z)',
  previous: 'Ankstesnis paveikslėlis (←)',
  next: 'Kitas paveikslėlis (→)',
  position: (i: number, n: number) => `${formatCount(i)} / ${formatCount(n)}`,
  cannotShow: 'Šio paveikslėlio parodyti negalima.',
  dimensions: (w: number, h: number) => `${formatCount(w)} × ${formatCount(h)}`,
};
