import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts for Full Disk Access on macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Fullur diskaðgangur',
  checking: 'Athuga…',
  granted: 'Kveikt er á fullum diskaðgangi. macOS spyr ekki lengur um stakar möppur.',
  denied:
    'macOS spyr sérstaklega um hvern verndaðan stað – Documents, Desktop, Downloads, ytri drif og netdrif. Ekki er hægt að sameina þessar spurningar í eina. Með fullum diskaðgangi hætta þær.',
  unknown: 'Ekki var hægt að ganga úr skugga um hvort kveikt er á fullum diskaðgangi.',
  notNeeded: 'Aðeins macOS hefur þessa heimild. Á þessu kerfi þarf ekkert að gera.',
  howTo: 'Svona kveikirðu á honum',
  step1: 'Opnaðu System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Kveiktu á „Files and Folders“. Ef það er ekki á listanum skaltu bæta því við með „+“ úr Applications (eða möppunni þaðan sem þú ræstir það).',
  step3: 'Endurræstu Files and Folders – macOS býður upp á „Quit & Reopen“.',
  unsigned:
    'macOS bindur heimildina við undirskrift forritsins. Ef rofinn fer aftur í fyrra horf eftir uppfærslu (til dæmis úr eldri óundirritaðri útgáfu) skaltu fjarlægja gömlu færsluna með „−“, bæta núverandi forriti aftur við með „+“ og ganga úr skugga um að ekkert úrelt eintak sé eftir í Applications.',
  openFailed: 'System Settings opnaðist ekki.',
  openSettings: 'Opna System Settings',
  recheck: 'Athuga aftur',
  close: 'Loka',
  hint: 'macOS spyr sérstaklega um hverja möppu. Fullur diskaðgangur bindur enda á þær spurningar.',
  details: 'Nánar…',
  dismiss: 'Ekki sýna aftur',
};
