import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importar de Files and Folders (versión antiga)',
  intro:
    'Recupera o que cambiou na versión antiga (files-and-folders-mr): atallos, botóns, tipos de ficheiro, patróns de busca, ferramentas, esquemas de cores e dous axustes.',
  folder: 'Cartafol da instalación antiga',
  folderHelp: 'O cartafol do repositorio, apps/fnf-api/src/assets ou o seu cartafol assets.',
  search: 'Buscar',
  searching: 'Buscando…',
  found: (root: string) => `Atopado: ${root}`,
  notFound: (path: string) => `Non se atopou ningunha configuración da versión antiga en ${path}.`,
  areasLegend: 'Que importar',
  areaNames: {
    shortcuts: 'Atallos de teclado',
    buttons: 'Botóns',
    fileTypes: 'Tipos de ficheiro',
    search: 'Patróns de busca',
    tools: 'Ferramentas',
    colors: 'Esquemas de cores',
    setup: 'Axustes',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Atallos de teclado (${os})`,
  toImport: (n: number) => `${n} para importar`,
  conflicts: (n: number) => (n === 1 ? '1 conflito' : `${n} conflitos`),
  skipped: (n: number) => `${n} sen transferir`,
  unchanged: (n: number) => `${n} sen cambios`,
  nothingNew: 'nada novo',
  notFoundArea: 'non se atopou',
  details: 'Detalles',
  conflictsHeading: 'Conflitos',
  skippedHeading: 'Sen transferir',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – substitúese a súa propia entrada`,
  copied: (name: string) => `${name} – xa existe, engádese como copia`,
  changedSetting: (name: string) => `${name} – substitúese o seu propio valor`,
  reasons: {
    table_navigation: 'as teclas de navegación son agora da lista de ficheiros',
    no_equivalent: 'esta función xa non existe',
    unknown_action: 'acción descoñecida',
    never_fired: 'nunca funcionou na versión antiga',
    meta_key: 'usa a tecla de Windows',
    unknown_key: 'tecla descoñecida',
    removed: 'retirado na versión antiga – queda como está',
    too_many: 'entradas de máis',
    old_script: 'usa un script da versión antiga',
    invalid: 'entrada non válida',
    not_applicable: 'non é preciso – os diálogos ábrense na xanela principal',
    too_big: 'o ficheiro é grande de máis',
    broken: 'o ficheiro non é válido',
    unreadable: 'non se puido ler o ficheiro',
    invalid_shortcut: 'atallo non válido',
    reserved: 'atallo reservado',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'As ferramentas inician programas: revíseas despois da importación.',
  modeLegend: 'En caso de conflito',
  merge: 'Combinar – prevalece o importado',
  replace: 'Substituír as miñas propias entradas nas áreas escollidas',
  modeHelp:
    'Os esquemas de cores engádense sempre. Ferramentas: ao substituír consérvase o axuste do terminal.',
  backupsNote: 'A carón de cada ficheiro que cambia consérvase unha copia de seguranza (.bak).',
  importButton: 'Importar',
  close: 'Pechar',
  confirmTitle: 'Importar a configuración antiga?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Cambia 1 entrada existente' : `Cambian ${n} entradas existentes`} (vexa «Detalles»). A carón dos ficheiros consérvanse copias de seguranza.`,
  confirmReplace:
    'Substituír: as súas propias entradas nas áreas escollidas descártanse. A carón dos ficheiros consérvanse copias de seguranza.',
  importing: 'Importando…',
  done: (areas: string) => `Importado: ${areas}.`,
  doneNothing: 'Non se importou nada.',
  backups: (n: number) =>
    n === 1 ? 'Fíxose 1 copia de seguranza.' : `Fixéronse ${n} copias de seguranza.`,
  partFailed: (part: string, path: string) => `${part}: non se puido escribir (${path}).`,
  partSkipped: (part: string) =>
    `${part}: omitiuse, porque o ficheiro existente non se puido ler ou é dunha versión máis nova.`,
  sourceChanged:
    'Non se importaron as ferramentas: o ficheiro da versión antiga cambiou despois da vista previa. Busque de novo.',
  tooManyTools: 'Non se importaron as ferramentas: habería ferramentas de máis (como máximo 200).',
  valueRefused: (key: string) =>
    `${key} non se cambiou: o valor importado é grande de máis ou non é válido.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} é de ${owner} – a ferramenta queda sen atallo`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `A importación fallou: ${reason}`,
};
