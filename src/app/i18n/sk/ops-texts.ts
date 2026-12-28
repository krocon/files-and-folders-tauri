import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, entryWordAcc, fileWord, folderWord, form, more } from './words';

/** Texts of the file operations (central for prompt 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopírovať',
  move: 'Presunúť',
  entries: (n: number) => entries(n),
  counting: 'počíta sa…',
  counted: (files: number, dirs: number, size: string) =>
    `${files} ${fileWord(files)}, ${dirs} ${folderWord(dirs)}, ${size}`,
  unreadable: (n: number) =>
    ` (${n} ${form(n, { one: 'nečitateľná', few: 'nečitateľné', other: 'nečitateľných' })})`,
  to: 'Do priečinka',
  suggestions: 'Návrhy',
  newName: 'Názov v cieľovom priečinku',
  ifExists: 'Ak súbor existuje',
  conflictDefaults: {
    ask: 'Opýtať sa',
    overwrite: 'Prepísať',
    skip: 'Preskočiť',
    overwriteIfNewer: 'Prepísať, ak je novší',
    rename: 'Ponechať oba (nový názov)',
  },
  background: 'Spustiť na pozadí (popri iných úlohách)',
  sameNames: (names: readonly string[]) =>
    `Položky z rôznych priečinkov majú rovnaký názov (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – v cieľovom priečinku sa stretnú.`,
  sameNamesOverwrite:
    'Pri voľbe „Prepísať“ neskoršia položka bez opýtania nahradí skoršiu s rovnakým názvom.',
  cancel: 'Zrušiť',
  ctrlEnter: 'Ctrl/⌘+Enter spustí · Esc zruší',
  targetIsFile: 'Cieľom je súbor – vyberte priečinok.',
  sameFolder: 'Zdrojový a cieľový priečinok sú rovnaké – vyberte iný priečinok alebo nový názov.',
  sameFolderMulti: 'Zdrojový a cieľový priečinok sú rovnaké – vyberte iný priečinok.',
  emptyTarget: 'Zadajte cieľový priečinok.',

  deleteTitle: 'Odstrániť',
  deletePermanentTitle: 'Odstrániť natrvalo',
  deleteTrashMessage: (n: number) => `Presunúť ${entriesAcc(n)} do koša?`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `Odstrániť ${num(n)} ${entryWordAcc(n)} natrvalo${detail ? ` (${detail})` : ''}? Túto akciu nemožno vrátiť späť.`,
  filesAndSize: (files: number, size: string) => `${num(files)} ${fileWord(files)}, ${size}`,
  sizeUnknown: 'neznáma – nepodarilo sa spočítať',
  noCountInArchive: 'v archívoch sa nepočíta',
  trashHint: (n: number) => (n === 1 ? 'Môžete ju obnoviť z koša.' : 'Môžete ich obnoviť z koša.'),
  moreEntries: (n: number) => `… a ${more(n)}`,
  deleteSize: 'Veľkosť',
  sizeAtLeast: (size: string) => `najmenej ${size}`,
  countedSoFar: (n: number) =>
    `zatiaľ spočítané: ${entries(n)} – počítanie ešte prebieha, odstrániť môžete aj tak`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${fileWord(files)}, ${num(dirs)} ${folderWord(dirs)}`,
  toTrash: 'Presunúť do koša',
  deletePermanent: 'Odstrániť natrvalo',

  dangerTitle: 'Pozor',
  danger: (d: Danger) =>
    d === 'root'
      ? 'koreň disku alebo zväzku'
      : d === 'home'
        ? 'váš domovský priečinok'
        : 'systémový priečinok',
  dangerConfirm: 'Viem, čo robím – zahrnúť aj tieto cesty',

  mkdirTitle: 'Vytvoriť priečinok',
  mkdirLabel: 'Názov priečinka',
  mkdirHelp: 'a/b/c vytvorí vnorené priečinky.',
  mkdirConfirm: 'Vytvoriť',
  createFileTitle: 'Vytvoriť súbor',
  createFileLabel: 'Názov súboru',
  createFileConfirm: 'Vytvoriť',
  renameTitle: 'Premenovať',
  renameLabel: 'Nový názov',
  renameConfirm: 'Premenovať',
  renameAnyway: 'Napriek tomu premenovať',
  currentName: 'Aktuálny názov',
  emptyName: 'Zadajte názov.',

  nothingSelected: 'Nič nie je vybrané – označte položky alebo na niektorú umiestnite kurzor.',
  noFolder: 'Tento panel nezobrazuje žiadny priečinok.',
  oneEntry: 'Premenovať možno práve jednu položku.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n} ${form(n, { one: 'chyba', few: 'chyby', other: 'chýb' })} – podrobnosti v Úlohách.`,
  failed: (title: string, message: string) => `${title} – zlyhalo: ${message}`,
  otherPanel: 'Druhý panel',
  thisPanel: 'Tento panel',
  tabGroup: 'Karta',
  favouriteGroup: 'Obľúbené',
  recentGroup: 'Nedávne',
  /** Links (design 031 E8). */
  link: 'Vytvoriť odkaz',
  linkConfirm: 'Vytvoriť odkaz',
  linkName: 'Názov odkazu',
  relative: 'Relatívny odkaz (zostane platný, ak sa zdroj a odkaz presunú spolu)',
  ifLinkExists: 'Ak názov existuje',
  linkExists: {
    fail: 'Ohlásiť chybu (nikdy nenahradiť)',
    keepBoth: 'Ponechať oba (nový názov)',
  },
  linkFromArchive: 'Na položky v archíve nemožno vytvoriť odkaz – najprv ich rozbaľte.',
};
