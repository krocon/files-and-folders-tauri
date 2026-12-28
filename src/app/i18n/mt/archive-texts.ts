import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { archives, counted, entries } from './words';

const unsafeEntries = counted('element mhux sikur moħbi', 'elementi mhux sikuri moħbija');

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Ippakkja',
  unpackTitle: 'Estratta',
  extractTitle: 'Estratta mill-arkivju',
  entries: (n: number) => entries(n),
  archives: (n: number) => archives(n),
  name: 'Isem tal-arkivju',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Kompressjoni',
  levelHint: (n: number) =>
    n === 0
      ? '0 (mingħajr kompressjoni)'
      : n === 1
        ? '1 (l-aktar mgħaġġla)'
        : n === 9
          ? '9 (l-iżgħar daqs)'
          : `${n}`,
  to: 'Fil-folder',
  suggestions: 'Suġġerimenti',
  intoSubfolder: (name: string) => `F’subfolder “${name}”`,
  intoSubfolderMany: 'Kull arkivju f’subfolder bl-isem tiegħu',
  ifExists: 'Jekk fajl diġà jeżisti',
  linksHint: 'Il-links ma jiġux ippakkjati (jiġu rrappurtati).',
  unpackHint:
    'Links u elementi b’ismijiet mhux sikuri (.., mogħdijiet assoluti) qatt ma jiġu estratti.',
  pack: 'Ippakkja',
  unpack: 'Estratta',
  cancel: 'Ikkanċella',
  emptyName: 'Daħħal isem.',
  emptyTarget: 'Daħħal folder tad-destinazzjoni.',
  targetIsFile: 'Id-destinazzjoni hija fajl – agħżel folder.',
  noArchive: 'L-ebda arkivju magħżul – poġġi l-kursur fuq fajl .zip, .7z, .rar, .tar jew .tar.gz.',
  readOnly: 'Mhux possibbli ġewwa arkivju – l-ewwel estratta l-elementi (F5).',
  intoArchive: 'Ma tistax tikkopja f’arkivju 7z jew RAR – jistgħu jinbidlu biss ZIP, TAR u TAR.GZ.',
  readOnlyFormat: 'L-arkivji 7z u RAR jistgħu jinqraw biss – ZIP, TAR u TAR.GZ jistgħu jinbidlu.',
  noRenameInto: 'Isem ġdid mhux possibbli meta tikkopja f’arkivju.',
  linkIntoArchive: 'Ma jistgħux jinħolqu links f’arkivju.',
  deleteNoTrash:
    'L-elementi f’arkivju jitneħħew b’mod permanenti – arkivju m’għandux landa taż-żibel.',
  unsafeHidden: (n: number) => unsafeEntries(n),
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · għall-qari biss`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'ikkriptat',
  password: 'Password',
  passwordOptional: 'Password (jekk ikkriptat)',
  packPassword: 'Password (mhux obbligatorja)',
  passwordRepeat: 'Irrepeti l-password',
  passwordTitle: 'Arkivju kkriptat',
  passwordIntro: (path: string) => `“${path}” huwa kkriptat. Daħħal il-password tiegħu:`,
  passwordWrongBefore: 'Il-password ma kinitx tajba – erġa’ pprova.',
  passwordKept: 'Tinżamm fil-memorja sakemm tingħalaq l-app – qatt ma tiġi ssejvjata.',
  open: 'Iftaħ',
  emptyPassword: 'Daħħal il-password.',
  passwordsDiffer: 'Iż-żewġ passwords mhumiex l-istess.',
  passwordTooLongRar: (n: number) => `Il-passwords ta’ RAR jista’ jkollhom sa ${n} karattri.`,
  passwordNeeded: (path: string) =>
    `“${path}” huwa kkriptat – erġa’ pprova biex iddaħħal il-password tiegħu.`,
  zipAesHint:
    'ZIP b’password juża AES-256: Windows Explorer u l-Archive Utility tal-macOS ma jistgħux jiftħuh (7-Zip, WinZip u Keka jistgħu).',
  sevenZHint: '7z b’password jikkripta wkoll l-ismijiet tal-fajls.',
};
