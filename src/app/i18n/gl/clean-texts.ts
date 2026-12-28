import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 cartafol' : `${n} cartafoles`);

const files = (n: number) => (n === 1 ? '1 ficheiro' : `${n} ficheiros`);

const entries = (n: number) => (n === 1 ? '1 entrada' : `${n} entradas`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Limpar cartafoles – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} en ${where}`,
  profile: 'Perfil',
  profiles: {
    empty: 'Só cartafoles baleiros',
    release: 'Restos de releases',
    custom: 'Personalizado',
  },
  profileHelp: {
    empty: 'Cartafoles que non conteñen nada, ou só .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Un cartafol que só contén restos dunha release (.nfo, .sfv, mostras…) elimínase enteiro. Todo o demais é contido e queda.',
    custom: 'Os seus propios nomes e patróns.',
  },
  rules: 'Regras',
  extras: (names: string) => `Extras: ${names}`,
  samples: (shapes: string, endings: string) => `Mostras: ${shapes} – só vídeos (${endings})`,
  loosened: 'máis amplo ca os valores predeterminados',
  junkMax: 'Extras por patrón ata (MiB)',
  sampleMax: 'Mostras ata (MiB)',
  junkDirs: 'Tamén cartafoles que só conteñen extras a carón do contido (Sample/ xunto á película)',
  emptyDirs: 'Eliminar os cartafoles baleiros',
  junk: 'Tratar como baleiros os cartafoles que só conteñan',
  junkField: 'Nomes ou patróns de ficheiros sobrantes como *.nfo (separados por ;)',
  patterns: 'Eliminar os ficheiros que coincidan con',
  patternsField: 'Patróns de nomes de ficheiro (* e ?, separados por ;)',
  listLabel: 'Cartafoles',
  colFolder: 'Cartafol',
  colVerdict: 'Veredicto',
  colRemoves: 'Elimina',
  colKeeps: 'Queda',
  verdict: {
    residue: 'resto',
    partial: 'en parte',
    keep: 'queda',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `mostra de máis de ${limit}` : `${n} mostras de máis de ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 extra de máis de ${limit}` : `${n} extras de máis de ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 entrada oculta' : `${n} entradas ocultas`),
  links: (n: number) => (n === 1 ? '1 ligazón' : `${n} ligazóns`),
  blocked: (n: number) =>
    n === 1 ? '1 entrada que non se pode comprobar' : `${n} entradas que non se poden comprobar`,
  junkKept: (n: number) =>
    n === 1 ? '1 extra queda a carón do contido' : `${n} extras quedan a carón do contido`,
  onlyExtras: (n: number) => (n === 1 ? 'só 1 extra' : `só ${n} extras`),
  danger: {
    root: 'a raíz dunha unidade ou dun volume nunca se elimina',
    home: 'o seu cartafol persoal nunca se elimina',
    system: 'un cartafol do sistema nunca se elimina',
  },
  linkedRoot: 'alcánzase a través dunha ligazón: nunca se elimina enteiro',
  ownFolder: 'o propio cartafol do panel queda',
  incomplete: 'non se analizou por completo',
  empty: 'baleiro',
  details: (name: string) => `Detalles – ${name}`,
  detailsNone: 'Detalles',
  colWhat: 'Que',
  colEntry: 'Entrada',
  colInfo: 'Por que',
  goes: 'elimínase',
  stays: 'queda',
  wholeFolder: '(o propio cartafol)',
  kindDir: 'cartafol',
  kindFile: 'ficheiro',
  emptyDir: 'cartafol baleiro',
  matchesPattern: 'coincide co patrón de eliminación',
  junkInside: (n: number, size: string) =>
    n === 1 ? `con 1 extra (${size})` : `con ${n} extras (${size})`,
  keepReason: {
    content: 'contido',
    tooLarge: (limit: string) => `extra de máis de ${limit}`,
    sampleTooLarge: (limit: string) => `mostra de máis de ${limit}`,
    hidden: 'oculto: nunca se toca',
    link: 'ligazón: nunca se segue',
    unreadable: 'non se pode ler',
    otherFs: 'outro sistema de ficheiros',
    special: 'ficheiro especial',
    package: 'paquete: nunca se abre',
  },
  moreKept: (n: number) => `… e ${entries(n)} máis`,
  keysHelp: 'Espazo selecciona ou deselecciona o cartafol · ↑ ↓ mover · Enter limpa',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', seleccionado' : ''}`,
  scanning: 'Buscando…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? 'Límpase 1 cartafol' : `Límpanse ${roots} cartafoles`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? 'Ignórase 1 ficheiro marcado' : `Ignóranse ${n} ficheiros marcados`,
  unreadable: (n: number) =>
    n === 1 ? '1 cartafol que non se pode ler' : `${n} cartafoles que non se poden ler`,
  truncated: 'A busca parou no seu límite: escolla un cartafol máis pequeno para o resto',
  nothing: 'Non hai nada que eliminar',
  noneSelected: 'Non hai ningún cartafol seleccionado',
  tryRelease:
    'Os cartafoles non están baleiros. Se dentro só hai restos como ficheiros .nfo ou mostras, probe co perfil «Restos de releases».',
  tryReleaseButton: 'Restos de releases',
  mode: 'Eliminar',
  trash: 'á papeleira',
  permanent: 'definitivamente',
  cancel: 'Cancelar',
  delete: 'Limpar',
  deletePermanent: 'Eliminar definitivamente',
  noFolder: 'Este lado non mostra ningún cartafol',
  failed: (msg: string) => `A limpeza fallou: ${msg}`,
  withErrors: (n: number) =>
    `Rematou a limpeza – ${n === 1 ? '1 entrada quedou' : `${n} entradas quedaron`} no seu sitio`,
  doneTrash: (n: number, size: string) =>
    `${n === 1 ? 'Limpouse 1 entrada' : `Limpáronse ${n} entradas`} – ${size} movidos á papeleira`,
  donePermanent: (n: number, size: string) =>
    `${n === 1 ? 'Limpouse 1 entrada' : `Limpáronse ${n} entradas`} – ${size} liberados`,
};
