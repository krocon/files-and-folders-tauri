import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Paketo',
  unpackTitle: 'Çpaketo',
  extractTitle: 'Nxirr nga arkivi',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elemente`),
  archives: (n: number) => (n === 1 ? '1 arkiv' : `${n} arkiva`),
  name: 'Emri i arkivit',
  format: 'Formati',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Ngjeshja',
  levelHint: (n: number) =>
    n === 0
      ? '0 (vetëm ruajtje)'
      : n === 1
        ? '1 (më e shpejta)'
        : n === 9
          ? '9 (më e vogla)'
          : `${n}`,
  to: 'Në dosjen',
  suggestions: 'Sugjerime',
  intoSubfolder: (name: string) => `Në një nëndosje „${name}“`,
  intoSubfolderMany: 'Çdo arkiv në një nëndosje me emrin e vet',
  ifExists: 'Nëse një skedar ekziston',
  linksHint: 'Lidhjet nuk paketohen (ato raportohen).',
  unpackHint: 'Lidhjet dhe elementet me emra të pasigurt (.., shtigje absolute) nuk nxirren kurrë.',
  pack: 'Paketo',
  unpack: 'Çpaketo',
  cancel: 'Anulo',
  emptyName: 'Shkruani një emër.',
  emptyTarget: 'Shkruani dosjen e destinacionit.',
  targetIsFile: 'Destinacioni është skedar – zgjidhni një dosje.',
  noArchive:
    'Nuk është zgjedhur asnjë arkiv – vendosni kursorin te një skedar .zip, .7z, .rar, .tar ose .tar.gz.',
  readOnly: 'Nuk është e mundur brenda një arkivi – më parë nxirrni elementet (F5).',
  intoArchive:
    'Nuk mund të kopjohet në një arkiv 7z ose RAR – mund të ndryshohen vetëm ZIP, TAR dhe TAR.GZ.',
  readOnlyFormat:
    'Arkivat 7z dhe RAR mund vetëm të lexohen – ZIP, TAR dhe TAR.GZ mund të ndryshohen.',
  noRenameInto: 'Nuk mund të jepet emër i ri gjatë kopjimit në një arkiv.',
  linkIntoArchive: 'Në një arkiv nuk mund të krijohen lidhje.',
  deleteNoTrash: 'Elementet në një arkiv hiqen përgjithmonë – arkivi nuk ka kosh.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 element i pasigurt u fsheh' : `${n} elemente të pasigurta u fshehën`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · vetëm për lexim`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'i enkriptuar',
  password: 'Fjalëkalimi',
  passwordOptional: 'Fjalëkalimi (nëse është i enkriptuar)',
  packPassword: 'Fjalëkalimi (opsional)',
  passwordRepeat: 'Përsërit fjalëkalimin',
  passwordTitle: 'Arkiv i enkriptuar',
  passwordIntro: (path: string) => `„${path}“ është i enkriptuar. Shkruani fjalëkalimin e tij:`,
  passwordWrongBefore: 'Fjalëkalimi nuk ishte i saktë – provoni përsëri.',
  passwordKept: 'Mbahet në memorie derisa të mbyllet aplikacioni – nuk ruhet kurrë.',
  open: 'Hap',
  emptyPassword: 'Shkruani fjalëkalimin.',
  passwordsDiffer: 'Dy fjalëkalimet nuk përputhen.',
  passwordTooLongRar: (n: number) => `Fjalëkalimet RAR kanë të shumtën ${n} karaktere.`,
  passwordNeeded: (path: string) =>
    `„${path}“ është i enkriptuar – provoni përsëri për të shkruar fjalëkalimin e tij.`,
  zipAesHint:
    'ZIP me fjalëkalim përdor AES-256: Windows Explorer dhe Archive Utility i macOS nuk mund ta hapin (7-Zip, WinZip, Keka munden).',
  sevenZHint: '7z me fjalëkalim enkripton edhe emrat e skedarëve.',
};
