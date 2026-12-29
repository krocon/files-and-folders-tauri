import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Täielik juurdepääs kettale',
  checking: 'Kontrollimine…',
  granted:
    'Täielik juurdepääs kettale (Full Disk Access) on sees. macOS ei küsi enam üksikute kaustade kohta.',
  denied:
    'macOS küsib iga kaitstud koha kohta eraldi – dokumendid, töölaud, allalaadimised, välised ja võrgudraivid. Neid küsimusi ei saa üheks ühendada. Täieliku kettajuurdepääsuga (Full Disk Access) need lõpevad.',
  unknown: 'Ei saanud kindlaks teha, kas täielik juurdepääs kettale on sees.',
  notNeeded: 'See luba on olemas ainult macOS-is. Selles süsteemis pole midagi teha vaja.',
  howTo: 'Kuidas see sisse lülitada',
  step1: 'Avage System Settings → Privacy & Security → Full Disk Access.',
  step2:
    'Lülitage sisse „Files and Folders”. Kui seda loendis pole, lisage see nupuga „+” kaustast Applications (või kaustast, kust selle käivitasite).',
  step3: 'Taaskäivitage Files and Folders – macOS pakub valikut „Quit & Reopen”.',
  unsigned:
    'macOS seob loa rakenduse allkirjaga. Kui lüliti pärast värskendust lähtestub (näiteks pärast vanemat allkirjastamata versiooni), eemaldage vana kirje nupuga „−”, lisage praegune rakendus uuesti nupuga „+” ja veenduge, et kausta Applications pole jäänud aegunud koopiat.',
  openFailed: 'Süsteemisätted ei avanenud.',
  openSettings: 'Ava süsteemisätted',
  recheck: 'Kontrolli uuesti',
  close: 'Sule',
  hint: 'macOS küsib iga kausta kohta eraldi. Täielik juurdepääs kettale lõpetab need küsimused.',
  details: 'Üksikasjad…',
  dismiss: 'Ära enam näita',
};
