import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Ricerca di ExifTool…',
  found: 'ExifTool trovato.',
  missing: 'ExifTool non è installato.',
  tooOld: (found: string) =>
    `ExifTool è troppo vecchio (trovata la ${found}, necessaria la 12.38).`,
  failed: 'Non è stato possibile avviare ExifTool.',
  macPackage: 'Oppure installa il pacchetto per macOS da exiftool.org.',
  windowsPackage: 'Installa il pacchetto per Windows da exiftool.org.',
  windowsRename: 'Rinomina il programma del pacchetto – altrimenti non viene trovato:',
  setting:
    'Installato altrove? Indica il percorso completo in Impostazioni → Strumenti → «Programma ExifTool».',
  configuredMissing:
    'Il percorso configurato non indica un programma. Correggilo o cancellalo in Impostazioni → Strumenti → «Programma ExifTool».',
  rescan: 'Cerca di nuovo',
  install: 'Installa con Homebrew',
  installing: 'Installazione di ExifTool…',
  installInfo:
    'ExifTool (licenza Perl: Artistic o GPL) viene installato tramite Homebrew da homebrew-core. Files and Folders non lo include né lo aggiorna.',
  homepage: 'Apri pagina del progetto',
};
