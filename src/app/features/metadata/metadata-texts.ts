import { translatable } from '../../core/i18n/i18n';
import { METADATA_DE } from './metadata-texts.de';
import { METADATA_ES } from './metadata-texts.es';
import { METADATA_FR } from './metadata-texts.fr';
import { METADATA_PL } from './metadata-texts.pl';
import { METADATA_RU } from './metadata-texts.ru';

/** Texts of reading metadata (083); German in `metadata-texts.de.ts`. */
export const METADATA_EN = {
  searching: 'Looking for ExifTool…',
  found: 'ExifTool found.',
  missing: 'ExifTool is not installed.',
  tooOld: (found: string) => `ExifTool is too old (found ${found}, needed 12.38).`,
  failed: 'ExifTool could not be started.',
  macPackage: 'Or install the macOS package from exiftool.org.',
  windowsPackage: 'Install the Windows package from exiftool.org.',
  windowsRename: 'Rename the program from the package – otherwise it is not found:',
  setting:
    'Installed somewhere else? Set the full path under Settings → Tools → “ExifTool program”.',
  configuredMissing:
    'The configured path names no program. Correct it or clear it under Settings → Tools → “ExifTool program”.',
  rescan: 'Search again',
  install: 'Install with Homebrew',
  installing: 'Installing ExifTool…',
  installInfo:
    'ExifTool (Perl licence: Artistic or GPL) is installed through Homebrew from homebrew-core. Files and Folders neither ships nor updates it.',
  homepage: 'Open project page',
};

export const METADATA_TEXTS = translatable('metadata', METADATA_EN, {
  de: METADATA_DE,
  fr: METADATA_FR,
  es: METADATA_ES,
  pl: METADATA_PL,
  ru: METADATA_RU,
});
