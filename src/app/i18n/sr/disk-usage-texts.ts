import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files, form } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Заузеће диска',
  tabLabel: (name: string) => `Заузеће диска: ${name}`,
  chartTabLabel: (name: string) => `Графикон: ${name}`,
  showChart: 'Графикон',
  showChartTitle: 'Приказује прстенове или плочице и списак за уклањање у посебној картици',
  chartGone: 'Ово скенирање више није у меморији – поново покрените „Заузеће диска“.',
  noChartTab: 'На другој страни нема места за картицу са графиконом – затворите тамо неку картицу.',
  selection: 'Избор',
  headerTitle: 'Заузеће диска – Enter отвара фасциклу, Backspace иде нагоре, F8 уклања',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'објекат', few: 'објекта', other: 'објеката' })}`,
  scanning: (n: number, size: string) => `скенирање… ${entries(n, formatCount(n))}, ${size}`,
  scanned: (n: number, seconds: string) => `${entries(n, formatCount(n))} за ${seconds} s`,
  asOf: (time: string) => `стање у ${time}`,
  incomplete: 'непотпуно (заустављено)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'нечитљива', few: 'нечитљиве', other: 'нечитљивих' })}`,
  simplified: 'поједностављено (веома много ставки)',
  stop: 'Заустави',
  rescan: 'Скенирај поново',
  rescanTitle: 'Поново скенира приказану фасциклу (Ctrl/⌘+R)',
  everything: 'Све',
  largest: 'Највеће датотеке',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, {
      one: 'мања датотека',
      few: 'мање датотеке',
      other: 'мањих датотека',
    })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'мања ставка', few: 'мање ставке', other: 'мањих ставки' })}`,
  shareColumn: 'Удео',
  itemsColumn: 'Објекти',
  chartLabel: 'Графикон',
  sunburst: 'Прстенови',
  treemap: 'Плочице',
  chartAria: (name: string, parts: string) => `Заузеће диска за ${name}: ${parts}`,
  up: 'Један ниво нагоре',
  tipSize: (allocated: string, logical: string) => `${allocated} на диску · величина ${logical}`,
  tipShare: (pct: string) => `${pct} приказане фасцикле`,
  tipObjects: (f: number, d: number) => `${files(f, formatCount(f))}, ${dirs(d, formatCount(d))}`,
  mountNote: 'други диск – није скениран',
  unreadableNote: 'није било могуће прочитати',
  basketTitle: 'Означено за уклањање',
  basketEmpty:
    'Означите ставке размакницом или тастером Insert – у било којој фасцикли – да бисте их овде сакупили.',
  basketSum: (n: number, size: string) => `${entries(n, formatCount(n))} · ${size}`,
  remove: 'Уклони…',
  basketRemoving: (n: number) => `уклања се: ${formatCount(n)}`,
  removeTitle: 'Премешта означене ставке у корпу за отпатке (F8; Shift+F8 их трајно брише)',
  clear: 'Поништи све ознаке',
  unmark: (name: string) => `Поништи ознаку: ${name}`,
  inMarkedFolder: 'у означеној фасцикли',
  volumeUsed: 'скенирано',
  volumeUncounted: 'није урачунато',
  volumeFree: 'слободно',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} скенирано · ${uncounted} није урачунато (без приступа, снимци стања, систем) · ${free} слободно од ${total}`,
  noFolder: 'Означите фасцикле или поставите курсор на фасциклу.',
  filesIgnored: 'Означене датотеке су изостављене – скенирају се само фасцикле.',
  notInArchive: 'Заузеће диска ради са правим фасциклама, а не унутар архиве.',
  notInResult: 'Не у картици са резултатима – најпре отворите фасциклу.',
  notHere: 'Не у приказу заузећа диска.',
  network: 'Мрежни диск – скенирање може да потраје.',
  tooManyTabs: 'Превише картица – најпре затворите неку.',
  mountNotScanned: 'Ово је други диск – није скениран. Скенирајте га посебно.',
  unreadableFolder: 'Ову фасциклу није било могуће прочитати.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Скенирање је старо мање од једног минута.'
      : `Скенирање је старо ${formatCount(minutes)} ${form(minutes, {
          one: 'минут',
          few: 'минута',
          other: 'минута',
        })} – фасцикле су се у међувремену можда промениле.`,
  cancelled: 'Скенирање је заустављено пре него што је почело.',
};
