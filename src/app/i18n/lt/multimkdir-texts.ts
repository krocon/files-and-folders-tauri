import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Sukurti kelis aplankus – ${folders(n)}`,
  template: 'Aplanko pavadinimas',
  templateHelp: '[C] skaitiklis · [L] raidė (a, b, …) · [P] [Q] [R] aukštesnio lygio aplankai',
  start: 'Nuo',
  end: 'Iki',
  step: 'Žingsnis',
  digits: 'Skaitmenys',
  letterCase: 'Raidžių dydis',
  cases: { none: 'nekeisti', upper: 'DIDŽIOSIOS RAIDĖS', lower: 'mažosios raidės' },
  preview: 'Peržiūra',
  colNr: 'Nr.',
  colName: 'Pavadinimas',
  colInfo: 'Informacija',
  ok: 'Gerai',
  inFolder: 'Vieta',
  cancel: 'Atšaukti',
  create: 'Sukurti',
  noFolder: 'Šioje pusėje nerodomas joks aplankas',
  notCreated: (list: string) => `Nesukurta: ${list}`,
  created: (n: number) => `Sukurta: ${folders(n)}`,
  errWhole:
    'Pradžia, pabaiga, žingsnis ir skaitmenų kiekis turi būti sveikieji skaičiai, žingsnis > 0',
  errEnd: 'Pabaiga mažesnė už pradžią',
  errMax: (max: number) => `Vienu metu galima sukurti ne daugiau aplankų kaip ${max}`,
  errToken: 'Norint sukurti daugiau nei vieną aplanką, šablone turi būti [C] arba [L]',
  errEmpty: 'tuščias pavadinimas',
  errTwice: 'sąraše yra dukart',
};
