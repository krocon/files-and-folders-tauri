import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** macOS has no Welsh interface: the names of its settings stay as the user sees them there. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Mynediad llawn i’r ddisg',
  checking: 'Yn gwirio…',
  granted: 'Mae mynediad llawn i’r ddisg ymlaen. Nid yw macOS bellach yn gofyn am ffolderi unigol.',
  denied:
    'Mae macOS yn gofyn ar wahân am bob lle gwarchodedig – Documents, Desktop, Downloads, gyriannau allanol a gyriannau rhwydwaith. Nid oes modd cyfuno’r cwestiynau hyn yn un. Gyda mynediad llawn i’r ddisg maent yn dod i ben.',
  unknown: 'Nid oedd modd pennu a yw mynediad llawn i’r ddisg ymlaen.',
  notNeeded: 'Dim ond macOS sydd â’r caniatâd hwn. Nid oes dim i’w wneud ar y system hon.',
  howTo: 'Sut i’w droi ymlaen',
  step1: 'Agorwch System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Trowch “Files and Folders” ymlaen. Os nad yw yn y rhestr, ychwanegwch ef â “+” o Applications (neu o’r ffolder y’i lansiwyd ohoni).',
  step3: 'Ailgychwynnwch Files and Folders – mae macOS yn cynnig “Quit & Reopen”.',
  unsigned:
    'Mae macOS yn clymu’r caniatâd wrth lofnod yr ap. Os yw’r switsh yn ailosod ar ôl diweddariad (er enghraifft o hen fersiwn heb ei lofnodi), tynnwch yr hen gofnod â “−”, ychwanegwch yr ap presennol eto â “+”, a gwnewch yn siŵr nad oes hen gopi ar ôl yn Applications.',
  openFailed: 'Ni wnaeth System Settings agor.',
  openSettings: 'Agor System Settings',
  recheck: 'Gwirio eto',
  close: 'Cau',
  hint: 'Mae macOS yn gofyn am bob ffolder ar wahân. Mae mynediad llawn i’r ddisg yn rhoi diwedd ar y cwestiynau hyn.',
  details: 'Manylion…',
  dismiss: 'Peidio â dangos eto',
};
