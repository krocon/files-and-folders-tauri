import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Colunas',
  help: 'Espaço mostra ou oculta uma coluna, Alt+↑ / Alt+↓ desloca-a. A escolha aplica-se aos dois painéis e a todos os separadores; as larguras pertencem a cada separador.',
  listLabel: 'Colunas da lista de ficheiros',
  always: 'sempre visível',
  moveUp: 'Mover para cima',
  moveDown: 'Mover para baixo',
  defaults: 'Predefinições',
  cancel: 'Cancelar',
  ok: 'OK',
  shown: (name: string) => `${name}: visível`,
  hidden: (name: string) => `${name}: oculta`,
  moved: (name: string, position: number, count: number) =>
    `${name}: posição ${position} de ${count}`,
  names: {
    name: 'Nome',
    ext: 'Extensão',
    size: 'Tamanho',
    modifiedMs: 'Modificação',
    createdMs: 'Criação',
    accessedMs: 'Último acesso',
    attrs: 'Permissões / atributos',
    type: 'Tipo',
  },
};
