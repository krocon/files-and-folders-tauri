import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts for Full Disk Access on macOS. */
export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Vollen Zougrëff op d’Festplack',
  checking: 'Gëtt kontrolléiert…',
  granted: 'De vollen Zougrëff op d’Festplack ass un. macOS freet net méi fir all Dossier eenzel.',
  denied:
    'macOS freet fir all geschützt Plaz eenzel – Dokumenter, Schreifdësch, Downloads, extern an Netzwierk-Lafwierker. Dës Froe kënnen net zu enger zesummegefaasst ginn. Mam vollen Zougrëff op d’Festplack hale se op.',
  unknown: 'Et konnt net festgestallt ginn, ob de vollen Zougrëff op d’Festplack un ass.',
  notNeeded: 'Nëmme macOS kennt dës Autorisatioun. Op dësem System ass näischt ze maachen.',
  howTo: 'Sou schalt Dir en un',
  step1:
    'Maacht d’Systemastellungen op → Dateschutz & Sécherheet → Vollen Zougrëff op d’Festplack.',
  step2:
    'Schalt „Files and Folders“ un. Wann d’App net an der Lëscht steet, setzt se mat „+“ aus dem Programmer-Dossier dobäi (oder aus deem Dossier, aus deem Dir se gestart hutt).',
  step3: 'Start Files and Folders nei – macOS proposéiert „Beenden an nei opmaachen“.',
  unsigned:
    'macOS bënnt d’Autorisatioun un d’Signatur vun der App. Wann de Schalter no engem Update zeréckspréngt (zum Beispill vun enger eelerer, net signéierter Versioun), huelt dat aalt Element mat „−“ ewech, setzt déi aktuell App mat „+“ nees dobäi a kuckt no, datt keng al Kopie am Programmer-Dossier bleift.',
  openFailed: 'D’Systemastellunge konnten net opgemaach ginn.',
  openSettings: 'Systemastellungen opmaachen',
  recheck: 'Nach eng Kéier kontrolléieren',
  close: 'Zoumaachen',
  hint: 'macOS freet fir all Dossier eenzel. Mam vollen Zougrëff op d’Festplack hale dës Froen op.',
  details: 'Detailer…',
  dismiss: 'Net méi weisen',
};
