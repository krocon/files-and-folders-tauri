import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Poln dostop do diska',
  checking: 'Preverjanje…',
  granted: 'Poln dostop do diska je vklopljen. macOS ne sprašuje več za posamezne mape.',
  denied:
    'macOS sprašuje posebej za vsako zaščiteno mesto – Dokumenti, Namizje, Prenosi, zunanji in omrežni pogoni. Teh vprašanj ni mogoče združiti v eno. S polnim dostopom do diska se ne pojavljajo več.',
  unknown: 'Ni bilo mogoče ugotoviti, ali je poln dostop do diska vklopljen.',
  notNeeded: 'To dovoljenje ima samo macOS. V tem sistemu ni treba storiti ničesar.',
  howTo: 'Kako ga vklopiti',
  step1:
    'Odprite sistemske nastavitve → Zasebnost in varnost → Poln dostop do diska (Privacy & Security → Full Disk Access).',
  step2:
    'Vklopite »Files and Folders«. Če aplikacije ni na seznamu, jo dodajte z gumbom »+« iz mape Applications (ali iz mape, iz katere ste jo zagnali).',
  step3: 'Znova zaženite Files and Folders – macOS ponudi »Končaj in znova odpri« (Quit & Reopen).',
  unsigned:
    'macOS veže dovoljenje na podpis aplikacije. Če se stikalo po posodobitvi ponastavi (na primer pri starejši nepodpisani različici), odstranite stari vnos z gumbom »−«, znova dodajte trenutno aplikacijo z gumbom »+« in se prepričajte, da v mapi Applications ni ostala zastarela kopija.',
  openFailed: 'Sistemske nastavitve se niso odprle.',
  openSettings: 'Odpri sistemske nastavitve',
  recheck: 'Preveri znova',
  close: 'Zapri',
  hint: 'macOS sprašuje za vsako mapo posebej. Poln dostop do diska ta vprašanja odpravi.',
  details: 'Podrobnosti…',
  dismiss: 'Ne prikazuj več',
};
