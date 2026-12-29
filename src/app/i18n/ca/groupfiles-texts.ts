import type { GroupMode } from '../../features/groupfiles/group-engine';
import type { GF_EN } from '../../features/groupfiles/groupfiles-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elements`);

const groupCount = (n: number) => (n === 1 ? '1 grup' : `${n} grups`);

export const groupfiles: PartialTranslation<typeof GF_EN> = {
  title: (n: number, groups: number) =>
    `Agrupa els fitxers – ${entries(n)} → ${groupCount(groups)}`,
  mode: 'Mode',
  modes: {
    runningNumber: 'Número correlatiu',
    newFolder: 'Carpeta nova (manualment)',
    minusSeparator: 'Separador guió',
    firstWord: 'Primera paraula',
    firstLetter: 'Primera lletra',
    firstLetterLower: 'Primera lletra en minúscula',
    firstLetterUpper: 'Primera lletra en majúscula',
    twoLetters: 'Dues lletres',
    twoLettersLower: 'Dues lletres en minúscula',
    twoLettersUpper: 'Dues lletres en majúscula',
    metadata: 'Segons les metadades',
  } satisfies Record<GroupMode, string>,
  newFolder: 'Carpeta nova',
  minSize: 'Mida mín. del grup',
  minSizeNone: 'cap',
  ignoreBrackets: 'Ignora [ ] i ( )',
  useSourceDir: 'Carpeta d’origen com a arrel',
  root: 'Arrel',
  noOtherPanel: '(l’altre costat no mostra cap carpeta)',
  preview: 'Previsualització',
  colNr: 'Núm.',
  colName: 'Origen',
  colGroup: 'Grup',
  colInfo: 'Informació',
  infoOk: 'Correcte',
  infoNone: 'sense grup',
  infoSmall: (min: number) => `grup de menys de ${min}`,
  summary: (groups: number, ok: number, rest: number) =>
    `${groupCount(groups)} · ${ok} per agrupar · ${rest} sense grup`,
  cancel: 'Cancel·la',
  copy: 'Copia',
  move: 'Mou',
  noFolder: 'Aquest costat no mostra cap carpeta',
  nothingSelected: 'No hi ha res per agrupar en aquesta carpeta',
  failed: (msg: string) => `L’agrupació ha fallat: ${msg}`,
  withErrors: (n: number) =>
    `Agrupació acabada – ${n === 1 ? '1 element ha fallat' : `${n} elements han fallat`}`,
  done: (n: number) => (n === 1 ? 'S’ha agrupat 1 element' : `S’han agrupat ${n} elements`),
  nameInvalid: 'no és un nom de carpeta vàlid',
  nameChars: 'conté / \\ : * ? " < > | o caràcters de control',
  nameEnd: 'acaba amb un punt o un espai',
  nameLong: 'massa llarg',
  pattern: 'Patró del nom de carpeta',
  insert: 'Insereix…',
  insertLabel: 'Insereix una variable',
  year: 'any',
  yearMonth: 'any-mes',
  day: 'dia',
  patternEmpty: 'Introduïu un patró',
  patternNoPlaceholder: 'El patró necessita una variable, per exemple [=@taken;YM]',
  patternUnknown: (token: string) => `Variable desconeguda: ${token}`,
  progress: (done: number, total: number) => `Metadades: llegides ${done} de ${total}`,
  retry: 'Torna-ho a provar',
  metaReasons: {
    unreadable: 'no es poden llegir les metadades',
    noValue: 'cap valor',
    reading: 's’està llegint…',
    needsTool: 'necessita ExifTool',
    notRead: 'metadades sense llegir',
  },
};
