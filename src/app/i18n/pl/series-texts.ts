import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SG_EN } from '../../features/seriesgroup/series-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

const files = (n: number) => `${n} ${pl(n, 'plik', 'pliki', 'plików')}`;
const episodes = (n: number) => `${n} ${pl(n, 'odcinek', 'odcinki', 'odcinków')}`;
const seasonsIn = (n: number) => `${n} ${Math.abs(n) === 1 ? 'sezonie' : 'sezonach'}`;

/** Polskie teksty okna „Grupuj seriale według sezonów” (design 045). */
export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n, s) => `Grupuj seriale według sezonów – ${episodes(n)} w ${seasonsIn(s)}`,
  titleScanning: 'Grupuj seriale według sezonów',
  template: 'Nazwa folderu',
  custom: 'Własny szablon…',
  customTemplate: 'Szablon ({n} = 1, {nn} = 01)',
  target: 'Cel',
  targets: {
    other: 'Folder z drugiej strony',
    source: 'Sam folder serialu',
    otherSeries: 'Druga strona + folder o nazwie serialu',
  },
  blockedMixed:
    'Kilka seriali wymieszałoby się w tych samych folderach sezonów – wybierz „Druga strona + folder o nazwie serialu” lub „Sam folder serialu”.',
  blockedSeriesName: (name, why) => `„${name}” nie może być nazwą folderu: ${why}`,
  seriesCount: (n) => `${n} ${pl(n, 'folder serialu', 'foldery seriali', 'folderów seriali')}`,
  noOtherPanel: '(druga strona nie pokazuje żadnego folderu)',
  subtitles: 'Dołącz napisy',
  showIgnored: 'Pokaż ignorowane pliki',
  videos: 'Wideo',
  junk: 'Dodatki (ignorowane)',
  junkDirs: 'Foldery',
  cleanup: 'Po przeniesieniu wyczyść foldery wydań (kosz, z podglądem)',
  preview: 'Podgląd',
  scanning: 'Zbieranie plików …',
  colNr: 'Nr',
  colSource: 'Źródło',
  colSeason: 'Sezon',
  colEpisode: 'Odcinek',
  colTarget: 'Cel',
  colInfo: 'Info',
  infoOk: 'OK',
  infoSubtitle: 'napisy',
  infoInPlace: 'już w folderze sezonu',
  infoCopied: (folder) => `już w ${folder}`,
  infoUnrecognized: 'nie rozpoznano sezonu/odcinka',
  infoJunkDir: (name) => `w folderze ${name}`,
  infoJunk: 'dodatek',
  infoNotVideo: 'nie jest wideo',
  infoDuplicate: 'odcinek podwójnie',
  infoInvalid: (why) => `nieprawidłowa nazwa folderu: ${why}`,
  templateInvalid: 'Szablon wymaga {n} lub {nn}.',
  summary: (perSeason, ok, ignored, other) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} do zgrupowania, ${ignored} ignorowanych, ${other} innych`,
  hintGaps: (list) => `Brakujące odcinki: ${list}`,
  hintSeries: (names) => `Kilka seriali w tym folderze: ${names}`,
  hintDuplicates: (n) =>
    `${episodes(n)} ${pl(n, 'znaleziony podwójnie', 'znalezione podwójnie', 'znalezionych podwójnie')} (wszystkie zostaną uwzględnione)`,
  hintTruncated: 'Nie odczytano wszystkiego (zbyt wiele plików lub folderów).',
  hintUnreadable: (n) =>
    `Nie udało się odczytać ${n} ${Math.abs(n) === 1 ? 'folderu' : 'folderów'}.`,
  cancel: 'Anuluj',
  copy: 'Kopiuj',
  move: 'Przenieś',
  noFolder: 'Ta strona nie pokazuje lokalnego folderu',
  failed: (msg) => `Grupowanie seriali nie powiodło się: ${msg}`,
  withErrors: (n) =>
    `Seriale pogrupowane – niepowodzenie dla ${n} ${Math.abs(n) === 1 ? 'pliku' : 'plików'}`,
  done: (n) => `Seriale pogrupowane: ${files(n)}`,
};
