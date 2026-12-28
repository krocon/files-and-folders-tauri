import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries as countEntries, files as countFiles, folders } from './words';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Выкарыстанне дыска',
  tabLabel: (name: string) => `Выкарыстанне дыска: ${name}`,
  chartTabLabel: (name: string) => `Дыяграма: ${name}`,
  showChart: 'Дыяграма',
  showChartTitle: 'Паказвае кольцы або пліткі і кошык у асобнай укладцы',
  chartGone: 'Гэтага сканавання больш няма ў памяці – запусціце «Выкарыстанне дыска» зноў.',
  noChartTab: 'На іншай панэлі няма месца для ўкладкі з дыяграмай – закрыйце там адну ўкладку.',
  selection: 'Выбар',
  headerTitle: 'Выкарыстанне дыска – Enter адкрывае папку, Backspace пераходзіць вышэй, F8 выдаляе',
  objects: (n: number) => counted('аб’ект', 'аб’екты', 'аб’ектаў')(n, formatCount(n)),
  scanning: (entries: number, size: string) =>
    `сканаванне… ${countEntries(entries, formatCount(entries))}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${countEntries(entries, formatCount(entries))} за ${seconds} с`,
  asOf: (time: string) => `станам на ${time}`,
  incomplete: 'не цалкам (спынена)',
  unreadable: (n: number) => `не чытаецца: ${formatCount(n)}`,
  simplified: 'спрошчана (вельмі шмат элементаў)',
  stop: 'Спыніць',
  rescan: 'Сканаваць зноў',
  rescanTitle: 'Сканаваць паказаную папку зноў (Ctrl/⌘+R)',
  everything: 'Усё',
  largest: 'Найбольшыя файлы',
  smallFiles: (n: number) =>
    counted('меншы файл', 'меншыя файлы', 'меншых файлаў')(n, formatCount(n)),
  rest: (n: number) =>
    counted('меншы элемент', 'меншыя элементы', 'меншых элементаў')(n, formatCount(n)),
  shareColumn: 'Доля',
  itemsColumn: 'Аб’екты',
  // chart
  chartLabel: 'Дыяграма',
  sunburst: 'Кольцы',
  treemap: 'Пліткі',
  chartAria: (name: string, parts: string) => `Выкарыстанне дыска: ${name}: ${parts}`,
  up: 'На ўзровень вышэй',
  tipSize: (allocated: string, logical: string) => `${allocated} на дыску · ${logical} памер`,
  tipShare: (pct: string) => `${pct} ад паказанай папкі`,
  tipObjects: (files: number, dirs: number) =>
    `${countFiles(files, formatCount(files))}, ${folders(dirs, formatCount(dirs))}`,
  mountNote: 'іншы дыск – не сканаваўся',
  unreadableNote: 'не ўдалося прачытаць',
  // basket
  basketTitle: 'Пазначана для выдалення',
  basketEmpty:
    'Пазначайце элементы прабелам або клавішай Insert – ва ўсіх папках, – каб сабраць іх тут.',
  basketSum: (n: number, size: string) => `${countEntries(n, formatCount(n))} · ${size}`,
  remove: 'Выдаліць…',
  basketRemoving: (n: number) => `выдаляецца: ${formatCount(n)}`,
  removeTitle: 'Перамяшчае пазначаныя элементы ў сметніцу (F8; Shift+F8 выдаляе назаўсёды)',
  clear: 'Зняць усе пазнакі',
  unmark: (name: string) => `Зняць пазнаку: ${name}`,
  inMarkedFolder: 'у пазначанай папцы',
  // volume
  volumeUsed: 'прасканавана',
  volumeUncounted: 'не ўлічана',
  volumeFree: 'вольна',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `прасканавана ${scanned} · не ўлічана ${uncounted} (няма доступу, здымкі, сістэма) · вольна ${free} з ${total}`,
  // messages
  noFolder: 'Пазначце папкі або пастаўце курсор на папку.',
  filesIgnored: 'Пазначаныя файлы прапускаюцца – скануюцца толькі папкі.',
  notInArchive: 'Выкарыстанне дыска працуе са звычайнымі папкамі, а не ўнутры архіва.',
  notInResult: 'Недаступна ва ўкладцы вынікаў – спачатку адкрыйце папку.',
  notHere: 'Недаступна ў рэжыме выкарыстання дыска.',
  network: 'Сеткавы дыск – сканаванне можа заняць пэўны час.',
  tooManyTabs: 'Занадта шмат укладак – спачатку закрыйце адну.',
  mountNotScanned: 'Гэта іншы дыск – ён не сканаваўся. Праскануйце яго асобна.',
  unreadableFolder: 'Не ўдалося прачытаць гэту папку.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Сканаванне выканана менш за хвіліну таму.'
      : `Сканаванне выканана ${counted('хвіліну', 'хвіліны', 'хвілін')(minutes, formatCount(minutes))} таму – з таго часу папкі маглі змяніцца.`,
  cancelled: 'Сканаванне спынена да пачатку.',
};
