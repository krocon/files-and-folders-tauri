import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the starter menu (design 032). */
export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Startmeny',
  title: 'Ändra startmenyn',
  intro:
    'Din egen snabbstartsmeny (menyn Start, Alt+S): program och skript med parametrar, mappar att hoppa till, undermenyer. Inget körs genom ett skal – varje parameterord är ett argument.',
  entries: 'Poster',
  noEntries: 'Inga poster än – lägg till en med knapparna nedan.',
  listHelp: 'Alt+↑/↓ flyttar, Alt+→/← in i/ut ur undermenyn ovanför, Delete tar bort.',
  kinds: {
    program: 'Program',
    folder: 'Mapp',
    submenu: 'Undermeny',
    separator: 'Avgränsare',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Mapp',
  addSubmenu: 'Undermeny',
  addSeparator: 'Avgränsare',
  addCurrentFolder: 'Aktuell mapp',
  addCursorFile: 'Filen vid markören',
  addGroup: 'Lägg till',
  arrangeGroup: 'Ordna',
  moveUp: 'Upp',
  moveDown: 'Ner',
  indent: 'In i undermeny',
  outdent: 'Ut ur undermeny',
  remove: 'Ta bort',
  details: 'Post',
  noSelection: 'Välj en post till vänster eller lägg till en.',
  label: 'Titel',
  program: 'Kommando (program eller skript)',
  programHelp:
    'Ett programnamn som finns i PATH (code, notepad.exe) eller en absolut sökväg; ~ är din hemmapp. I macOS även en .app.',
  params: 'Parametrar',
  paramsHelp:
    '%P%N filen vid markören (fullständig sökväg) · %N dess namn · %O namn utan filtillägg · %E filtillägg · %P / %T den aktiva / andra panelens mapp · %S alla markerade objekt · %% ett procenttecken. Citattecken håller ihop ord.',
  workingDir: 'Startmapp',
  workingDirHelp: 'Tomt = den aktiva panelens mapp. %P, %T och ~ är tillåtna.',
  terminal: 'Kör i ett terminalfönster',
  terminalHelp: 'Visar utdata; fönstret förblir öppet efteråt.',
  folder: 'Mapp',
  folderHelp: 'Absolut sökväg eller ~/… – den aktiva panelen går dit.',
  shortcut: 'Kortkommando',
  shortcutHelp: 'Valfritt, skrivs som Alt+Shift+1 eller Mod+Shift+E.',
  shortcutInvalid: 'Det här är inget giltigt kortkommando.',
  shortcutTaken: (owner: string) => `Används redan av ”${owner}”.`,
  separatorInfo: 'En avgränsande linje mellan poster.',
  submenuInfo: 'Poster under den med större indrag hör till den här undermenyn.',
  newProgram: 'Nytt program',
  newFolder: 'Ny mapp',
  newSubmenu: 'Ny undermeny',
  problems: {
    label: 'Titeln är tom.',
    program: 'Kommandot måste vara ett programnamn eller en absolut sökväg, utan platshållare.',
    folder: 'Mappen måste vara en absolut sökväg (eller börja med ~).',
    params_quote: 'Ett citattecken i parametrarna är inte avslutat.',
    params_files: '%S måste vara ett eget parameterord.',
    working_dir: 'Startmappen måste vara absolut (eller börja med %P, %T eller ~).',
    too_deep: 'För många undermenyer i varandra.',
    too_long: 'För många parametrar.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 post måste rättas innan du kan spara.'
      : `${n} poster måste rättas innan du kan spara.`,
  file: (path: string) => `Sparas i ${path}`,
  cancel: 'Avbryt',
  save: 'Spara',
  saveFailed: (reason: string) => `Det gick inte att spara: ${reason}`,
  loadFailed: (reason: string) => `Det gick inte att läsa in startmenyn: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} har startats` : `${label} har startats ${n} gånger`,
  noFolder: 'Det finns ingen mapp i den aktiva panelen.',
  tooMany: (max: number) => `Högst ${max} poster.`,
};
