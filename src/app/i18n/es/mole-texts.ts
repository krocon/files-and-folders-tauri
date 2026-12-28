import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MOLE_EN } from '../../features/mole/mole-texts';

/** Textos en español del diálogo de Mole (diseño 082). */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Limpiar el Mac (Mole)',
  checking: 'Buscando Mole…',
  unsupported: 'Mole solo está disponible en macOS.',
  missing: 'Mole no está instalado.',
  installInfo:
    'Mole es un limpiador libre para el Mac (GPL-3.0, de tw93). Files and Folders puede instalarlo con Homebrew desde homebrew-core. La aplicación no incluye Mole ni lo actualiza: las actualizaciones quedan en manos de Homebrew.',
  noBrew:
    'No se encontró Homebrew, así que Mole no se puede instalar desde aquí. Instala primero Homebrew o ejecuta esto en un terminal:',
  install: 'Instalar con Homebrew',
  homepage: 'Abrir la página del proyecto',
  copyCommand: 'Copiar comando',
  installing: 'Instalando Mole con Homebrew…',
  tooOld: (version) =>
    version
      ? `Mole ${version} es demasiado antiguo: Files and Folders necesita la versión 1.53.0 o posterior. Actualízalo en un terminal:`
      : 'Este Mole no indica su versión: Files and Folders necesita la versión 1.53.0 o posterior. Actualízalo en un terminal:',
  scanning:
    'Paso 1 de 2: vista previa. Mole busca qué se puede limpiar; todavía no se elimina nada.',
  stepsLabel: 'Áreas que Mole ha recorrido',
  stepDone: 'hecho',
  stepRunning: 'en curso',
  starting: 'Iniciando…',
  idle: 'Todavía no hay vista previa.',
  makePreview: 'Crear vista previa',
  refresh: 'Actualizar vista previa',
  version: (version) => `Mole ${version}`,
  colSection: 'Área',
  colPath: 'Ruta',
  colSize: 'Tamaño',
  tableLabel: 'Lo que Mole eliminaría',
  trashEntries: (n) => (n === 1 ? '(1 elemento)' : `(${n} elementos)`),
  notesTitle: 'Además, sin ruta',
  systemSkipped: 'Las cachés del sistema no se tocan (necesitan sudo).',
  summary: (space, items) => `Posible: ${space} · ${items} elementos`,
  protectedCount: (n) => (n === 1 ? '1 patrón protegido' : `${n} patrones protegidos`),
  showWhitelist: 'Mostrar lista de protección',
  notRecognised:
    'Files and Folders no reconoció el formato de esta vista previa. Este es el texto de Mole:',
  adminSession:
    'Es posible que Mole tenga derechos de administrador en este Mac (sudo sin contraseña). Entonces limpiaría también las cachés del sistema; Files and Folders no hace eso. Ejecuta esto en un terminal:',
  reveal: 'Mostrar en el panel',
  protect: 'Proteger',
  protectHint:
    '«Proteger» añade la ruta a la lista de protección de Mole. Mole puede conservar entonces más que este único elemento (las carpetas superiores).',
  clean: 'Limpiar…',
  close: 'Cerrar',
  cancel: 'Cancelar',
  cleaning: 'Paso 2 de 2: Mole está limpiando…',
  done: 'Mole ha terminado.',
  cancelledClean: 'Cancelado. Lo que Mole eliminó hasta entonces sigue eliminado.',
  newPreview: 'Nueva vista previa',
  retry: 'Reintentar',
  failed: 'No ha funcionado.',
  confirmTitle: '¿Limpiar ahora?',
  confirmPermanent: 'Mole elimina definitivamente, no a la papelera.',
  confirmTrashCount: (n) =>
    n === 1 ? 'Mole vacía la papelera (1 elemento).' : `Mole vacía la papelera (${n} elementos).`,
  confirmTrashMaybe: 'Mole vacía la papelera, si para entonces no está vacía.',
  confirmDecides:
    'Mole vuelve a decidir al ejecutarse. Puede ser más o menos que en la vista previa.',
  confirmTools: 'Mole también ejecuta otros programas para ello (por ejemplo Homebrew, npm).',
  confirmSpace: (space) => `La vista previa encontró unos ${space}.`,
  confirmClean: 'Limpiar',
};
