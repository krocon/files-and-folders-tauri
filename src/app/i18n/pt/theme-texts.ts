import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Esquemas de cores',
  followSystem: 'Seguir o sistema',
  lightScheme: 'Sistema claro',
  darkScheme: 'Sistema escuro',
  schemes: 'Esquemas',
  builtIn: 'integrado',
  name: 'Nome',
  dark: 'Esquema escuro',
  more: 'Mais (desconhecido nesta versão)',
  pickColor: (label: string) => `${label}: escolher uma cor`,
  valueOf: (label: string) => `${label}: valor`,
  invalidValue: 'Não é um valor válido – não é aplicado.',
  contrastOk: 'Todas as verificações de contraste foram superadas (WCAG AA).',
  contrastProblems: (n: number) =>
    `${count(n, 'problema de contraste', 'problemas de contraste')} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: não foi possível determinar a cor`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (mín. ${min}:1)`,
  lowContrast: 'Contraste baixo – consulte a lista no topo',
  save: 'Guardar',
  saveAs: 'Guardar como novo',
  delete: 'Eliminar',
  reset: 'Repor',
  import: 'Importar',
  export: 'Exportar',
  exportLegacy: 'Exportar (formato antigo)',
  close: 'Fechar',
  importHelp:
    'Importar lê o ficheiro sob o cursor (também esquemas *.json antigos); exportar escreve na pasta do painel ativo.',
  unsavedFirst: 'Guarde ou reponha primeiro as suas alterações.',
  builtInReadOnly: 'Os esquemas integrados são só de leitura – use “Guardar como novo”.',
  saved: (name: string) => `“${name}” guardado.`,
  deleted: (name: string) => `“${name}” eliminado.`,
  noFile: 'Coloque o cursor num ficheiro de esquema (*.json) para o importar.',
  noFolder: 'O painel ativo não mostra nenhuma pasta para onde exportar.',
  imported: (name: string, unknown: number, dropped: number) =>
    `“${name}” importado.` +
    (unknown
      ? unknown === 1
        ? ` ${unknown} variável é desconhecida nesta versão e é mantida.`
        : ` ${unknown} variáveis são desconhecidas nesta versão e são mantidas.`
      : '') +
    (dropped ? ` ${count(dropped, 'valor foi rejeitado', 'valores foram rejeitados')}.` : ''),
  adjusted: (n: number) =>
    `${count(n, 'cor foi ligeiramente ajustada', 'cores foram ligeiramente ajustadas')} por causa do contraste (WCAG AA).`,
  notSelected: (n: number) =>
    `Não está selecionado: ${count(n, 'problema de contraste', 'problemas de contraste')} – corrija os valores e guarde (Guardar também o seleciona).`,
  noPicker: 'Transparente – escreva uma cor para a substituir',
  exported: (path: string) => `Exportado para ${path}`,
  menuLabel: 'Esquema de cores',
  menuEdit: 'Editar esquemas de cores…',
  menuEditLive: 'Editar em tempo real…',
  menuFollow: 'Seguir o sistema',
  paletteEntry: (name: string) => `Esquema de cores: ${name}`,
  pickerTitle: 'Esquema de cores',
  pickerOpen: 'Esquema de cores…',
  pickerFilter: 'Filtro',
  pickerFilterPlaceholder: 'Nome, claro, escuro …',
  pickerList: 'Esquemas de cores',
  pickerHint: 'As teclas de seta experimentam um esquema, Enter mantém-no, Esc volta atrás.',
  pickerCountOf: (n: number, total: number) =>
    `${n} de ${total} ${total === 1 ? 'esquema' : 'esquemas'}`,
  pickerClear: 'Limpar o filtro',
  pickerNone: 'Nenhum esquema corresponde ao filtro.',
  groupOwn: 'Esquemas próprios',
  groupBuiltIn: 'Integrados',
  groupClassic: 'Designs da versão antiga',
  wordLight: 'claro',
  wordDark: 'escuro',
  ok: 'OK',
  cancel: 'Cancelar',
};
