import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importar do Files and Folders (versão antiga)',
  intro:
    'Traz o que alterou na versão antiga (files-and-folders-mr): atalhos, botões, tipos de ficheiro, padrões de pesquisa, ferramentas, esquemas de cores e duas definições.',
  folder: 'Pasta da instalação antiga',
  folderHelp: 'A pasta do repositório, apps/fnf-api/src/assets ou a respetiva pasta assets.',
  search: 'Procurar',
  searching: 'A procurar…',
  found: (root: string) => `Encontrado: ${root}`,
  notFound: (path: string) =>
    `Não foi encontrada nenhuma configuração da versão antiga em ${path}.`,
  areasLegend: 'O que importar',
  areaNames: {
    shortcuts: 'Atalhos de teclado',
    buttons: 'Botões',
    fileTypes: 'Tipos de ficheiro',
    search: 'Padrões de pesquisa',
    tools: 'Ferramentas',
    colors: 'Esquemas de cores',
    setup: 'Definições',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Atalhos de teclado (${os})`,
  toImport: (n: number) => `${n} a importar`,
  conflicts: (n: number) => count(n, 'conflito', 'conflitos'),
  skipped: (n: number) => count(n, 'não transferido', 'não transferidos'),
  unchanged: (n: number) => count(n, 'inalterado', 'inalterados'),
  nothingNew: 'nada de novo',
  notFoundArea: 'não encontrado',
  details: 'Detalhes',
  conflictsHeading: 'Conflitos',
  skippedHeading: 'Não transferidos',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – a sua própria entrada é substituída`,
  copied: (name: string) => `${name} – já existe, é adicionado como cópia`,
  changedSetting: (name: string) => `${name} – o seu próprio valor é substituído`,
  reasons: {
    table_navigation: 'as teclas de navegação pertencem agora à lista de ficheiros',
    no_equivalent: 'esta função já não existe',
    unknown_action: 'ação desconhecida',
    never_fired: 'nunca funcionou na versão antiga',
    meta_key: 'usa a tecla Windows',
    unknown_key: 'tecla desconhecida',
    removed: 'removido na versão antiga – fica como está',
    too_many: 'demasiadas entradas',
    old_script: 'usa um script da versão antiga',
    invalid: 'entrada inválida',
    not_applicable: 'não é necessário – as caixas de diálogo abrem na janela principal',
    too_big: 'o ficheiro é demasiado grande',
    broken: 'o ficheiro é inválido',
    unreadable: 'não foi possível ler o ficheiro',
    invalid_shortcut: 'atalho inválido',
    reserved: 'atalho reservado',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'As ferramentas iniciam programas – verifique-as depois da importação.',
  modeLegend: 'Em caso de conflito',
  merge: 'Combinar – prevalece a importação',
  replace: 'Substituir as minhas próprias entradas nas áreas escolhidas',
  modeHelp:
    'Os esquemas de cores são sempre adicionados. Ferramentas: substituir mantém a definição do terminal.',
  backupsNote: 'Ao lado de cada ficheiro alterado é conservada uma cópia de segurança (.bak).',
  importButton: 'Importar',
  close: 'Fechar',
  confirmTitle: 'Importar a configuração antiga?',
  confirmConflicts: (n: number) =>
    `${count(n, 'entrada existente é alterada', 'entradas existentes são alteradas')} (consulte “Detalhes”). As cópias de segurança ficam ao lado dos ficheiros.`,
  confirmReplace:
    'Substituir: as suas próprias entradas nas áreas escolhidas são descartadas. As cópias de segurança ficam ao lado dos ficheiros.',
  importing: 'A importar…',
  done: (areas: string) => `Importado: ${areas}.`,
  doneNothing: 'Nada foi importado.',
  backups: (n: number) =>
    `${count(n, 'cópia de segurança criada', 'cópias de segurança criadas')}.`,
  partFailed: (part: string, path: string) => `${part}: não foi possível escrever (${path}).`,
  partSkipped: (part: string) =>
    `${part}: ignorado, porque o ficheiro existente não pôde ser lido ou pertence a uma versão mais recente.`,
  sourceChanged:
    'As ferramentas não foram importadas: o ficheiro da versão antiga foi alterado depois da pré-visualização – procure novamente.',
  tooManyTools:
    'As ferramentas não foram importadas: haveria demasiadas ferramentas (no máximo 200).',
  valueRefused: (key: string) =>
    `${key} não foi alterado: o valor importado é demasiado grande ou inválido.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} pertence a ${owner} – a ferramenta fica sem atalho`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `A importação falhou: ${reason}`,
};
