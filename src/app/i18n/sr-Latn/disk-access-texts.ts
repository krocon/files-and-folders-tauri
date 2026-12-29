// Made from ../sr/disk-access-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** macOS has no Serbian: the names of its settings are given in English as well. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Potpun pristup disku',
  checking: 'Proveravanje…',
  granted: 'Potpun pristup disku je uključen. macOS više ne pita za pojedinačne fascikle.',
  denied:
    'macOS posebno pita za svako zaštićeno mesto – dokumente, radnu površinu, preuzimanja, spoljne i mrežne diskove. Ta pitanja ne mogu da se spoje u jedno. Uz potpun pristup disku ona prestaju.',
  unknown: 'Nije bilo moguće utvrditi da li je potpun pristup disku uključen.',
  notNeeded: 'Ovu dozvolu ima samo macOS. Na ovom sistemu ništa nije potrebno uraditi.',
  howTo: 'Kako se uključuje',
  step1:
    'Otvorite podešavanja sistema: System Settings → Privacy & Security → Full Disk Access (potpun pristup disku).',
  step2:
    'Uključite „Files and Folders“. Ako nije na spisku, dodajte ga pomoću „+“ iz fascikle Applications (ili iz fascikle iz koje ste ga pokrenuli).',
  step3: 'Ponovo pokrenite Files and Folders – macOS nudi „Quit & Reopen“ (izađi i ponovo otvori).',
  unsigned:
    'macOS vezuje dozvolu za potpis aplikacije. Ako se prekidač posle ažuriranja vrati na isključeno (na primer, sa starije nepotpisane verzije), uklonite staru stavku pomoću „−“, ponovo dodajte trenutnu aplikaciju pomoću „+“ i proverite da u fascikli Applications nije ostala zastarela kopija.',
  openFailed: 'Podešavanja sistema se nisu otvorila.',
  openSettings: 'Otvori podešavanja sistema',
  recheck: 'Proveri ponovo',
  close: 'Zatvori',
  hint: 'macOS posebno pita za svaku fasciklu. Potpun pristup disku ukida ta pitanja.',
  details: 'Detalji…',
  dismiss: 'Ne prikazuj ponovo',
};
