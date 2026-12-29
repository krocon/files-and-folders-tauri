import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** macOS has no Montenegrin: the names of its settings are given in English as well. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Potpun pristup disku',
  checking: 'Provjeravanje…',
  granted: 'Potpun pristup disku je uključen. macOS više ne pita za pojedinačne fascikle.',
  denied:
    'macOS posebno pita za svako zaštićeno mjesto – dokumente, radnu površinu, preuzimanja, spoljne i mrežne diskove. Ta pitanja se ne mogu spojiti u jedno. Uz potpun pristup disku ona prestaju.',
  unknown: 'Nije bilo moguće utvrditi da li je potpun pristup disku uključen.',
  notNeeded: 'Ovu dozvolu ima samo macOS. Na ovom sistemu ništa nije potrebno uraditi.',
  howTo: 'Kako se uključuje',
  step1:
    'Otvorite podešavanja sistema: System Settings → Privacy & Security → Full Disk Access (potpun pristup disku).',
  step2:
    'Uključite „Files and Folders“. Ako nije na spisku, dodajte ga pomoću „+“ iz fascikle Applications (ili iz fascikle iz koje ste ga pokrenuli).',
  step3: 'Ponovo pokrenite Files and Folders – macOS nudi „Quit & Reopen“ (izađi i ponovo otvori).',
  unsigned:
    'macOS vezuje dozvolu za potpis aplikacije. Ako se prekidač poslije ažuriranja vrati na isključeno (na primjer, sa starije nepotpisane verzije), uklonite staru stavku pomoću „−“, ponovo dodajte trenutnu aplikaciju pomoću „+“ i provjerite da u fascikli Applications nije ostala zastarjela kopija.',
  openFailed: 'Podešavanja sistema se nisu otvorila.',
  openSettings: 'Otvori podešavanja sistema',
  recheck: 'Provjeri ponovo',
  close: 'Zatvori',
  hint: 'macOS posebno pita za svaku fasciklu. Potpun pristup disku ukida ta pitanja.',
  details: 'Detalji…',
  dismiss: 'Ne prikazuj ponovo',
};
