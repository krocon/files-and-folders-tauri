import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Fuld diskadgang',
  checking: 'Kontrollerer…',
  granted: 'Fuld diskadgang er slået til. macOS spørger ikke længere om enkelte mapper.',
  denied:
    'macOS spørger særskilt om hvert beskyttet sted – Dokumenter, Skrivebord, Overførsler, eksterne drev og netværksdrev. Disse spørgsmål kan ikke samles i ét. Med Fuld diskadgang hører de op.',
  unknown: 'Det kunne ikke afgøres, om Fuld diskadgang er slået til.',
  notNeeded: 'Kun macOS har denne tilladelse. Der er intet at gøre på dette system.',
  howTo: 'Sådan slår du det til',
  step1: 'Åbn Systemindstillinger → Anonymitet & sikkerhed → Fuld diskadgang.',
  step2:
    'Slå ”Files and Folders” til. Hvis appen ikke er på listen, så tilføj den med ”+” fra Programmer (eller den mappe, du startede den fra).',
  step3: 'Genstart Files and Folders – macOS tilbyder ”Slut & åbn igen”.',
  unsigned:
    'macOS knytter tilladelsen til appens signatur. Hvis kontakten nulstilles efter en opdatering (f.eks. fra en ældre, usigneret version), så fjern det gamle punkt med ”−”, tilføj den aktuelle app igen med ”+”, og sørg for, at der ikke ligger en forældet kopi i Programmer.',
  openFailed: 'Systemindstillinger blev ikke åbnet.',
  openSettings: 'Åbn Systemindstillinger',
  recheck: 'Kontrollér igen',
  close: 'Luk',
  hint: 'macOS spørger særskilt om hver mappe. Med Fuld diskadgang hører disse spørgsmål op.',
  details: 'Detaljer…',
  dismiss: 'Vis ikke igen',
};
