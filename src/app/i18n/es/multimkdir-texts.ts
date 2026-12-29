import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';

const folders = (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetas`);

/** Textos en español del diálogo «Crear varias carpetas» (design 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n) => `Crear varias carpetas – ${folders(n)}`,
  template: 'Nombre de la carpeta',
  templateHelp: '[C] contador · [L] letra (a, b, …) · [P] [Q] [R] carpetas superiores',
  start: 'Desde',
  end: 'Hasta',
  step: 'Paso',
  digits: 'Dígitos',
  letterCase: 'Mayúsculas/minúsculas',
  cases: { none: 'sin cambios', upper: 'MAYÚSCULAS', lower: 'minúsculas' },
  preview: 'Vista previa',
  colNr: 'N.º',
  colName: 'Nombre',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'En',
  cancel: 'Cancelar',
  create: 'Crear',
  noFolder: 'Este panel no muestra ninguna carpeta',
  notCreated: (list) => `No creadas: ${list}`,
  created: (n) => (n === 1 ? '1 carpeta creada' : `${n} carpetas creadas`),
  errWhole: 'Inicio, fin, paso y dígitos deben ser números enteros, paso > 0',
  errEnd: 'El fin es menor que el inicio',
  errMax: (max) => `Como máximo ${folders(max)} a la vez`,
  errToken: 'La plantilla necesita [C] o [L] para más de una carpeta',
  errEmpty: 'nombre vacío',
  errTwice: 'duplicado en la lista',
};
