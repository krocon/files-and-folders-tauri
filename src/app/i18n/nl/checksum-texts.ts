import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Controlesommen maken – ${n === 1 ? '1 item' : `${n} items`}`,
  algo: 'Algoritme',
  output: 'Schrijven',
  outputList: 'Eén controlesombestand voor alles',
  outputPerFile: 'Een controlesombestand naast elk bestand',
  name: 'Bestandsnaam',
  inFolder: 'In',
  exists: 'Het bestand bestaat – vervangen',
  perFileHelp: 'Bestaande controlesombestanden blijven behouden.',
  foldersHelp: 'Mappen worden meegenomen met alle bestanden erin; koppelingen worden overgeslagen.',
  cancel: 'Annuleren',
  create: 'Maken',
  close: 'Sluiten',
  noFolder: 'Dit paneel toont geen map',
  nothingSelected: 'Niets geselecteerd',
  noFile: 'De cursor staat niet op een bestand',
  noChecksumFile:
    'De cursor staat niet op een controlesombestand (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Controlesommen van ${n === 1 ? '1 bestand' : `${n} bestanden`} geschreven naar ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? '1 controlesombestand' : `${n} controlesombestanden`} geschreven` +
    (skipped > 0 ? `, ${skipped} behouden` : ''),
  copied: (algo: string, name: string) => `${algo} van ${name} gekopieerd`,
  failed: (reason: string) => `Controlesommen mislukt: ${reason}`,
  resultTitle: (name: string) => `Controlesommen van ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 bestand OK' : `${n} bestanden OK`),
  resultAllOk: (n: number) => (n === 1 ? '1 bestand OK.' : `Alle ${n} bestanden OK.`),
  resultProblems: (n: number) => (n === 1 ? '1 probleem' : `${n} problemen`),
  moreProblems: (n: number) => `… en nog ${n} (niet vermeld)`,
  colName: 'Naam',
  colStatus: 'Status',
  status: {
    mismatch: 'gewijzigd',
    missing: 'ontbreekt',
    unreadable: 'niet leesbaar',
    invalid: 'geen controlesomregel',
    refused: 'buiten de map – niet gelezen',
  },
  markChanged: 'Gewijzigde bestanden markeren',
  marked: (n: number) => (n === 1 ? '1 bestand gemarkeerd' : `${n} bestanden gemarkeerd`),
  cancelled: 'Het verifiëren van de controlesommen is geannuleerd',
};
