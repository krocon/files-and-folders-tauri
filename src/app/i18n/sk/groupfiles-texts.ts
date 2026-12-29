import type { GroupMode } from '../../features/groupfiles/group-engine';
import type { GF_EN } from '../../features/groupfiles/groupfiles-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

const groupCount = (n: number) =>
  `${n} ${form(n, { one: 'skupina', few: 'skupiny', other: 'skupín' })}`;

/** Texts of the group-files dialog (central for prompt 015). */
export const groupfiles: PartialTranslation<typeof GF_EN> = {
  title: (n: number, groups: number) => `Zoskupiť súbory – ${entries(n)} → ${groupCount(groups)}`,
  mode: 'Režim',
  modes: {
    runningNumber: 'Poradové číslo',
    newFolder: 'Nový priečinok (ručne)',
    minusSeparator: 'Oddeľovač mínus',
    firstWord: 'Prvé slovo',
    firstLetter: 'Prvé písmeno',
    firstLetterLower: 'Prvé písmeno malé',
    firstLetterUpper: 'Prvé písmeno veľké',
    twoLetters: 'Dve písmená',
    twoLettersLower: 'Dve písmená malé',
    twoLettersUpper: 'Dve písmená veľké',
    metadata: 'Podľa metaúdajov',
  } satisfies Record<GroupMode, string>,
  newFolder: 'Nový priečinok',
  minSize: 'Min. veľkosť skupiny',
  minSizeNone: 'žiadna',
  ignoreBrackets: 'Ignorovať [ ] a ( )',
  useSourceDir: 'Zdrojový priečinok ako koreň',
  root: 'Koreň',
  noOtherPanel: '(druhá strana nezobrazuje žiadny priečinok)',
  preview: 'Náhľad',
  colNr: 'Č.',
  colName: 'Zdroj',
  colGroup: 'Skupina',
  colInfo: 'Info',
  infoOk: 'OK',
  infoNone: 'bez skupiny',
  infoSmall: (min: number) => `skupina menšia ako ${min}`,
  summary: (groups: number, ok: number, rest: number) =>
    `${groupCount(groups)} · na zoskupenie: ${ok} · bez skupiny: ${rest}`,
  cancel: 'Zrušiť',
  copy: 'Kopírovať',
  move: 'Presunúť',
  noFolder: 'Táto strana nezobrazuje žiadny priečinok',
  nothingSelected: 'V tomto priečinku nie je čo zoskupiť',
  failed: (msg: string) => `Zoskupenie zlyhalo: ${msg}`,
  withErrors: (n: number) =>
    `Zoskupenie dokončené – ${form(n, { one: 'zlyhala', few: 'zlyhali', other: 'zlyhalo' })} ${entries(n)}`,
  done: (n: number) => `Zoskupené: ${entries(n)}`,
  nameInvalid: 'nie je platný názov priečinka',
  nameChars: 'obsahuje / \\ : * ? " < > | alebo riadiace znaky',
  nameEnd: 'končí sa bodkou alebo medzerou',
  nameLong: 'príliš dlhý',
  pattern: 'Vzor názvu priečinka',
  insert: 'Vložiť…',
  insertLabel: 'Vložiť zástupný znak',
  year: 'rok',
  yearMonth: 'rok-mesiac',
  day: 'deň',
  patternEmpty: 'Zadajte vzor',
  patternNoPlaceholder: 'Vzor potrebuje zástupný znak, napríklad [=@taken;YM]',
  patternUnknown: (token: string) => `Neznámy zástupný znak: ${token}`,
  progress: (done: number, total: number) => `Metaúdaje: načítané ${done} z ${total}`,
  retry: 'Skúsiť znova',
  metaReasons: {
    unreadable: 'metaúdaje sa nedajú prečítať',
    noValue: 'bez hodnoty',
    reading: 'načítava sa…',
    needsTool: 'vyžaduje ExifTool',
    notRead: 'metaúdaje neprečítané',
  },
};
