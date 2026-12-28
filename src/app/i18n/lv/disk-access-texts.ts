import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Pilna piekļuve diskam',
  checking: 'Pārbauda…',
  granted: 'Pilna piekļuve diskam ir ieslēgta. macOS vairs nejautā par atsevišķām mapēm.',
  denied:
    'macOS jautā atsevišķi par katru aizsargāto vietu – Documents, Desktop, Downloads, ārējiem un tīkla diskiem. Šos jautājumus nevar apvienot vienā. Ar pilnu piekļuvi diskam tie vairs netiek uzdoti.',
  unknown: 'Nevarēja noteikt, vai pilna piekļuve diskam ir ieslēgta.',
  notNeeded: 'Šāda atļauja ir tikai macOS. Šajā sistēmā nekas nav jādara.',
  howTo: 'Kā to ieslēgt',
  step1: 'Atveriet System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Ieslēdziet „Files and Folders”. Ja tās sarakstā nav, pievienojiet to ar „+” no mapes Applications (vai mapes, no kuras to palaidāt).',
  step3: 'Restartējiet Files and Folders – macOS piedāvā „Quit & Reopen”.',
  unsigned:
    'macOS piesaista atļauju lietotnes parakstam. Ja pēc atjaunināšanas slēdzis atkal ir izslēgts (piemēram, pēc vecākas neparakstītas versijas), noņemiet veco ierakstu ar „−”, pievienojiet pašreizējo lietotni vēlreiz ar „+” un pārliecinieties, ka mapē Applications nav palikusi novecojusi kopija.',
  openFailed: 'System Settings neatvērās.',
  openSettings: 'Atvērt System Settings',
  recheck: 'Pārbaudīt vēlreiz',
  close: 'Aizvērt',
  hint: 'macOS jautā par katru mapi atsevišķi. Ar pilnu piekļuvi diskam šie jautājumi beidzas.',
  details: 'Detaļas…',
  dismiss: 'Vairs nerādīt',
};
