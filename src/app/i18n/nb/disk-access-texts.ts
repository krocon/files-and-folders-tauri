import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Full disktilgang',
  checking: 'Kontrollerer…',
  granted: 'Full disktilgang er på. macOS spør ikke lenger om enkeltmapper.',
  denied:
    'macOS spør separat for hvert beskyttet sted – Dokumenter, Skrivebord, Nedlastinger, eksterne stasjoner og nettverksstasjoner. Disse spørsmålene kan ikke slås sammen til ett. Med full disktilgang forsvinner de.',
  unknown: 'Det var ikke mulig å finne ut om full disktilgang er på.',
  notNeeded:
    'Det er bare macOS som har denne tillatelsen. Du trenger ikke å gjøre noe på dette systemet.',
  howTo: 'Slik slår du det på',
  step1: 'Åpne Systeminnstillinger → Personvern og sikkerhet → Full disktilgang.',
  step2:
    'Slå på «Files and Folders». Hvis appen ikke står i listen, legger du den til med «+» fra Programmer (eller mappen du startet den fra).',
  step3: 'Start Files and Folders på nytt – macOS tilbyr «Avslutt og åpne på nytt».',
  unsigned:
    'macOS knytter tillatelsen til appens signatur. Hvis bryteren tilbakestilles etter en oppdatering (for eksempel fra en eldre, usignert versjon), fjerner du den gamle oppføringen med «−», legger til den nåværende appen igjen med «+» og kontrollerer at det ikke ligger en utdatert kopi i Programmer.',
  openFailed: 'Systeminnstillinger ble ikke åpnet.',
  openSettings: 'Åpne Systeminnstillinger',
  recheck: 'Kontroller på nytt',
  close: 'Lukk',
  hint: 'macOS spør separat for hver mappe. Full disktilgang gjør slutt på disse spørsmålene.',
  details: 'Detaljer…',
  dismiss: 'Ikke vis igjen',
};
