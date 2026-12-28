import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const folders = (n: number) => (n === 1 ? 'karpeta 1' : `${n} karpeta`);

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Sortu hainbat karpeta – ${folders(n)}`,
  template: 'Karpeta-izena',
  templateHelp: '[C] kontagailua · [L] letra (a, b, …) · [P] [Q] [R] guraso-karpetak',
  start: 'Hasiera',
  end: 'Amaiera',
  step: 'Urratsa',
  digits: 'Digituak',
  letterCase: 'Maiuskulak/minuskulak',
  cases: { none: 'aldatu gabe', upper: 'MAIUSKULAK', lower: 'minuskulak' },
  preview: 'Aurrebista',
  colNr: 'Zk.',
  colName: 'Izena',
  colInfo: 'Informazioa',
  ok: 'Ondo',
  inFolder: 'Non',
  cancel: 'Utzi',
  create: 'Sortu',
  noFolder: 'Panel honek ez du karpetarik erakusten',
  notCreated: (list: string) => `Sortu gabe: ${list}`,
  created: (n: number) => `Sortuta: ${folders(n)}`,
  errWhole: 'Hasierak, amaierak, urratsak eta digituek zenbaki osoak izan behar dute, urratsa > 0',
  errEnd: 'Amaiera hasiera baino txikiagoa da',
  errMax: (max: number) => `Gehienez ${max} karpeta aldi berean`,
  errToken: 'Txantiloiak [C] edo [L] behar du karpeta bat baino gehiagorako',
  errEmpty: 'izen hutsa',
  errTwice: 'bi aldiz zerrendan',
};
