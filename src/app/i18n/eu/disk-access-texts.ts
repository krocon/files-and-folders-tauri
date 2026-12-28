import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Disko osorako sarbidea',
  checking: 'Egiaztatzen…',
  granted:
    'Disko osorako sarbidea aktibatuta dago. macOS sistemak ez du gehiago galdetuko karpeta bakoitzeko.',
  denied:
    'macOS sistemak babestutako leku bakoitzeko galdetzen du bereizita – Dokumentuak, Mahaigaina, Deskargak, kanpoko eta sareko unitateak. Galdera hauek ezin dira bakar batean bildu. Disko osorako sarbidearekin amaitu egiten dira.',
  unknown: 'Ezin izan da jakin disko osorako sarbidea aktibatuta dagoen.',
  notNeeded: 'Baimen hau macOS sisteman bakarrik dago. Sistema honetan ez dago ezer egin beharrik.',
  howTo: 'Nola aktibatu',
  step1:
    'Ireki Sistemaren ezarpenak → Pribatutasuna eta segurtasuna → Disko osorako sarbidea (ingelesez: System Settings → Privacy & Security → Full Disk Access).',
  step2:
    'Aktibatu “Files and Folders”. Zerrendan ez badago, gehitu “+” botoiarekin Aplikazioak karpetatik (edo abiarazi zenuen karpetatik).',
  step3:
    'Berrabiarazi Files and Folders – macOS sistemak “Irten eta berriro ireki” aukera eskaintzen du.',
  unsigned:
    'macOS sistemak aplikazioaren sinadurari lotzen dio baimena. Eguneraketa baten ondoren etengailua berrezartzen bada (adibidez, sinatu gabeko bertsio zahar batetik), kendu sarrera zaharra “−” botoiarekin, gehitu berriro uneko aplikazioa “+” botoiarekin, eta ziurtatu Aplikazioak karpetan ez dela kopia zaharkiturik geratzen.',
  openFailed: 'Sistemaren ezarpenak ez dira ireki.',
  openSettings: 'Ireki Sistemaren ezarpenak',
  recheck: 'Egiaztatu berriro',
  close: 'Itxi',
  hint: 'macOS sistemak karpeta bakoitzeko galdetzen du bereizita. Disko osorako sarbideak galdera hauek amaitzen ditu.',
  details: 'Xehetasunak…',
  dismiss: 'Ez erakutsi berriro',
};
