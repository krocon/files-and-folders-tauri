import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const folders = (n: number) => (n === 1 ? '1 mapp' : `${n} mappar`);

/** Texts of the multi-mkdir dialog (central for prompt 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Skapa flera mappar – ${folders(n)}`,
  template: 'Mappnamn',
  templateHelp: '[C] räknare · [L] bokstav (a, b, …) · [P] [Q] [R] överordnade mappar',
  start: 'Från',
  end: 'Till',
  step: 'Steg',
  digits: 'Siffror',
  letterCase: 'Skiftläge',
  cases: { none: 'oförändrat', upper: 'VERSALER', lower: 'gemener' },
  preview: 'Förhandsgranskning',
  colNr: 'Nr',
  colName: 'Namn',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'I',
  cancel: 'Avbryt',
  create: 'Skapa',
  noFolder: 'Den här sidan visar ingen mapp',
  notCreated: (list: string) => `Skapades inte: ${list}`,
  created: (n: number) => `${folders(n)} har skapats`,
  errWhole: 'Start, slut, steg och siffror måste vara heltal, steg > 0',
  errEnd: 'Slutet är mindre än starten',
  errMax: (max: number) => `Högst ${max} mappar åt gången`,
  errToken: 'Mallen behöver [C] eller [L] för mer än en mapp',
  errEmpty: 'tomt namn',
  errTwice: 'två gånger i listan',
};
