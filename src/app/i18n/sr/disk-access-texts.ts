import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** macOS has no Serbian: the names of its settings are given in English as well. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Потпун приступ диску',
  checking: 'Проверавање…',
  granted: 'Потпун приступ диску је укључен. macOS више не пита за појединачне фасцикле.',
  denied:
    'macOS посебно пита за свако заштићено место – документе, радну површину, преузимања, спољне и мрежне дискове. Та питања не могу да се споје у једно. Уз потпун приступ диску она престају.',
  unknown: 'Није било могуће утврдити да ли је потпун приступ диску укључен.',
  notNeeded: 'Ову дозволу има само macOS. На овом систему ништа није потребно урадити.',
  howTo: 'Како се укључује',
  step1:
    'Отворите подешавања система: System Settings → Privacy & Security → Full Disk Access (потпун приступ диску).',
  step2:
    'Укључите „Files and Folders“. Ако није на списку, додајте га помоћу „+“ из фасцикле Applications (или из фасцикле из које сте га покренули).',
  step3: 'Поново покрените Files and Folders – macOS нуди „Quit & Reopen“ (изађи и поново отвори).',
  unsigned:
    'macOS везује дозволу за потпис апликације. Ако се прекидач после ажурирања врати на искључено (на пример, са старије непотписане верзије), уклоните стару ставку помоћу „−“, поново додајте тренутну апликацију помоћу „+“ и проверите да у фасцикли Applications није остала застарела копија.',
  openFailed: 'Подешавања система се нису отворила.',
  openSettings: 'Отвори подешавања система',
  recheck: 'Провери поново',
  close: 'Затвори',
  hint: 'macOS посебно пита за сваку фасциклу. Потпун приступ диску укида та питања.',
  details: 'Детаљи…',
  dismiss: 'Не приказуј поново',
};
