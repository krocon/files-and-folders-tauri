import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts for Full Disk Access on macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Potpuni pristup disku',
  checking: 'Provjera…',
  granted: 'Potpuni pristup disku je uključen. macOS više ne pita za pojedine mape.',
  denied:
    'macOS pita zasebno za svako zaštićeno mjesto – Dokumente, Radnu površinu, Preuzimanja, vanjske i mrežne pogone. Ta se pitanja ne mogu objediniti u jedno. Uz potpuni pristup disku prestaju.',
  unknown: 'Nije bilo moguće utvrditi je li potpuni pristup disku uključen.',
  notNeeded:
    'Ovo dopuštenje postoji samo u sustavu macOS. Na ovom sustavu ne trebate ništa učiniti.',
  howTo: 'Kako ga uključiti',
  step1: 'Otvorite Postavke sustava → Privatnost i sigurnost → Potpuni pristup disku.',
  step2:
    'Uključite „Files and Folders”. Ako aplikacije nema na popisu, dodajte je znakom „+” iz mape Aplikacije (ili iz mape iz koje ste je pokrenuli).',
  step3: 'Ponovno pokrenite Files and Folders – macOS nudi „Zatvori i ponovno otvori”.',
  unsigned:
    'macOS veže dopuštenje uz potpis aplikacije. Ako se prekidač nakon ažuriranja vrati na isključeno (na primjer sa starije nepotpisane verzije), uklonite staru stavku znakom „−”, ponovno dodajte trenutačnu aplikaciju znakom „+” i provjerite da u mapi Aplikacije nije ostala zastarjela kopija.',
  openFailed: 'Postavke sustava nisu se otvorile.',
  openSettings: 'Otvori Postavke sustava',
  recheck: 'Provjeri ponovno',
  close: 'Zatvori',
  hint: 'macOS zasebno pita za svaku mapu. Uz potpuni pristup disku ta pitanja prestaju.',
  details: 'Pojedinosti…',
  dismiss: 'Ne prikazuj više',
};
