import type { PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { FLAT_EN } from '../../features/flat/flat-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) {
    return one;
  }
  const mod10 = a % 10;
  const mod100 = a % 100;
  return mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
}

const entries = (n: number) => `${formatCount(n)} ${pl(n, 'element', 'elementy', 'elementów')}`;

/** Polskie teksty widoku płaskiego (design 038). */
export const flat: PartialTranslation<typeof FLAT_EN> = {
  header: (folder) => `Widok płaski: ${folder}`,
  headerTitle: (root) => `Wszystkie pliki poniżej ${root} – Mod+B: powrót do normalnego widoku`,
  tabTitle: (path) => `Widok płaski: ${path}`,
  entries,
  listing: 'Wczytywanie listy…',
  refreshing: 'Aktualizowanie…',
  truncated: (n) => `limit ${formatCount(n)} – niepełna`,
  cancelled: 'zatrzymano – niepełna',
  showDirs: 'Pokaż foldery',
  normalView: 'Normalny widok',
  normalViewTitle: 'Powrót do normalnego widoku (Mod+B)',
  finished: (n) => `Widok płaski: ${entries(n)}`,
  finishedTruncated: (n) => `Widok płaski: ${entries(n)} – lista niepełna (limit)`,
  pathColumn: 'Ścieżka',
  notHere: 'Widok płaski wymaga lokalnego folderu',
};
