// Made from ../sr/metadata-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { METADATA_EN } from '../../features/metadata/metadata-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const metadata: PartialTranslation<typeof METADATA_EN> = {
  searching: 'Traženje programa ExifTool…',
  found: 'ExifTool je pronađen.',
  missing: 'ExifTool nije instaliran.',
  tooOld: (found: string) => `ExifTool je prestar (pronađen ${found}, potreban 12.38).`,
  failed: 'ExifTool nije bilo moguće pokrenuti.',
  macPackage: 'Ili instalirajte macOS paket sa sajta exiftool.org.',
  windowsPackage: 'Instalirajte Windows paket sa sajta exiftool.org.',
  windowsRename: 'Preimenujte program iz paketa – inače neće biti pronađen:',
  setting:
    'Instaliran je negde drugde? Zadajte punu putanju pod Podešavanja → Alatke → „Program ExifTool“.',
  configuredMissing:
    'Zadata putanja ne vodi do programa. Ispravite je ili je obrišite pod Podešavanja → Alatke → „Program ExifTool“.',
  rescan: 'Traži ponovo',
  install: 'Instaliraj pomoću Homebrew',
  installing: 'Instaliranje programa ExifTool…',
  installInfo:
    'ExifTool (Perl licenca: Artistic ili GPL) instalira se pomoću programa Homebrew iz homebrew-core. Files and Folders ga ne isporučuje i ne ažurira.',
  homepage: 'Otvori stranicu projekta',
};
