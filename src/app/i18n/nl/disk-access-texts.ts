import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Volledige schijftoegang',
  checking: 'Controleren…',
  granted:
    'Volledige schijftoegang is ingeschakeld. macOS vraagt niet meer per map om toestemming.',
  denied:
    'macOS vraagt apart toestemming voor elke beveiligde plek – Documenten, Bureaublad, Downloads, externe schijven en netwerkschijven. Deze vragen kunnen niet tot één vraag worden gebundeld. Met volledige schijftoegang verdwijnen ze.',
  unknown: 'Kan niet vaststellen of volledige schijftoegang is ingeschakeld.',
  notNeeded: 'Alleen macOS kent deze toestemming. Op dit systeem hoef je niets te doen.',
  howTo: 'Zo schakel je het in',
  step1: 'Open Systeeminstellingen → Privacy en beveiliging → Volledige schijftoegang.',
  step2:
    'Schakel “Files and Folders” in. Staat de app niet in de lijst, voeg hem dan met “+” toe vanuit Programma’s (of de map van waaruit je hem hebt gestart).',
  step3: 'Start Files and Folders opnieuw – macOS biedt “Stop en open opnieuw” aan.',
  unsigned:
    'macOS koppelt de toestemming aan de handtekening van de app. Springt de schakelaar na een update terug (bijvoorbeeld na een oudere, niet-ondertekende versie), verwijder dan het oude item met “−”, voeg de huidige app opnieuw toe met “+” en controleer of er geen verouderde kopie in Programma’s is achtergebleven.',
  openFailed: 'Systeeminstellingen kan niet worden geopend.',
  openSettings: 'Systeeminstellingen openen',
  recheck: 'Opnieuw controleren',
  close: 'Sluiten',
  hint: 'macOS vraagt voor elke map apart toestemming. Met volledige schijftoegang verdwijnen deze vragen.',
  details: 'Details…',
  dismiss: 'Niet meer tonen',
};
