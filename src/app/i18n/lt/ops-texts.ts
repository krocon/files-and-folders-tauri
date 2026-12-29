import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, errors, files, folders, form } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Kopijuoti',
  move: 'Perkelti',
  entries: (n: number) => entries(n),
  counting: 'skaičiuojama…',
  counted: (f: number, dirs: number, size: string) => `${files(f)}, ${folders(dirs)}, ${size}`,
  unreadable: (n: number) => ` (neperskaitoma: ${n})`,
  to: 'Į aplanką',
  suggestions: 'Pasiūlymai',
  newName: 'Pavadinimas paskirties aplanke',
  ifExists: 'Jei failas jau yra',
  conflictDefaults: {
    ask: 'Klausti',
    overwrite: 'Perrašyti',
    skip: 'Praleisti',
    overwriteIfNewer: 'Perrašyti, jei naujesnis',
    rename: 'Palikti abu (naujas pavadinimas)',
  },
  background: 'Vykdyti fone (greta kitų užduočių)',
  sameNames: (names: readonly string[]) =>
    `Skirtingų aplankų elementų pavadinimai sutampa (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – paskirties aplanke jie susidurs.`,
  sameNamesOverwrite:
    'Pasirinkus „Perrašyti“, vėlesnis elementas neklausiant pakeis ankstesnį tokiu pat pavadinimu.',
  cancel: 'Atšaukti',
  ctrlEnter: 'Ctrl/⌘+Enter – pradėti · Esc – atšaukti',
  targetIsFile: 'Paskirtis yra failas – pasirinkite aplanką.',
  sameFolder:
    'Šaltinio ir paskirties aplankas yra tas pats – pasirinkite kitą aplanką arba naują pavadinimą.',
  sameFolderMulti: 'Šaltinio ir paskirties aplankas yra tas pats – pasirinkite kitą aplanką.',
  emptyTarget: 'Įveskite paskirties aplanką.',

  deleteTitle: 'Ištrinti',
  deletePermanentTitle: 'Ištrinti visam laikui',
  deleteTrashMessage: (n: number) => `Perkelti ${entriesAcc(n)} į šiukšlinę?`,
  deletePermanentMessage: (n: number, detail = '') =>
    `Ištrinti ${entriesAcc(n, num(n))} visam laikui${detail ? ` (${detail})` : ''}? Šio veiksmo anuliuoti negalima.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'nežinomas – suskaičiuoti nepavyko',
  noCountInArchive: 'archyvuose neskaičiuojama',
  trashHint: (n: number) =>
    n === 1 ? 'Jį galėsite atkurti iš šiukšlinės.' : 'Juos galėsite atkurti iš šiukšlinės.',
  moreEntries: (n: number) => `… ir dar ${n}`,
  deleteSize: 'Dydis',
  sizeAtLeast: (size: string) => `bent ${size}`,
  countedSoFar: (n: number) =>
    `Kol kas ${form(n, { one: 'suskaičiuotas', few: 'suskaičiuoti', other: 'suskaičiuota' })} ${entries(n)} – tebeskaičiuojama, ištrinti galite ir nelaukdami`,
  filesAndDirs: (f: number, dirs: number) => `${files(f, num(f))}, ${folders(dirs, num(dirs))}`,
  toTrash: 'Perkelti į šiukšlinę',
  deletePermanent: 'Ištrinti visam laikui',

  dangerTitle: 'Atsargiai',
  danger: (d: Danger) =>
    d === 'root'
      ? 'disko arba tomo šaknis'
      : d === 'home'
        ? 'jūsų namų aplankas'
        : 'sistemos aplankas',
  dangerConfirm: 'Žinau, ką darau – įtraukti ir šiuos kelius',

  mkdirTitle: 'Sukurti aplanką',
  mkdirLabel: 'Aplanko pavadinimas',
  mkdirHelp: 'a/b/c sukuria vienas kitame esančius aplankus.',
  mkdirConfirm: 'Sukurti',
  createFileTitle: 'Sukurti failą',
  createFileLabel: 'Failo pavadinimas',
  createFileConfirm: 'Sukurti',
  renameTitle: 'Pervadinti',
  renameLabel: 'Naujas pavadinimas',
  renameConfirm: 'Pervadinti',
  renameAnyway: 'Vis tiek pervadinti',
  currentName: 'Dabartinis pavadinimas',
  emptyName: 'Įveskite pavadinimą.',

  nothingSelected:
    'Niekas nepasirinkta – pažymėkite elementų arba pastatykite žymeklį ant elemento.',
  noFolder: 'Šiame skydelyje nerodomas joks aplankas.',
  oneEntry: 'Pervadinti galima tik vieną elementą.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – išsamiau lange „Užduotys“.`,
  failed: (title: string, message: string) => `Nepavyko (${title}): ${message}`,
  otherPanel: 'Kitas skydelis',
  thisPanel: 'Šis skydelis',
  tabGroup: 'Kortelė',
  favouriteGroup: 'Parankinis',
  recentGroup: 'Paskutinis',
  link: 'Sukurti nuorodą',
  linkConfirm: 'Sukurti nuorodą',
  linkName: 'Nuorodos pavadinimas',
  relative: 'Santykinė nuoroda (galioja ir tada, kai šaltinis ir nuoroda perkeliami kartu)',
  ifLinkExists: 'Jei toks pavadinimas jau yra',
  linkExists: {
    fail: 'Pranešti apie klaidą (niekada nepakeisti esamo)',
    keepBoth: 'Palikti abu (naujas pavadinimas)',
  },
  linkFromArchive: 'Archyve esantiems elementams nuorodų kurti negalima – pirma juos išpakuokite.',
};
