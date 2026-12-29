import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, fileWord, folderWord, form } from './words';

/** Texty zobrazení Využití disku. */
export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Využití disku',
  tabLabel: (name: string) => `Využití disku: ${name}`,
  chartTabLabel: (name: string) => `Graf: ${name}`,
  showChart: 'Graf',
  showChartTitle: 'Zobrazí prstence nebo dlaždice a označené položky na vlastní kartě',
  chartGone: 'Toto prohledání už není v paměti – spusťte Využití disku znovu.',
  noChartTab: 'Na druhé straně není místo pro kartu s grafem – zavřete tam některou kartu.',
  selection: 'Výběr',
  headerTitle: 'Využití disku – Enter otevře složku, Backspace přejde výš, F8 smaže',
  objects: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'objekt', few: 'objekty', other: 'objektů' })}`,
  scanning: (entries: number, size: string) =>
    `prohledávání… ${formatCount(entries)} ${entryWord(entries)}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${formatCount(entries)} ${entryWord(entries)} za ${seconds} s`,
  asOf: (time: string) => `stav z ${time}`,
  incomplete: 'neúplné (zastaveno)',
  unreadable: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'nečitelná', few: 'nečitelné', other: 'nečitelných' })}`,
  simplified: 'zjednodušeno (velmi mnoho položek)',
  stop: 'Zastavit',
  rescan: 'Prohledat znovu',
  rescanTitle: 'Znovu prohledá zobrazenou složku (Ctrl/⌘+R)',
  everything: 'Vše',
  largest: 'Největší soubory',
  smallFiles: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'menší soubor', few: 'menší soubory', other: 'menších souborů' })}`,
  rest: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'menší položka', few: 'menší položky', other: 'menších položek' })}`,
  shareColumn: 'Podíl',
  itemsColumn: 'Objekty',
  // chart
  chartLabel: 'Graf',
  sunburst: 'Prstence',
  treemap: 'Dlaždice',
  chartAria: (name: string, parts: string) => `Využití disku pro ${name}: ${parts}`,
  up: 'O úroveň výš',
  tipSize: (allocated: string, logical: string) => `${allocated} na disku · velikost ${logical}`,
  tipShare: (pct: string) => `${pct} zobrazené složky`,
  tipObjects: (files: number, dirs: number) =>
    `${formatCount(files)} ${fileWord(files)}, ${formatCount(dirs)} ${folderWord(dirs)}`,
  mountNote: 'jiný disk – neprohledáno',
  unreadableNote: 'nepodařilo se přečíst',
  // basket
  basketTitle: 'Označeno ke smazání',
  basketEmpty:
    'Položky označené mezerníkem nebo klávesou Insert – napříč všemi složkami – se shromažďují zde.',
  basketSum: (n: number, size: string) => `${formatCount(n)} ${entryWord(n)} · ${size}`,
  remove: 'Smazat…',
  basketRemoving: (n: number) =>
    `${formatCount(n)} ${form(n, { one: 'se maže', few: 'se mažou', other: 'se maže' })}`,
  removeTitle: 'Přesune označené položky do koše (F8; Shift+F8 maže trvale)',
  clear: 'Zrušit označení všeho',
  unmark: (name: string) => `Zrušit označení ${name}`,
  inMarkedFolder: 'v označené složce',
  // volume
  volumeUsed: 'prohledáno',
  volumeUncounted: 'nezapočítáno',
  volumeFree: 'volné',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} prohledáno · ${uncounted} nezapočítáno (bez přístupu, snímky, systém) · ${free} volných z ${total}`,
  // messages
  noFolder: 'Označte složky nebo umístěte kurzor na složku.',
  filesIgnored: 'Označené soubory se vynechají – prohledávají se jen složky.',
  notInArchive: 'Využití disku pracuje se skutečnými složkami, ne uvnitř archivu.',
  notInResult: 'Ne na kartě výsledků – nejprve otevřete složku.',
  notHere: 'Ne v zobrazení Využití disku.',
  network: 'Síťový disk – prohledání může chvíli trvat.',
  tooManyTabs: 'Příliš mnoho karet – nejprve některou zavřete.',
  mountNotScanned: 'Toto je jiný disk – nebyl prohledán. Prohledejte ho samostatně.',
  unreadableFolder: 'Tuto složku se nepodařilo přečíst.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Prohledání je staré méně než minutu.'
      : `Prohledání je staré ${formatCount(minutes)} ${form(minutes, { one: 'minutu', few: 'minuty', other: 'minut' })} – složky se od té doby mohly změnit.`,
  cancelled: 'Prohledání bylo zastaveno dříve, než začalo.',
};
