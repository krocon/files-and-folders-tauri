import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Luo useita kansioita – ${folders(n)}`,
  template: 'Kansion nimi',
  templateHelp: '[C] laskuri · [L] kirjain (a, b, …) · [P] [Q] [R] yläkansiot',
  start: 'Alku',
  end: 'Loppu',
  step: 'Askel',
  digits: 'Numeroita',
  letterCase: 'Kirjainkoko',
  cases: { none: 'ennallaan', upper: 'ISOT KIRJAIMET', lower: 'pienet kirjaimet' },
  preview: 'Esikatselu',
  colNr: 'Nro',
  colName: 'Nimi',
  colInfo: 'Tiedot',
  ok: 'OK',
  inFolder: 'Kansiossa',
  cancel: 'Peruuta',
  create: 'Luo',
  noFolder: 'Tässä paneelissa ei ole kansiota',
  notCreated: (list: string) => `Ei luotu: ${list}`,
  created: (n: number) => `Luotu ${folders(n)}`,
  errWhole: 'Alun, lopun, askeleen ja numeroiden määrän täytyy olla kokonaislukuja, askel > 0',
  errEnd: 'Loppu on pienempi kuin alku',
  errMax: (max: number) => `Enintään ${max} kansiota kerralla`,
  errToken: 'Useampaa kuin yhtä kansiota varten nimessä täytyy olla [C] tai [L]',
  errEmpty: 'tyhjä nimi',
  errTwice: 'luettelossa kahdesti',
};
