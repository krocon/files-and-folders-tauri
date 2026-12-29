import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, dirs } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Criar várias pastas – ${dirs(n)}`,
  template: 'Nome da pasta',
  templateHelp: '[C] contador · [L] letra (a, b, …) · [P] [Q] [R] pastas superiores',
  start: 'De',
  end: 'Até',
  step: 'Passo',
  digits: 'Dígitos',
  letterCase: 'Maiúsculas/minúsculas',
  cases: { none: 'inalterado', upper: 'MAIÚSCULAS', lower: 'minúsculas' },
  preview: 'Pré-visualização',
  colNr: 'N.º',
  colName: 'Nome',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'Em',
  cancel: 'Cancelar',
  create: 'Criar',
  noFolder: 'Este lado não mostra nenhuma pasta',
  notCreated: (list: string) => `Não foi criado: ${list}`,
  created: (n: number) => count(n, 'pasta criada', 'pastas criadas'),
  errWhole: 'Início, fim, passo e dígitos têm de ser números inteiros, passo > 0',
  errEnd: 'O fim é menor do que o início',
  errMax: (max: number) => `No máximo ${max} pastas de uma vez`,
  errToken: 'O modelo precisa de [C] ou [L] para mais do que uma pasta',
  errEmpty: 'nome vazio',
  errTwice: 'duas vezes na lista',
};
