import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 entrada' : `${n} entradas`);

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Cambiar os atributos – ${first}` : `Cambiar os atributos – ${entries(n)}`,
  permissions: 'Permisos',
  who: { owner: 'Propietario', group: 'Grupo', others: 'Outros' } satisfies Record<Who, string>,
  what: { read: 'Ler', write: 'Escribir', exec: 'Executar' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Establecer o ID de usuario',
    setgid: 'Establecer o ID de grupo',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Establecer o ID de usuario ou de grupo permite que un programa se execute cos permisos do seu propietario ou grupo: actíveo só se sabe por que.',
  octal: 'Octal',
  octalHint: '3 díxitos (rwx) ou 4 (con set-ID/sticky); baleiro mentres os valores difiran',
  octalInvalid: 'Introduza 3 ou 4 díxitos do 0 ao 7',
  attributes: 'Atributos',
  flags: {
    readonly: 'Só lectura',
    hidden: 'Oculto',
    system: 'Sistema',
    archive: 'Arquivar',
  } satisfies Record<FlagName, string>,
  times: 'Datas',
  time: {
    modified: 'Modificación',
    accessed: 'Acceso',
    created: 'Creación',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Cambiar a data de ${what.toLowerCase()}`,
  now: 'Agora',
  at: 'Data e hora',
  timeInvalid: 'Introduza unha data e unha hora válidas',
  recursive: 'Cambiar tamén o contido dos cartafoles seleccionados',
  applyTo: 'Aplicar a',
  applyToOptions: {
    all: 'Ficheiros e cartafoles',
    files: 'Só ficheiros',
    dirs: 'Só cartafoles',
  },
  mixedHint: 'Un guión significa que as entradas seleccionadas difiren: isto queda como está.',
  loading: 'Lendo os valores actuais…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' co contido dos cartafoles' : ''} · ${
      changes === 1 ? '1 cambio' : `${changes} cambios`
    }`,
  links: (n: number) =>
    n === 1 ? '1 ligazón queda sen cambios' : `${n} ligazóns quedan sen cambios`,
  nothing: 'Aínda non cambiou nada',
  cancel: 'Cancelar',
  run: 'Cambiar',
  failed: (msg: string) => `Non se puideron cambiar os atributos: ${msg}`,
  withErrors: (n: number) =>
    `Cambiáronse os atributos – ${
      n === 1 ? 'non se puido cambiar 1 entrada' : `non se puideron cambiar ${n} entradas`
    } (vexa Tarefas)`,
  done: (n: number, skipped: number) =>
    `Cambiáronse os atributos de ${entries(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (omitiuse 1 ligazón ou outra unidade)'
          : ` (omitíronse ${skipped} ligazóns ou outras unidades)`
    }`,
};
