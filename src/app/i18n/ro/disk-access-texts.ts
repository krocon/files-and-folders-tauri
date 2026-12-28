import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Acces complet la disc',
  checking: 'Se verifică…',
  granted: 'Accesul complet la disc este activat. macOS nu mai întreabă pentru fiecare dosar.',
  denied:
    'macOS întreabă separat pentru fiecare loc protejat – Documente, Desktop, Descărcări, unități externe și de rețea. Aceste întrebări nu pot fi reunite într-una singură. Cu accesul complet la disc, ele dispar.',
  unknown: 'Nu s-a putut stabili dacă accesul complet la disc este activat.',
  notNeeded: 'Doar macOS are această permisiune. Pe acest sistem nu este nimic de făcut.',
  howTo: 'Cum se activează',
  step1: 'Deschideți Configurări sistem → Intimitate și securitate → Acces complet la disc.',
  step2:
    'Activați „Files and Folders”. Dacă nu apare în listă, adăugați aplicația cu „+” din Aplicații (sau din dosarul din care ați lansat-o).',
  step3:
    'Reporniți Files and Folders – macOS oferă o opțiune de a închide și redeschide aplicația.',
  unsigned:
    'macOS leagă permisiunea de semnătura aplicației. Dacă opțiunea se dezactivează după o actualizare (de exemplu, de la o versiune mai veche nesemnată), eliminați intrarea veche cu „−”, adăugați din nou aplicația actuală cu „+” și asigurați-vă că în Aplicații nu a rămas nicio copie veche.',
  openFailed: 'Configurări sistem nu s-a deschis.',
  openSettings: 'Deschide Configurări sistem',
  recheck: 'Verifică din nou',
  close: 'Închide',
  hint: 'macOS întreabă separat pentru fiecare dosar. Accesul complet la disc pune capăt acestor întrebări.',
  details: 'Detalii…',
  dismiss: 'Nu mai afișa',
};
