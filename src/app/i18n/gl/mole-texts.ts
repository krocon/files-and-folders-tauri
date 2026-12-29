import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Limpar o Mac (Mole)',
  checking: 'Buscando Mole…',
  unsupported: 'Mole só está dispoñible en macOS.',
  missing: 'Mole non está instalado.',
  installInfo:
    'Mole é un limpador libre para o Mac (GPL-3.0, de tw93). Files and Folders pode instalalo con Homebrew desde homebrew-core. Non inclúe Mole nin o actualiza: das actualizacións encárgase Homebrew.',
  noBrew:
    'Non se atopou Homebrew, así que Mole non se pode instalar desde aquí. Instale primeiro Homebrew ou execute isto nun terminal:',
  install: 'Instalar con Homebrew',
  homepage: 'Abrir a páxina do proxecto',
  copyCommand: 'Copiar a orde',
  installing: 'Instalando Mole con Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} é antigo de máis: Files and Folders precisa a versión 1.53.0 ou posterior. Actualíceo nun terminal:`
      : 'Este Mole non indica a súa versión: Files and Folders precisa a 1.53.0 ou posterior. Actualíceo nun terminal:',
  scanning:
    'Paso 1 de 2 – vista previa. Mole está a mirar que se podería limpar; aínda non se elimina nada.',
  stepsLabel: 'Áreas que Mole xa percorreu',
  stepDone: 'feita',
  stepRunning: 'en curso',
  starting: 'Iniciando…',
  idle: 'Aínda non hai ningunha vista previa.',
  makePreview: 'Crear a vista previa',
  refresh: 'Actualizar a vista previa',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Área',
  colPath: 'Ruta',
  colSize: 'Tamaño',
  tableLabel: 'O que Mole eliminaría',
  trashEntries: (n: number) => (n === 1 ? '(1 entrada)' : `(${n} entradas)`),
  notesTitle: 'Ademais, sen ruta',
  systemSkipped: 'As cachés do sistema non se tocan (precisan sudo).',
  summary: (space: string, items: number) =>
    `Posible: ${space} · ${items === 1 ? '1 entrada' : `${items} entradas`}`,
  protectedCount: (n: number) => (n === 1 ? '1 patrón protexido' : `${n} patróns protexidos`),
  showWhitelist: 'Mostrar a lista de protección',
  notRecognised:
    'Files and Folders non recoñeceu o formato desta vista previa. Este é o texto do propio Mole:',
  adminSession:
    'Pode que Mole teña acceso de administrador neste Mac (sudo sen contrasinal). Nese caso limparía tamén as cachés do sistema, e Files and Folders non fai iso. Execute isto nun terminal no seu lugar:',
  reveal: 'Mostrar no panel',
  protect: 'Protexer',
  protectHint:
    '«Protexer» engade a ruta á lista de protección de Mole. Pode que entón Mole conserve máis ca esta única entrada (os cartafoles de enriba).',
  clean: 'Limpar…',
  close: 'Pechar',
  cancel: 'Cancelar',
  cleaning: 'Paso 2 de 2 – Mole está a limpar…',
  done: 'Mole rematou.',
  cancelledClean: 'Cancelado. O que Mole eliminou ata entón queda eliminado.',
  newPreview: 'Nova vista previa',
  retry: 'Tentar de novo',
  failed: 'Iso non funcionou.',
  confirmTitle: 'Limpar agora?',
  confirmPermanent: 'Mole elimina definitivamente: non move nada á papeleira.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole baleira a papeleira (1 entrada).' : `Mole baleira a papeleira (${n} entradas).`,
  confirmTrashMaybe: 'Mole baleira a papeleira, se para entón non está baleira.',
  confirmDecides:
    'Mole decide de novo cando se executa. Pode ser máis ou menos ca na vista previa.',
  confirmTools: 'Para isto Mole tamén executa outros programas (por exemplo Homebrew, npm).',
  confirmSpace: (space: string) => `A vista previa atopou uns ${space}.`,
  confirmClean: 'Limpar',
};
