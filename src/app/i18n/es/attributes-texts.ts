import type { PartialTranslation } from '../../core/i18n/i18n';
import type { AT_EN } from '../../features/attributes/attributes-texts';

const entries = (n: number) => (n === 1 ? '1 elemento' : `${n} elementos`);

/** Textos en español del diálogo «Cambiar atributos» (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n, first) =>
    n === 1 ? `Cambiar atributos – ${first}` : `Cambiar atributos – ${entries(n)}`,
  permissions: 'Permisos',
  who: { owner: 'Propietario', group: 'Grupo', others: 'Otros' },
  what: { read: 'Lectura', write: 'Escritura', exec: 'Ejecución' },
  bitLabel: (who, what) => `${who}: ${what}`,
  special: { setuid: 'Set user ID', setgid: 'Set group ID', sticky: 'Bit sticky' },
  specialWarning:
    'Set user/group ID permite que un programa se ejecute con los permisos de su propietario o grupo – actívalo solo si sabes por qué.',
  octal: 'Octal',
  octalHint: '3 dígitos (rwx) o 4 (con set-ID/sticky); vacío si los valores difieren',
  octalInvalid: 'Introduce 3 o 4 dígitos del 0 al 7',
  attributes: 'Atributos',
  flags: { readonly: 'Solo lectura', hidden: 'Oculto', system: 'Sistema', archive: 'Archivo' },
  times: 'Fechas',
  time: { modified: 'Modificado', accessed: 'Último acceso', created: 'Creado' },
  change: (what) => `Cambiar la fecha «${what}»`,
  now: 'Ahora',
  at: 'Fecha y hora',
  timeInvalid: 'Introduce una fecha y hora válidas',
  recursive: 'Cambiar también el contenido de las carpetas seleccionadas',
  applyTo: 'Aplicar a',
  applyToOptions: {
    all: 'Archivos y carpetas',
    files: 'Solo archivos',
    dirs: 'Solo carpetas',
  },
  mixedHint:
    'Un guion significa que los elementos seleccionados difieren – esto permanece sin cambios.',
  loading: 'Leyendo los valores actuales…',
  summary: (n, changes, recursive) =>
    `${entries(n)}${recursive ? ' con el contenido de las carpetas' : ''} · ${
      changes === 1 ? '1 cambio' : `${changes} cambios`
    }`,
  links: (n) =>
    n === 1 ? '1 enlace permanece sin cambios' : `${n} enlaces permanecen sin cambios`,
  nothing: 'Aún no se ha cambiado nada',
  cancel: 'Cancelar',
  run: 'Cambiar',
  failed: (msg) => `Error al cambiar los atributos: ${msg}`,
  withErrors: (n) =>
    `Atributos cambiados – ${
      n === 1 ? '1 elemento no se pudo cambiar' : `${n} elementos no se pudieron cambiar`
    } (ver Tareas)`,
  done: (n, skipped) =>
    `Atributos de ${entries(n)} cambiados${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (1 enlace u otra unidad omitido)'
          : ` (${skipped} enlaces u otras unidades omitidos)`
    }`,
};
