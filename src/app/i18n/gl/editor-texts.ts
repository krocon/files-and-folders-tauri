import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Texto do ficheiro',
  opening: 'Abrindo o editor …',
  retry: 'Tentar de novo',
  save: 'Gardar',
  saving: 'Gardando …',
  readOnly: 'Só lectura',
  lossy: (encoding: string) =>
    `Algúns bytes deste ficheiro non significan nada en ${encoding}. Ao gardar perderíanse, por iso é de só lectura: escolla a codificación coa que se escribiu.`,
  changed: 'Outro programa cambiou este ficheiro.',
  gone: 'Este ficheiro xa non existe.',
  reload: 'Recargar',
  keepMine: 'Conservar o meu texto',
  dismiss: 'Ocultar a mensaxe',
  saveAsUtf8: 'Gardar como UTF-8',
  position: (line: number, column: number) => `Liña ${line}, col. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 seleccionado' : `${chars} seleccionados`),
  encoding: (name: string) => `Codificación: ${name}`,
  readAs: 'Ler de novo como',
  saveAs: 'Gardar como',
  lineEnding: 'Fins de liña',
  mixed: (kind: string) => `${kind} (mesturados)`,
  wrap: 'Axustar as liñas',
  closeTitle: 'Gardar os cambios?',
  closeMessage: (name: string) => `«${name}» ten cambios sen gardar.`,
  dontSave: 'Non gardar',
  keepEditing: 'Seguir editando',
  conflictTitle: 'O ficheiro cambiou',
  conflictMessage: (name: string) =>
    `Outro programa cambiou ou eliminou «${name}» despois de que vostede o abrise. Sobrescribir substitúe a súa versión pola de vostede; recargar descarta os cambios de vostede.`,
  overwrite: 'Sobrescribir',
  reloadTitle: 'Descartar os seus cambios?',
  reloadMessage: (name: string) => `Ler de novo «${name}» descarta os cambios que non gardou.`,
};
