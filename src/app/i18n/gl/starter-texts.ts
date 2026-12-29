import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Menú de inicio',
  title: 'Cambiar o menú de inicio',
  intro:
    'O seu propio menú de inicio rápido (menú Inicio, Alt+S): programas e scripts con parámetros, cartafoles aos que ir, submenús. Nada pasa por un shell: cada palabra dos parámetros é un argumento.',
  entries: 'Entradas',
  noEntries: 'Aínda non hai entradas: engada unha cos botóns de abaixo.',
  listHelp: 'Alt+↑/↓ move, Alt+→/← mete no submenú de enriba / saca del, Supr retira.',
  kinds: {
    program: 'Programa',
    folder: 'Cartafol',
    submenu: 'Submenú',
    separator: 'Separador',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Cartafol',
  addSubmenu: 'Submenú',
  addSeparator: 'Separador',
  addCurrentFolder: 'Cartafol actual',
  addCursorFile: 'Ficheiro no cursor',
  addGroup: 'Engadir',
  arrangeGroup: 'Ordenar',
  moveUp: 'Subir',
  moveDown: 'Baixar',
  indent: 'Meter no submenú',
  outdent: 'Sacar do submenú',
  remove: 'Retirar',
  details: 'Entrada',
  noSelection: 'Escolla unha entrada á esquerda ou engada unha.',
  label: 'Título',
  program: 'Orde (programa ou script)',
  programHelp:
    'Un nome de programa que se atope no PATH (code, notepad.exe) ou unha ruta absoluta; ~ é o seu cartafol persoal. En macOS tamén unha .app.',
  params: 'Parámetros',
  paramsHelp:
    '%P%N ficheiro no cursor (ruta completa) · %N o seu nome · %O nome sen extensión · %E extensión · %P / %T cartafol do panel activo / do outro panel · %S todas as entradas marcadas · %% un signo de porcentaxe. As comiñas agrupan palabras.',
  workingDir: 'Cartafol inicial',
  workingDirHelp: 'Baleiro = cartafol do panel activo. Pódense usar %P, %T e ~.',
  terminal: 'Executar nunha xanela de terminal',
  terminalHelp: 'Mostra a saída; a xanela queda aberta despois.',
  folder: 'Cartafol',
  folderHelp: 'Ruta absoluta ou ~/… – o panel activo vai alí.',
  shortcut: 'Atallo',
  shortcutHelp: 'Opcional, coa notación dos atallos, como Alt+Shift+1 ou Mod+Shift+E.',
  shortcutInvalid: 'Este non é un atallo válido.',
  shortcutTaken: (owner: string) => `Xa o usa «${owner}».`,
  separatorInfo: 'Unha liña divisoria entre entradas.',
  submenuInfo: 'As entradas de debaixo con máis sangría pertencen a este submenú.',
  newProgram: 'Programa novo',
  newFolder: 'Cartafol novo',
  newSubmenu: 'Submenú novo',
  problems: {
    label: 'O título está baleiro.',
    program: 'A orde ten que ser un nome de programa ou unha ruta absoluta, sen marcadores.',
    folder: 'O cartafol ten que ser unha ruta absoluta (ou comezar por ~).',
    params_quote: 'Hai unhas comiñas sen pechar nos parámetros.',
    params_files: '%S ten que ser unha palabra propia nos parámetros.',
    working_dir: 'O cartafol inicial ten que ser absoluto (ou comezar por %P, %T ou ~).',
    too_deep: 'Hai submenús aniñados de máis.',
    too_long: 'Hai parámetros de máis.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? 'Hai que corrixir 1 entrada antes de gardar.'
      : `Hai que corrixir ${n} entradas antes de gardar.`,
  file: (path: string) => `Gárdase en ${path}`,
  cancel: 'Cancelar',
  save: 'Gardar',
  saveFailed: (reason: string) => `Non se puido gardar: ${reason}`,
  loadFailed: (reason: string) => `Non se puido cargar o menú de inicio: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `Iniciouse ${label}` : `Iniciouse ${label} ${n} veces`,
  noFolder: 'Non hai ningún cartafol no panel activo.',
  tooMany: (max: number) => `Como máximo ${max} entradas.`,
};
