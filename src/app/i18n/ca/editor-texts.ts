import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Text del fitxer',
  opening: 'S’està obrint l’editor …',
  retry: 'Torna-ho a provar',
  save: 'Desa',
  saving: 'S’està desant …',
  readOnly: 'Només lectura',
  lossy: (encoding: string) =>
    `Alguns bytes d’aquest fitxer no signifiquen res en ${encoding}. Si es desés, es perdrien; per això és només de lectura: trieu la codificació amb què es va escriure.`,
  changed: 'Un altre programa ha modificat aquest fitxer.',
  gone: 'Aquest fitxer ja no existeix.',
  reload: 'Recarrega',
  keepMine: 'Conserva el meu text',
  dismiss: 'Amaga el missatge',
  saveAsUtf8: 'Desa com a UTF-8',
  position: (line: number, column: number) => `Lín. ${line}, col. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 seleccionat' : `${chars} seleccionats`),
  encoding: (name: string) => `Codificació: ${name}`,
  readAs: 'Torna a llegir com a',
  saveAs: 'Desa com a',
  lineEnding: 'Finals de línia',
  mixed: (kind: string) => `${kind} (barrejats)`,
  wrap: 'Ajusta les línies',
  closeTitle: 'Voleu desar els canvis?',
  closeMessage: (name: string) => `«${name}» té canvis sense desar.`,
  dontSave: 'No desis',
  keepEditing: 'Continua editant',
  conflictTitle: 'El fitxer ha canviat',
  conflictMessage: (name: string) =>
    `Un altre programa ha modificat o suprimit «${name}» després que l’obríssiu. Si el sobreescriviu, la vostra versió substitueix la seva; si el recarregueu, perdeu els vostres canvis.`,
  overwrite: 'Sobreescriu',
  reloadTitle: 'Voleu descartar els vostres canvis?',
  reloadMessage: (name: string) =>
    `Si es torna a llegir «${name}», es descarten els canvis que no heu desat.`,
};
