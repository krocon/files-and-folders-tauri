import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Startmenu',
  title: 'Redigér startmenuen',
  intro:
    'Din egen menu til hurtig start (menuen Start, Alt+S): programmer og scripts med parametre, mapper at springe til, undermenuer. Intet køres gennem en shell – hvert ord i parametrene er ét argument.',
  entries: 'Punkter',
  noEntries: 'Ingen punkter endnu – tilføj et med knapperne nedenfor.',
  listHelp: 'Alt+↑/↓ flytter, Alt+→/← ind i / ud af undermenuen ovenover, Delete fjerner.',
  kinds: {
    program: 'Program',
    folder: 'Mappe',
    submenu: 'Undermenu',
    separator: 'Skillelinje',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Mappe',
  addSubmenu: 'Undermenu',
  addSeparator: 'Skillelinje',
  addCurrentFolder: 'Aktuel mappe',
  addCursorFile: 'Fil under markøren',
  addGroup: 'Tilføj',
  arrangeGroup: 'Arrangér',
  moveUp: 'Op',
  moveDown: 'Ned',
  indent: 'Ind i undermenu',
  outdent: 'Ud af undermenu',
  remove: 'Fjern',
  details: 'Punkt',
  noSelection: 'Vælg et punkt til venstre, eller tilføj et.',
  label: 'Titel',
  program: 'Kommando (program eller script)',
  programHelp:
    'Et programnavn, der findes i PATH (code, notepad.exe), eller en absolut sti; ~ er din hjemmemappe. På macOS også en .app.',
  params: 'Parametre',
  paramsHelp:
    '%P%N fil under markøren (fuld sti) · %N dens navn · %O navn uden filtypenavn · %E filtypenavn · %P / %T det aktive / andet panels mappe · %S alle markerede elementer · %% et procenttegn. Anførselstegn samler ord.',
  workingDir: 'Startmappe',
  workingDirHelp: 'Tom = det aktive panels mappe. %P, %T og ~ er tilladt.',
  terminal: 'Kør i et terminalvindue',
  terminalHelp: 'Viser outputtet; vinduet forbliver åbent bagefter.',
  folder: 'Mappe',
  folderHelp: 'Absolut sti eller ~/… – det aktive panel går dertil.',
  shortcut: 'Genvej',
  shortcutHelp: 'Valgfri, skrevet som i genvejsfilen, f.eks. Alt+Shift+1 eller Mod+Shift+E.',
  shortcutInvalid: 'Dette er ikke en gyldig genvej.',
  shortcutTaken: (owner: string) => `Bruges allerede af ”${owner}”.`,
  separatorInfo: 'En linje, der adskiller punkter.',
  submenuInfo: 'Punkter under den med større indrykning hører til denne undermenu.',
  newProgram: 'Nyt program',
  newFolder: 'Ny mappe',
  newSubmenu: 'Ny undermenu',
  problems: {
    label: 'Titlen er tom.',
    program: 'Kommandoen skal være et programnavn eller en absolut sti, uden pladsholdere.',
    folder: 'Mappen skal være en absolut sti (eller begynde med ~).',
    params_quote: 'Et anførselstegn i parametrene er ikke lukket.',
    params_files: '%S skal være et selvstændigt ord i parametrene.',
    working_dir: 'Startmappen skal være absolut (eller begynde med %P, %T eller ~).',
    too_deep: 'For mange undermenuer inde i hinanden.',
    too_long: 'For mange parametre.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 punkt skal rettes, før der kan gemmes.'
      : `${n} punkter skal rettes, før der kan gemmes.`,
  file: (path: string) => `Gemmes i ${path}`,
  cancel: 'Annullér',
  save: 'Gem',
  saveFailed: (reason: string) => `Kunne ikke gemme: ${reason}`,
  loadFailed: (reason: string) => `Startmenuen kunne ikke indlæses: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} startet` : `${label} startet ${n} gange`,
  noFolder: 'Der er ingen mappe i det aktive panel.',
  tooMany: (max: number) => `Højst ${max} punkter.`,
};
