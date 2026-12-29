import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Másolás',
  move: 'Áthelyezés',
  entries: (n: number) => `${n} elem`,
  counting: 'számlálás…',
  counted: (files: number, dirs: number, size: string) => `${files} fájl, ${dirs} mappa, ${size}`,
  unreadable: (n: number) => ` (${n} nem olvasható)`,
  to: 'Célmappa',
  suggestions: 'Javaslatok',
  newName: 'Név a célmappában',
  ifExists: 'Ha egy fájl már létezik',
  conflictDefaults: {
    ask: 'Kérdezzen rá',
    overwrite: 'Felülírás',
    skip: 'Kihagyás',
    overwriteIfNewer: 'Felülírás, ha újabb',
    rename: 'Mindkettő megtartása (új név)',
  },
  background: 'Futtatás a háttérben (más feladatokkal párhuzamosan)',
  sameNames: (names: readonly string[]) =>
    `Különböző mappákból származó elemek neve azonos (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – a célmappában összetalálkoznak.`,
  sameNamesOverwrite:
    'A „Felülírás” beállítással egy későbbi elem kérdés nélkül lecseréli az azonos nevű korábbit.',
  cancel: 'Mégse',
  ctrlEnter: 'Ctrl/⌘+Enter: indítás · Esc: mégse',
  targetIsFile: 'A cél egy fájl – válasszon mappát.',
  sameFolder:
    'A forrásmappa és a célmappa azonos – válasszon másik mappát, vagy adjon meg új nevet.',
  sameFolderMulti: 'A forrásmappa és a célmappa azonos – válasszon másik mappát.',
  emptyTarget: 'Adjon meg egy célmappát.',

  deleteTitle: 'Törlés',
  deletePermanentTitle: 'Végleges törlés',
  deleteTrashMessage: (n: number) => `A Kukába helyez ${n} elemet?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Véglegesen töröl ${num(n)} elemet${detail ? ` (${detail})` : ''}? Ez a művelet nem vonható vissza.`,
  filesAndSize: (files: number, size: string) => `${num(files)} fájl, ${size}`,
  sizeUnknown: 'ismeretlen – nem sikerült megszámolni',
  noCountInArchive: 'archívumon belül nincs számlálás',
  trashHint: (n: number) =>
    n === 1 ? 'A Kukából visszaállíthatja.' : 'A Kukából visszaállíthatja őket.',
  moreEntries: (n: number) => `… és további ${n}`,
  deleteSize: 'Méret',
  sizeAtLeast: (size: string) => `legalább ${size}`,
  countedSoFar: (n: number) =>
    `Eddig ${n} elem megszámolva – a számlálás még tart, de már törölhet`,
  filesAndDirs: (files: number, dirs: number) => `${num(files)} fájl, ${num(dirs)} mappa`,
  toTrash: 'Áthelyezés a Kukába',
  deletePermanent: 'Végleges törlés',

  dangerTitle: 'Figyelem',
  danger: (d: Danger) =>
    d === 'root'
      ? 'meghajtó vagy kötet gyökere'
      : d === 'home'
        ? 'a saját mappája'
        : 'rendszermappa',
  dangerConfirm: 'Tudom, mit teszek – ezek az útvonalak is szerepeljenek',

  mkdirTitle: 'Új mappa',
  mkdirLabel: 'Mappanév',
  mkdirHelp: 'Az a/b/c egymásba ágyazott mappákat hoz létre.',
  mkdirConfirm: 'Létrehozás',
  createFileTitle: 'Új fájl',
  createFileLabel: 'Fájlnév',
  createFileConfirm: 'Létrehozás',
  renameTitle: 'Átnevezés',
  renameLabel: 'Új név',
  renameConfirm: 'Átnevezés',
  renameAnyway: 'Átnevezés mindenképpen',
  currentName: 'Jelenlegi név',
  emptyName: 'Adjon meg egy nevet.',

  nothingSelected: 'Nincs kijelölve semmi – jelöljön ki elemeket, vagy vigye a kurzort egy elemre.',
  noFolder: 'Ez a panel nem mutat mappát.',
  oneEntry: 'Az átnevezéshez pontosan egy elem kell.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${n} hiba – részletek a Feladatok között.`,
  failed: (title: string, message: string) => `${title}: nem sikerült – ${message}`,
  otherPanel: 'Másik panel',
  thisPanel: 'Ez a panel',
  tabGroup: 'Lap',
  favouriteGroup: 'Kedvenc',
  recentGroup: 'Legutóbbi',
  link: 'Hivatkozás létrehozása',
  linkConfirm: 'Hivatkozás létrehozása',
  linkName: 'A hivatkozás neve',
  relative: 'Relatív hivatkozás (érvényes marad, ha a forrás és a hivatkozás együtt költözik)',
  ifLinkExists: 'Ha a név már létezik',
  linkExists: {
    fail: 'Hiba jelzése (soha nem cseréli le)',
    keepBoth: 'Mindkettő megtartása (új név)',
  },
  linkFromArchive:
    'Az archívumban lévő elemekre nem hozható létre hivatkozás – előbb bontsa ki őket.',
};
