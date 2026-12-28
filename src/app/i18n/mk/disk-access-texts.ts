import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

// macOS has no Macedonian: the names of its settings stay English, as the user sees them there
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Целосен пристап до дискот (Full Disk Access)',
  checking: 'Се проверува…',
  granted: 'Целосниот пристап до дискот е вклучен. macOS повеќе не прашува за одделни папки.',
  denied:
    'macOS прашува посебно за секое заштитено место – Documents, Desktop, Downloads, надворешни и мрежни дискови. Овие прашања не може да се спојат во едно. Со целосен пристап до дискот тие престануваат.',
  unknown: 'Не можеше да се утврди дали е вклучен целосниот пристап до дискот.',
  notNeeded: 'Оваа дозвола ја има само macOS. На овој систем нема што да се направи.',
  howTo: 'Како да го вклучите',
  step1: 'Отворете System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Вклучете „Files and Folders“. Ако не е во списокот, додајте ја со „+“ од Applications (или од папката од која сте ја стартувале).',
  step3: 'Стартувајте ја Files and Folders повторно – macOS нуди „Quit & Reopen“.',
  unsigned:
    'macOS ја врзува дозволата за потписот на апликацијата. Ако прекинувачот се врати по ажурирање (на пример од постара непотпишана верзија), отстранете ја старата ставка со „−“, додајте ја повторно тековната апликација со „+“ и проверете да не остане застарена копија во Applications.',
  openFailed: 'System Settings не се отвори.',
  openSettings: 'Отвори System Settings',
  recheck: 'Провери повторно',
  close: 'Затвори',
  hint: 'macOS прашува посебно за секоја папка. Целосниот пристап до дискот ги прекинува овие прашања.',
  details: 'Детали…',
  dismiss: 'Не прикажувај повторно',
};
