import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Aċċess sħiħ għad-disk (Full Disk Access)',
  checking: 'Qed jiċċekkja…',
  granted: 'Full Disk Access huwa mixgħul. macOS ma jibqax jistaqsi għal kull folder.',
  denied:
    'macOS jistaqsi separatament għal kull post protett – Documents, Desktop, Downloads, drives esterni u tan-netwerk. Dawn il-mistoqsijiet ma jistgħux jingħaqdu f’waħda. B’Full Disk Access jieqfu.',
  unknown: 'Ma setax jiġi stabbilit jekk Full Disk Access huwiex mixgħul.',
  notNeeded: 'Dan il-permess jeżisti biss fuq macOS. F’din is-sistema m’hemm xejn x’tagħmel.',
  howTo: 'Kif tixgħelu',
  step1: 'Iftaħ System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Ixgħel “Files and Folders”. Jekk mhux fil-lista, żidu b’“+” minn Applications (jew mill-folder minn fejn ftaħtu).',
  step3: 'Erġa’ ibda Files and Folders – macOS joffri “Quit & Reopen”.',
  unsigned:
    'macOS jorbot il-permess mal-firma tal-app. Jekk il-buttuna tintefa wara aġġornament (pereżempju minn verżjoni qadima mhux iffirmata), neħħi l-element il-qadim b’“−”, erġa’ żid l-app attwali b’“+”, u kun żgur li ma jibqax kopja antika f’Applications.',
  openFailed: 'System Settings ma nfetħitx.',
  openSettings: 'Iftaħ System Settings',
  recheck: 'Erġa’ ċċekkja',
  close: 'Agħlaq',
  hint: 'macOS jistaqsi għal kull folder separatament. Full Disk Access itemm dawn il-mistoqsijiet.',
  details: 'Dettalji…',
  dismiss: 'Terġax turi dan',
};
