import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { files } from './words';

const episodes = (n: number) => (n === 1 ? '1 επεισόδιο' : `${n} επεισόδια`);

const seasons = (n: number) => `${n} σεζόν`;

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Ομαδοποίηση σειράς ανά σεζόν – ${episodes(n)} σε ${seasons(s)}`,
  titleScanning: 'Ομαδοποίηση σειράς ανά σεζόν',
  template: 'Όνομα φακέλου',
  custom: 'Δικό μου πρότυπο…',
  customTemplate: 'Πρότυπο ({n} = 1, {nn} = 01)',
  target: 'Προορισμός',
  targets: {
    other: 'Φάκελος της άλλης πλευράς',
    source: 'Ο ίδιος ο φάκελος της σειράς',
    otherSeries: 'Άλλη πλευρά + φάκελος με το όνομα της σειράς',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Περισσότερες σειρές θα αναμειγνύονταν στους ίδιους φακέλους σεζόν – επιλέξτε «Άλλη πλευρά + φάκελος με το όνομα της σειράς» ή «Ο ίδιος ο φάκελος της σειράς».',
  blockedSeriesName: (name: string, why: string) =>
    `Το «${name}» δεν μπορεί να είναι όνομα φακέλου: ${why}`,
  seriesCount: (n: number) => (n === 1 ? `${n} φάκελος σειράς` : `${n} φάκελοι σειρών`),
  noOtherPanel: '(η άλλη πλευρά δεν εμφανίζει φάκελο)',
  subtitles: 'Μαζί και οι υπότιτλοι',
  showIgnored: 'Εμφάνιση αρχείων που αγνοούνται',
  videos: 'Βίντεο',
  junk: 'Πρόσθετα (αγνοούνται)',
  junkDirs: 'Φάκελοι',
  cleanup: 'Μετά τη μετακίνηση, καθαρισμός των φακέλων release (κάδος, με προεπισκόπηση)',
  preview: 'Προεπισκόπηση',
  scanning: 'Συλλογή αρχείων …',
  colNr: 'Αρ.',
  colSource: 'Προέλευση',
  colSeason: 'Σεζόν',
  colEpisode: 'Επεισόδιο',
  colTarget: 'Προορισμός',
  colInfo: 'Πληροφορίες',
  infoOk: 'OK',
  infoSubtitle: 'υπότιτλος',
  infoInPlace: 'ήδη στον φάκελο της σεζόν του',
  infoCopied: (folder: string) => `ήδη στο ${folder}`,
  infoUnrecognized: 'δεν βρέθηκε σεζόν/επεισόδιο',
  infoJunkDir: (name: string) => `στον φάκελο ${name}`,
  infoJunk: 'πρόσθετο',
  infoNotVideo: 'δεν είναι βίντεο',
  infoDuplicate: 'επεισόδιο δύο φορές',
  infoInvalid: (why: string) => `μη έγκυρο όνομα φακέλου: ${why}`,
  templateInvalid: 'Το πρότυπο χρειάζεται {n} ή {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}${ok} για ομαδοποίηση, ${ignored} αγνοούνται, ${other} άλλα`,
  hintGaps: (list: string) => `Επεισόδια που λείπουν: ${list}`,
  hintSeries: (names: string) => `Περισσότερες σειρές σε αυτόν τον φάκελο: ${names}`,
  hintDuplicates: (n: number) =>
    `${episodes(n)} ${n === 1 ? 'βρέθηκε' : 'βρέθηκαν'} δύο φορές (περιλαμβάνονται όλα)`,
  hintTruncated: 'Δεν διαβάστηκαν όλα (πάρα πολλά αρχεία ή φάκελοι).',
  hintUnreadable: (n: number) =>
    `Δεν ήταν δυνατή η ανάγνωση ${n === 1 ? '1 φακέλου' : `${n} φακέλων`}.`,
  cancel: 'Ακύρωση',
  copy: 'Αντιγραφή',
  move: 'Μετακίνηση',
  noFolder: 'Αυτή η πλευρά δεν εμφανίζει τοπικό φάκελο',
  failed: (msg: string) => `Η ομαδοποίηση της σειράς απέτυχε: ${msg}`,
  withErrors: (n: number) =>
    `Η σειρά ομαδοποιήθηκε – ${files(n)} ${n === 1 ? 'απέτυχε' : 'απέτυχαν'}`,
  done: (n: number) => `Η σειρά ομαδοποιήθηκε: ${files(n)}`,
};
