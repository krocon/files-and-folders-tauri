import type { GroupMode } from '../../features/groupfiles/group-engine';
import type { GF_EN } from '../../features/groupfiles/groupfiles-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

const groupCount = (n: number) =>
  `${n} ${form(n, { one: 'skupina', few: 'skupiny', other: 'skupin' })}`;

/** Texty dialogu Seskupit soubory. */
export const groupfiles: PartialTranslation<typeof GF_EN> = {
  title: (n: number, groups: number) => `Seskupit soubory – ${entries(n)} → ${groupCount(groups)}`,
  mode: 'Režim',
  modes: {
    runningNumber: 'Pořadové číslo',
    newFolder: 'Nová složka (ručně)',
    minusSeparator: 'Oddělovač minus',
    firstWord: 'První slovo',
    firstLetter: 'První písmeno',
    firstLetterLower: 'První písmeno malé',
    firstLetterUpper: 'První písmeno velké',
    twoLetters: 'Dvě písmena',
    twoLettersLower: 'Dvě písmena malá',
    twoLettersUpper: 'Dvě písmena velká',
    metadata: 'Podle metadat',
  } satisfies Record<GroupMode, string>,
  newFolder: 'Nová složka',
  minSize: 'Min. velikost skupiny',
  minSizeNone: 'žádná',
  ignoreBrackets: 'Ignorovat [ ] a ( )',
  useSourceDir: 'Zdrojová složka jako kořen',
  root: 'Kořen',
  noOtherPanel: '(druhá strana nezobrazuje žádnou složku)',
  preview: 'Náhled',
  colNr: 'Č.',
  colName: 'Zdroj',
  colGroup: 'Skupina',
  colInfo: 'Informace',
  infoOk: 'OK',
  infoNone: 'bez skupiny',
  infoSmall: (min: number) => `skupina menší než ${min}`,
  summary: (groups: number, ok: number, rest: number) =>
    `${groupCount(groups)} · ${ok} k seskupení · ${rest} bez skupiny`,
  cancel: 'Zrušit',
  copy: 'Kopírovat',
  move: 'Přesunout',
  noFolder: 'Tato strana nezobrazuje žádnou složku',
  nothingSelected: 'V této složce není co seskupit',
  failed: (msg: string) => `Seskupení se nezdařilo: ${msg}`,
  withErrors: (n: number) =>
    `Seskupení dokončeno – ${entries(n)} ${form(n, { one: 'selhala', few: 'selhaly', other: 'selhalo' })}`,
  done: (n: number) => `Seskupeno: ${entries(n)}`,
  nameInvalid: 'není platný název složky',
  nameChars: 'obsahuje / \\ : * ? " < > | nebo řídicí znaky',
  nameEnd: 'končí tečkou nebo mezerou',
  nameLong: 'příliš dlouhý',
  pattern: 'Vzor názvu složky',
  insert: 'Vložit…',
  insertLabel: 'Vložit zástupný symbol',
  year: 'rok',
  yearMonth: 'rok-měsíc',
  day: 'den',
  patternEmpty: 'Zadejte vzor',
  patternNoPlaceholder: 'Vzor potřebuje zástupný symbol, například [=@taken;YM]',
  patternUnknown: (token: string) => `Neznámý zástupný symbol: ${token}`,
  progress: (done: number, total: number) => `Metadata: načteno ${done} z ${total}`,
  retry: 'Zkusit znovu',
  metaReasons: {
    unreadable: 'metadata nelze přečíst',
    noValue: 'žádná hodnota',
    reading: 'načítání…',
    needsTool: 'vyžaduje ExifTool',
    notRead: 'metadata nenačtena',
  },
};
