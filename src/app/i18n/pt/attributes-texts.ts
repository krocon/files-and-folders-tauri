import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Alterar atributos – ${first}` : `Alterar atributos – ${entries(n)}`,
  permissions: 'Permissões',
  who: { owner: 'Proprietário', group: 'Grupo', others: 'Outros' } satisfies Record<Who, string>,
  what: { read: 'Ler', write: 'Escrever', exec: 'Executar' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Definir ID de utilizador (setuid)',
    setgid: 'Definir ID de grupo (setgid)',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Definir o ID de utilizador/grupo permite que um programa seja executado com os direitos do seu proprietário ou grupo – ative só se souber porquê.',
  octal: 'Octal',
  octalHint: '3 dígitos (rwx) ou 4 (com set-ID/sticky); vazio enquanto os valores forem diferentes',
  octalInvalid: 'Introduza 3 ou 4 dígitos de 0 a 7',
  attributes: 'Atributos',
  flags: {
    readonly: 'Só de leitura',
    hidden: 'Oculto',
    system: 'Sistema',
    archive: 'Arquivo',
  } satisfies Record<FlagName, string>,
  times: 'Datas e horas',
  time: {
    modified: 'Modificação',
    accessed: 'Acesso',
    created: 'Criação',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Alterar a data de ${what.toLowerCase()}`,
  now: 'Agora',
  at: 'Data e hora',
  timeInvalid: 'Introduza uma data e hora válidas',
  recursive: 'Alterar também o conteúdo das pastas selecionadas',
  applyTo: 'Aplicar a',
  applyToOptions: {
    all: 'Ficheiros e pastas',
    files: 'Só ficheiros',
    dirs: 'Só pastas',
  },
  mixedHint: 'Um traço significa: os itens selecionados são diferentes – isto fica como está.',
  loading: 'A ler os valores atuais…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' com o conteúdo das pastas' : ''} · ${count(changes, 'alteração', 'alterações')}`,
  links: (n: number) => count(n, 'link fica inalterado', 'links ficam inalterados'),
  nothing: 'Ainda nada foi alterado',
  cancel: 'Cancelar',
  run: 'Alterar',
  failed: (msg: string) => `Falha ao alterar os atributos: ${msg}`,
  withErrors: (n: number) =>
    `Atributos alterados – não foi possível alterar ${entries(n)} (consulte Tarefas)`,
  done: (n: number, skipped: number) =>
    `Atributos de ${entries(n)} alterados${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 link ou outra unidade ignorado)'
          : ` (${skipped} links ou outras unidades ignorados)`
    }`,
};
