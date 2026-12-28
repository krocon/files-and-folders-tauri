import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, folderWord, form } from './words';

/** Texts of the disk-usage view (design 033). */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Disknotkun',
  tabLabel: (name: string) => `Disknotkun: ${name}`,
  chartTabLabel: (name: string) => `Myndrit: ${name}`,
  showChart: 'Myndrit',
  showChartTitle: 'Sýnir hringina eða flísarnar og körfuna í sérstökum flipa',
  chartGone: 'Þessi skönnun er ekki lengur í minni – ræstu Disknotkun aftur.',
  noChartTab: 'Ekkert pláss fyrir myndritsflipann á hinni hliðinni – lokaðu flipa þar.',
  selection: 'Val',
  headerTitle: 'Disknotkun – Enter opnar möppu, Backspace fer upp, F8 fjarlægir',
  objects: (n: number) => `${formatCount(n)} ${form(n, { one: 'hlutur', other: 'hlutir' })}`,
  scanning: (entries: number, size: string) => `skanna… ${formatCount(entries)} atriði, ${size}`,
  scanned: (entries: number, seconds: string) => `${formatCount(entries)} atriði á ${seconds} sek.`,
  asOf: (time: string) => `frá ${time}`,
  incomplete: 'ófullkomið (stöðvað)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'ólæsilegt', other: 'ólæsileg' })}`,
  simplified: 'einfaldað (mjög mörg atriði)',
  stop: 'Stöðva',
  rescan: 'Skanna aftur',
  rescanTitle: 'Skannar möppuna sem er sýnd aftur (Ctrl/⌘+R)',
  everything: 'Allt',
  largest: 'Stærstu skrár',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'minni skrá', other: 'minni skrár' })}`,
  rest: (n: number) => `${formatCount(n)} minni atriði`,
  shareColumn: 'Hlutfall',
  itemsColumn: 'Hlutir',
  // chart
  chartLabel: 'Myndrit',
  sunburst: 'Hringir',
  treemap: 'Flísar',
  chartAria: (name: string, parts: string) => `Disknotkun ${name}: ${parts}`,
  up: 'Upp um eitt stig',
  tipSize: (allocated: string, logical: string) => `${allocated} á diski · ${logical} að stærð`,
  tipShare: (pct: string) => `${pct} af möppunni sem er sýnd`,
  tipObjects: (files: number, dirs: number) =>
    `${formatCount(files)} ${fileWord(files)}, ${formatCount(dirs)} ${folderWord(dirs)}`,
  mountNote: 'annað drif – ekki skannað',
  unreadableNote: 'ekki var hægt að lesa',
  // basket
  basketTitle: 'Merkt til fjarlægingar',
  basketEmpty:
    'Merktu atriði með bilslá eða Insert – í hvaða möppu sem er – til að safna þeim hér.',
  basketSum: (n: number, size: string) => `${formatCount(n)} atriði · ${size}`,
  remove: 'Fjarlægja…',
  basketRemoving: (n: number) => `verið er að fjarlægja ${formatCount(n)}`,
  removeTitle: 'Færir merktu atriðin í ruslakörfuna (F8; Shift+F8 eyðir varanlega)',
  clear: 'Afmerkja allt',
  unmark: (name: string) => `Afmerkja ${name}`,
  inMarkedFolder: 'í merktri möppu',
  // volume
  volumeUsed: 'skannað',
  volumeUncounted: 'ekki talið',
  volumeFree: 'laust',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skannað · ${uncounted} ekki talið (enginn aðgangur, skyndimyndir, kerfi) · ${free} laust af ${total}`,
  // messages
  noFolder: 'Merktu möppur eða settu bendilinn á möppu.',
  filesIgnored: 'Merktum skrám er sleppt – aðeins möppur eru skannaðar.',
  notInArchive: 'Disknotkun virkar á raunverulegar möppur, ekki inni í safnskrá.',
  notInResult: 'Ekki í niðurstöðuflipa – opnaðu möppu fyrst.',
  notHere: 'Ekki í disknotkunarsýninni.',
  network: 'Netdrif – skönnunin gæti tekið nokkurn tíma.',
  tooManyTabs: 'Of margir flipar – lokaðu einum fyrst.',
  mountNotScanned: 'Þetta er annað drif – það var ekki skannað. Skannaðu það sérstaklega.',
  unreadableFolder: 'Ekki var hægt að lesa þessa möppu.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skönnunin er innan við mínútu gömul.'
      : `Skönnunin er ${formatCount(minutes)} ${form(minutes, { one: 'mínútu', other: 'mínútna' })} gömul – möppur gætu hafa breyst síðan.`,
  cancelled: 'Skönnunin var stöðvuð áður en hún hófst.',
};
