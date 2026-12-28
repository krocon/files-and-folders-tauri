import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Curăță Mac-ul (Mole)',
  checking: 'Se caută Mole…',
  unsupported: 'Mole este disponibil doar pe macOS.',
  missing: 'Mole nu este instalat.',
  installInfo:
    'Mole este un program gratuit de curățare pentru Mac (GPL-3.0, de tw93). Files and Folders îl poate instala cu Homebrew din homebrew-core. Nu include Mole și nu îl actualizează – actualizările rămân în seama Homebrew.',
  noBrew:
    'Homebrew nu a fost găsit, așa că Mole nu poate fi instalat de aici. Instalați mai întâi Homebrew sau rulați într-un terminal:',
  install: 'Instalează cu Homebrew',
  homepage: 'Deschide pagina proiectului',
  copyCommand: 'Copiază comanda',
  installing: 'Se instalează Mole cu Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} este prea vechi – Files and Folders are nevoie de 1.53.0 sau de o versiune mai nouă. Actualizați-l într-un terminal:`
      : 'Acest Mole nu își comunică versiunea – Files and Folders are nevoie de 1.53.0 sau de o versiune mai nouă. Actualizați-l într-un terminal:',
  scanning:
    'Pasul 1 din 2 – previzualizare. Mole caută ce s-ar putea curăța; încă nu se șterge nimic.',
  stepsLabel: 'Zonele parcurse de Mole',
  stepDone: 'gata',
  stepRunning: 'în curs',
  starting: 'Se pornește…',
  idle: 'Nu există încă nicio previzualizare.',
  makePreview: 'Creează previzualizarea',
  refresh: 'Actualizează previzualizarea',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Zonă',
  colPath: 'Cale',
  colSize: 'Dimensiune',
  tableLabel: 'Ce ar elimina Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'În plus, fără cale',
  systemSkipped: 'Memoriile cache ale sistemului rămân neatinse (necesită sudo).',
  summary: (space: string, items: number) => `Posibil: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => counted('model protejat', 'modele protejate')(n),
  showWhitelist: 'Afișează lista albă',
  notRecognised:
    'Files and Folders nu a recunoscut formatul acestei previzualizări. Acesta este textul original al Mole:',
  adminSession:
    'Este posibil ca Mole să aibă acces de administrator pe acest Mac (sudo fără parolă). Atunci ar curăța și memoriile cache ale sistemului – Files and Folders nu face acest lucru. Rulați în schimb într-un terminal:',
  reveal: 'Afișează în panou',
  protect: 'Protejează',
  protectHint:
    '„Protejează” adaugă calea în lista albă a Mole. După aceea, Mole ar putea păstra mai mult decât acest element (dosarele de deasupra lui).',
  clean: 'Curăță…',
  close: 'Închide',
  cancel: 'Anulează',
  cleaning: 'Pasul 2 din 2 – Mole curăță…',
  done: 'Mole a terminat.',
  cancelledClean: 'Anulat. Ce a șters Mole până atunci rămâne șters.',
  newPreview: 'Previzualizare nouă',
  retry: 'Reîncearcă',
  failed: 'Nu a funcționat.',
  confirmTitle: 'Curățați acum?',
  confirmPermanent: 'Mole șterge definitiv – nu mută nimic în coșul de gunoi.',
  confirmTrashCount: (n: number) => `Mole golește coșul de gunoi (${entries(n)}).`,
  confirmTrashMaybe: 'Mole golește coșul de gunoi, dacă până atunci nu este gol.',
  confirmDecides:
    'Mole decide din nou când rulează. Pot fi mai multe sau mai puține elemente decât în previzualizare.',
  confirmTools: 'Pentru aceasta, Mole rulează și alte programe (de exemplu Homebrew, npm).',
  confirmSpace: (space: string) => `Previzualizarea a găsit aproximativ ${space}.`,
  confirmClean: 'Curăță',
};
