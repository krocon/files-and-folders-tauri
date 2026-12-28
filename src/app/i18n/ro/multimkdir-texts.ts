import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { folders, form } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Creează mai multe dosare – ${folders(n)}`,
  template: 'Numele dosarului',
  templateHelp: '[C] contor · [L] literă (a, b, …) · [P] [Q] [R] dosare părinte',
  start: 'De la',
  end: 'Până la',
  step: 'Pas',
  digits: 'Cifre',
  letterCase: 'Majuscule/minuscule',
  cases: { none: 'neschimbat', upper: 'MAJUSCULE', lower: 'minuscule' },
  preview: 'Previzualizare',
  colNr: 'Nr.',
  colName: 'Nume',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'În',
  cancel: 'Anulează',
  create: 'Creează',
  noFolder: 'Acest panou nu afișează niciun dosar',
  notCreated: (list: string) => `Necreate: ${list}`,
  created: (n: number) => `${form(n, { one: 'S-a creat', other: 'S-au creat' })} ${folders(n)}`,
  errWhole: 'Începutul, sfârșitul, pasul și cifrele trebuie să fie numere întregi, cu pasul > 0',
  errEnd: 'Sfârșitul este mai mic decât începutul',
  errMax: (max: number) => `Cel mult ${folders(max)} odată`,
  errToken: 'Pentru mai multe dosare, șablonul are nevoie de [C] sau [L]',
  errEmpty: 'nume gol',
  errTwice: 'apare de două ori în listă',
};
