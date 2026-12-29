import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

/** Texts of pack/unpack (design 016). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Apaken',
  unpackTitle: 'Auspaken',
  extractTitle: 'Aus dem Archiv auspaken',
  entries,
  archives: (n: number) => (n === 1 ? '1 Archiv' : `${n} Archiven`),
  name: 'Numm vum Archiv',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Kompressioun',
  levelHint: (n: number) =>
    n === 0
      ? '0 (nëmme späicheren)'
      : n === 1
        ? '1 (am schnellsten)'
        : n === 9
          ? '9 (am klengsten)'
          : `${n}`,
  to: 'An den Dossier',
  suggestions: 'Virschléi',
  intoSubfolder: (name: string) => `An en Ënnerdossier „${name}“`,
  intoSubfolderMany: 'All Archiv an en Ënnerdossier mat sengem Numm',
  ifExists: 'Wann e Fichier existéiert',
  linksHint: 'Linke ginn net agepaakt (si gi gemellt).',
  unpackHint: 'Linken an Elementer mat onsécheren Nimm (.., absolut Pied) ginn ni ausgepaakt.',
  pack: 'Apaken',
  unpack: 'Auspaken',
  cancel: 'Ofbriechen',
  emptyName: 'Gitt en Numm an.',
  emptyTarget: 'Gitt en Zildossier an.',
  targetIsFile: 'D’Zil ass e Fichier – wielt en Dossier.',
  noArchive:
    'Keen Archiv ausgewielt – setzt de Cursor op e Fichier .zip, .7z, .rar, .tar oder .tar.gz.',
  readOnly: 'An engem Archiv net méiglech – paakt d’Elementer fir d’éischt aus (F5).',
  intoArchive:
    'An e 7z- oder RAR-Archiv kann een net kopéieren – nëmmen ZIP, TAR an TAR.GZ kënne geännert ginn.',
  readOnlyFormat:
    '7z- a RAR-Archive kënnen nëmme gelies ginn – ZIP, TAR an TAR.GZ kënne geännert ginn.',
  noRenameInto: 'Beim Kopéieren an en Archiv ass keen neien Numm méiglech.',
  linkIntoArchive: 'An engem Archiv kënne keng Linken ugeluecht ginn.',
  deleteNoTrash:
    'Elementer an engem Archiv ginn definitiv geläscht – en Archiv huet kee Pabeierkuerf.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 onséchert Element verstoppt' : `${n} onsécher Elementer verstoppt`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · schreifgeschützt`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'verschlësselt',
  password: 'Passwuert',
  passwordOptional: 'Passwuert (wann verschlësselt)',
  packPassword: 'Passwuert (optional)',
  passwordRepeat: 'Passwuert widderhuelen',
  passwordTitle: 'Verschlësselten Archiv',
  passwordIntro: (path: string) => `„${path}“ ass verschlësselt. Gitt d’Passwuert an:`,
  passwordWrongBefore: 'D’Passwuert huet net gepasst – probéiert nach eng Kéier.',
  passwordKept: 'Bleift am Aarbechtsspäicher, bis d’App beent gëtt – gëtt ni gespäichert.',
  open: 'Opmaachen',
  emptyPassword: 'Gitt d’Passwuert an.',
  passwordsDiffer: 'Déi zwee Passwierder sinn ënnerschiddlech.',
  passwordTooLongRar: (n: number) => `RAR-Passwierder hunn héchstens ${n} Zeechen.`,
  passwordNeeded: (path: string) =>
    `„${path}“ ass verschlësselt – probéiert nach eng Kéier, fir d’Passwuert anzeginn.`,
  zipAesHint:
    'ZIP mat Passwuert benotzt AES-256: de Windows Explorer an d’Archiv-Utility vu macOS kënnen dat net opmaachen (7-Zip, WinZip a Keka kënnen et).',
  sevenZHint: '7z mat Passwuert verschlësselt och d’Nimm vun de Fichieren.',
};
