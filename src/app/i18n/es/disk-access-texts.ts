import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';

/** Textos en español sobre el Acceso total al disco en macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Acceso total al disco',
  checking: 'Comprobando…',
  granted: 'El Acceso total al disco está activado. macOS ya no pregunta por cada carpeta.',
  denied:
    'macOS pregunta por separado para cada ubicación protegida – Documentos, Escritorio, Descargas, unidades externas y de red. Estas preguntas no pueden agruparse en una sola. Con el Acceso total al disco dejan de aparecer.',
  unknown: 'No se pudo determinar si el Acceso total al disco está activado.',
  notNeeded: 'Este permiso solo existe en macOS. No hay nada que hacer en este sistema.',
  howTo: 'Cómo activarlo',
  step1: 'Abre Ajustes del Sistema → Privacidad y seguridad → Acceso total al disco.',
  step2:
    'Activa «Files and Folders». Si no aparece en la lista, añádelo con «+» desde Aplicaciones (o la carpeta desde donde iniciaste la aplicación).',
  step3: 'Reinicia Files and Folders – macOS ofrece «Salir y volver a abrir».',
  unsigned:
    'macOS vincula el permiso a la firma de la aplicación. Si el interruptor vuelve a desactivarse tras una actualización (por ejemplo, desde una versión anterior sin firmar), elimina la entrada antigua con «−», vuelve a añadir la aplicación actual con «+» y comprueba que no quede ninguna copia antigua en Aplicaciones.',
  openFailed: 'No se pudieron abrir los Ajustes del Sistema.',
  openSettings: 'Abrir Ajustes del Sistema',
  recheck: 'Comprobar de nuevo',
  close: 'Cerrar',
  hint: 'macOS pregunta por cada carpeta por separado. El Acceso total al disco termina con estas preguntas.',
  details: 'Detalles…',
  dismiss: 'No volver a mostrar',
};
