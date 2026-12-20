import { translatable } from '../../core/i18n/i18n';
import { DISK_ACCESS_DE } from './disk-access-texts.de';
import { DISK_ACCESS_ES } from './disk-access-texts.es';
import { DISK_ACCESS_FR } from './disk-access-texts.fr';
import { DISK_ACCESS_PL } from './disk-access-texts.pl';
import { DISK_ACCESS_RU } from './disk-access-texts.ru';

/** Texts for Full Disk Access on macOS; German in `disk-access-texts.de.ts`. */
export const DISK_ACCESS_EN = {
  title: 'Full Disk Access',
  checking: 'Checking…',
  granted: 'Full Disk Access is on. macOS no longer asks for single folders.',
  denied:
    'macOS asks separately for every protected place – Documents, Desktop, Downloads, external and network drives. These questions cannot be combined into one. With Full Disk Access they stop.',
  unknown: 'It could not be determined whether Full Disk Access is on.',
  notNeeded: 'Only macOS has this permission. There is nothing to do on this system.',
  howTo: 'How to switch it on',
  step1: 'Open System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Switch on “Files and Folders”. If it is not in the list, add it with “+” from Applications (or the folder where you launched it).',
  step3: 'Restart Files and Folders – macOS offers “Quit & Reopen”.',
  unsigned:
    'macOS ties the permission to the app’s signature. If the switch resets after an update (for example from an older unsigned version), remove the old entry with “−”, add the current app again with “+”, and make sure no outdated copy remains in Applications.',
  openFailed: 'System Settings did not open.',
  openSettings: 'Open System Settings',
  recheck: 'Check again',
  close: 'Close',
  hint: 'macOS asks for every folder separately. Full Disk Access ends these questions.',
  details: 'Details…',
  dismiss: 'Don’t show again',
};

export const DISK_ACCESS_TEXTS = translatable('diskAccess', DISK_ACCESS_EN, {
  de: DISK_ACCESS_DE,
  fr: DISK_ACCESS_FR,
  es: DISK_ACCESS_ES,
  pl: DISK_ACCESS_PL,
  ru: DISK_ACCESS_RU,
});
