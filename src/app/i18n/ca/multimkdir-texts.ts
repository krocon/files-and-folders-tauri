import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const folders = (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetes`);

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Crea diverses carpetes – ${folders(n)}`,
  template: 'Nom de la carpeta',
  templateHelp: '[C] comptador · [L] lletra (a, b, …) · [P] [Q] [R] carpetes superiors',
  start: 'Des de',
  end: 'Fins a',
  step: 'Pas',
  digits: 'Dígits',
  letterCase: 'Majúscules',
  cases: { none: 'sense canvis', upper: 'MAJÚSCULES', lower: 'minúscules' },
  preview: 'Previsualització',
  colNr: 'Núm.',
  colName: 'Nom',
  colInfo: 'Informació',
  ok: 'Correcte',
  inFolder: 'A la carpeta',
  cancel: 'Cancel·la',
  create: 'Crea',
  noFolder: 'Aquest costat no mostra cap carpeta',
  notCreated: (list: string) => `No s’ha creat: ${list}`,
  created: (n: number) => (n === 1 ? 'S’ha creat 1 carpeta' : `S’han creat ${n} carpetes`),
  errWhole: 'L’inici, el final, el pas i els dígits han de ser nombres enters, pas > 0',
  errEnd: 'El final és més petit que l’inici',
  errMax: (max: number) => `Com a màxim ${max} carpetes alhora`,
  errToken: 'La plantilla necessita [C] o [L] per a més d’una carpeta',
  errEmpty: 'nom buit',
  errTwice: 'repetit a la llista',
};
