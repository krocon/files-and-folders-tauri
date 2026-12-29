import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Qasja e plotë në disk (Full Disk Access)',
  checking: 'Po kontrollohet…',
  granted: 'Qasja e plotë në disk është aktive. macOS nuk pyet më për dosje të veçanta.',
  denied:
    'macOS pyet veçmas për çdo vend të mbrojtur – Documents, Desktop, Downloads, disqet e jashtme dhe të rrjetit. Këto pyetje nuk mund të bashkohen në një të vetme. Me qasjen e plotë në disk ato pushojnë.',
  unknown: 'Nuk u përcaktua dot nëse qasja e plotë në disk është aktive.',
  notNeeded: 'Këtë leje e ka vetëm macOS. Në këtë sistem nuk ka asgjë për të bërë.',
  howTo: 'Si ta aktivizoni',
  step1: 'Hapni System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Aktivizoni „Files and Folders“. Nëse nuk është në listë, shtojeni me „+“ nga Applications (ose nga dosja ku e nisët).',
  step3: 'Rinisni Files and Folders – macOS ofron „Quit & Reopen“.',
  unsigned:
    'macOS e lidh lejen me nënshkrimin e aplikacionit. Nëse çelësi fiket pas një përditësimi (për shembull nga një version më i vjetër i panënshkruar), hiqni zërin e vjetër me „−“, shtoni përsëri aplikacionin aktual me „+“ dhe sigurohuni që në Applications të mos ketë mbetur kopje e vjetruar.',
  openFailed: 'System Settings nuk u hap.',
  openSettings: 'Hap System Settings',
  recheck: 'Kontrollo përsëri',
  close: 'Mbyll',
  hint: 'macOS pyet veçmas për çdo dosje. Qasja e plotë në disk u jep fund këtyre pyetjeve.',
  details: 'Detajet…',
  dismiss: 'Mos e shfaq më',
};
