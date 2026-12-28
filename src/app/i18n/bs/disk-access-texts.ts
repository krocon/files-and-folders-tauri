import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** macOS has no Bosnian: the English names of its settings are added. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Potpuni pristup disku',
  checking: 'Provjera…',
  granted:
    'Potpuni pristup disku je uključen. macOS više ne traži dozvolu za pojedinačne fascikle.',
  denied:
    'macOS posebno traži dozvolu za svako zaštićeno mjesto – Dokumente, Radnu površinu, Preuzimanja, vanjske i mrežne diskove. Ta pitanja se ne mogu spojiti u jedno. Uz potpuni pristup disku više se ne pojavljuju.',
  unknown: 'Nije moguće utvrditi da li je potpuni pristup disku uključen.',
  notNeeded: 'Ovu dozvolu ima samo macOS. Na ovom sistemu ne treba ništa uraditi.',
  howTo: 'Kako ga uključiti',
  step1:
    'Otvorite System Settings → Privacy & Security → Full Disk Access (Postavke sistema → Privatnost i sigurnost → Potpuni pristup disku).',
  step2:
    'Uključite „Files and Folders”. Ako nije na listi, dodajte ga pomoću „+” iz fascikle Applications (ili iz fascikle iz koje ste ga pokrenuli).',
  step3: 'Ponovo pokrenite Files and Folders – macOS nudi „Quit & Reopen”.',
  unsigned:
    'macOS vezuje dozvolu za potpis aplikacije. Ako se prekidač isključi nakon ažuriranja (naprimjer sa starije nepotpisane verzije), uklonite staru stavku pomoću „−”, ponovo dodajte trenutnu aplikaciju pomoću „+” i provjerite da u fascikli Applications nije ostala zastarjela kopija.',
  openFailed: 'Postavke sistema se nisu otvorile.',
  openSettings: 'Otvori postavke sistema',
  recheck: 'Provjeri ponovo',
  close: 'Zatvori',
  hint: 'macOS traži dozvolu za svaku fasciklu posebno. Potpuni pristup disku ukida ta pitanja.',
  details: 'Detalji…',
  dismiss: 'Ne prikazuj više',
};
