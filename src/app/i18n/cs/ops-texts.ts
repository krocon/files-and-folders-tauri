import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  entries,
  entriesAcc,
  entryWordAcc,
  fileWord,
  files as countedFiles,
  folderWord,
  folders,
  form,
  more,
} from './words';

/** Texty operací se soubory. */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopírovat',
  move: 'Přesunout',
  entries,
  counting: 'počítání…',
  counted: (files: number, dirs: number, size: string) =>
    `${countedFiles(files)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) =>
    ` (${n} ${form(n, { one: 'nečitelná', few: 'nečitelné', other: 'nečitelných' })})`,
  to: 'Do složky',
  suggestions: 'Návrhy',
  newName: 'Název v cílové složce',
  ifExists: 'Pokud soubor existuje',
  conflictDefaults: {
    ask: 'Zeptat se',
    overwrite: 'Přepsat',
    skip: 'Přeskočit',
    overwriteIfNewer: 'Přepsat, pokud je novější',
    rename: 'Ponechat oba (nový název)',
  },
  background: 'Spustit na pozadí (vedle ostatních úloh)',
  sameNames: (names: readonly string[]) =>
    `Položky z různých složek mají stejný název (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – v cílové složce se střetnou.`,
  sameNamesOverwrite:
    'Při volbě „Přepsat“ nahradí pozdější položka bez dotazu dřívější položku stejného názvu.',
  cancel: 'Zrušit',
  ctrlEnter: 'Ctrl/⌘+Enter spustí · Esc zruší',
  targetIsFile: 'Cíl je soubor – vyberte složku.',
  sameFolder: 'Zdrojová a cílová složka jsou stejné – vyberte jinou složku nebo nový název.',
  sameFolderMulti: 'Zdrojová a cílová složka jsou stejné – vyberte jinou složku.',
  emptyTarget: 'Zadejte cílovou složku.',

  deleteTitle: 'Smazat',
  deletePermanentTitle: 'Trvale smazat',
  deleteTrashMessage: (n: number) => `Přesunout ${entriesAcc(n)} do koše?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Trvale smazat ${num(n)} ${entryWordAcc(n)}${detail ? ` (${detail})` : ''}? Tuto akci nelze vrátit zpět.`,
  filesAndSize: (files: number, size: string) => `${num(files)} ${fileWord(files)}, ${size}`,
  sizeUnknown: 'neznámá – nepodařilo se spočítat',
  noCountInArchive: 'v archivech se nepočítá',
  trashHint: (n: number) => (n === 1 ? 'Z koše ji můžete obnovit.' : 'Z koše je můžete obnovit.'),
  moreEntries: (n: number) => `… a ${more(n)}`,
  deleteSize: 'Velikost',
  sizeAtLeast: (size: string) => `alespoň ${size}`,
  countedSoFar: (n: number) =>
    `zatím ${form(n, { one: 'spočítána', few: 'spočítány', other: 'spočítáno' })} ${entries(n)} – počítání pokračuje, smazat můžete i tak`,
  filesAndDirs: (files: number, dirs: number) =>
    `${num(files)} ${fileWord(files)}, ${num(dirs)} ${folderWord(dirs)}`,
  toTrash: 'Přesunout do koše',
  deletePermanent: 'Trvale smazat',

  dangerTitle: 'Pozor',
  danger: (d: Danger) =>
    d === 'root'
      ? 'kořen disku nebo svazku'
      : d === 'home'
        ? 'vaše domovská složka'
        : 'systémová složka',
  dangerConfirm: 'Vím, co dělám – zahrnout i tyto cesty',

  mkdirTitle: 'Vytvořit složku',
  mkdirLabel: 'Název složky',
  mkdirHelp: 'a/b/c vytvoří vnořené složky.',
  mkdirConfirm: 'Vytvořit',
  createFileTitle: 'Vytvořit soubor',
  createFileLabel: 'Název souboru',
  createFileConfirm: 'Vytvořit',
  renameTitle: 'Přejmenovat',
  renameLabel: 'Nový název',
  renameConfirm: 'Přejmenovat',
  renameAnyway: 'Přesto přejmenovat',
  currentName: 'Současný název',
  emptyName: 'Zadejte název.',

  nothingSelected: 'Nic není vybráno – označte položky nebo na některou umístěte kurzor.',
  noFolder: 'Tento panel nezobrazuje žádnou složku.',
  oneEntry: 'Přejmenovat lze právě jednu položku.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n} ${form(n, { one: 'chyba', few: 'chyby', other: 'chyb' })} – podrobnosti najdete v Úlohách.`,
  failed: (title: string, message: string) => `${title} – nezdařilo se: ${message}`,
  otherPanel: 'Druhý panel',
  thisPanel: 'Tento panel',
  tabGroup: 'Karta',
  favouriteGroup: 'Oblíbené',
  recentGroup: 'Nedávné',
  link: 'Vytvořit odkaz',
  linkConfirm: 'Vytvořit odkaz',
  linkName: 'Název odkazu',
  relative: 'Relativní odkaz (zůstane platný, pokud se zdroj a odkaz přesunou společně)',
  ifLinkExists: 'Pokud název existuje',
  linkExists: {
    fail: 'Ohlásit chybu (nikdy nenahrazovat)',
    keepBoth: 'Ponechat oba (nový název)',
  },
  linkFromArchive: 'Na položky v archivu nelze vytvořit odkaz – nejprve je rozbalte.',
};
