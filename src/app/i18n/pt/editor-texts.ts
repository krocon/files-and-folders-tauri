import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Texto do ficheiro',
  opening: 'A abrir o editor …',
  retry: 'Tentar novamente',
  save: 'Guardar',
  saving: 'A guardar …',
  readOnly: 'Só de leitura',
  lossy: (encoding: string) =>
    `Alguns bytes deste ficheiro não têm significado em ${encoding}. Guardar iria perdê-los, por isso o ficheiro é só de leitura – escolha a codificação em que foi escrito.`,
  changed: 'Outro programa alterou este ficheiro.',
  gone: 'Este ficheiro já não existe.',
  reload: 'Recarregar',
  keepMine: 'Manter o meu texto',
  dismiss: 'Ocultar mensagem',
  saveAsUtf8: 'Guardar como UTF-8',
  position: (line: number, column: number) => `Ln ${line}, Col ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 selecionado' : `${chars} selecionados`),
  encoding: (name: string) => `Codificação: ${name}`,
  readAs: 'Ler novamente como',
  saveAs: 'Guardar como',
  lineEnding: 'Fins de linha',
  mixed: (kind: string) => `${kind} (misto)`,
  wrap: 'Moldar linhas',
  closeTitle: 'Guardar as alterações?',
  closeMessage: (name: string) => `“${name}” tem alterações que não foram guardadas.`,
  dontSave: 'Não guardar',
  keepEditing: 'Continuar a editar',
  conflictTitle: 'O ficheiro foi alterado',
  conflictMessage: (name: string) =>
    `Desde que abriu “${name}”, outro programa alterou ou eliminou o ficheiro. Substituir troca essa versão pela sua; recarregar rejeita as suas alterações.`,
  overwrite: 'Substituir',
  reloadTitle: 'Rejeitar as suas alterações?',
  reloadMessage: (name: string) => `Ler “${name}” novamente rejeita as alterações que não guardou.`,
};
