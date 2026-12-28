import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Comprimi',
  unpackTitle: 'Decomprimi',
  extractTitle: 'Estrai dall’archivio',
  entries: (n: number) => (n === 1 ? '1 elemento' : `${n} elementi`),
  archives: (n: number) => (n === 1 ? '1 archivio' : `${n} archivi`),
  name: 'Nome dell’archivio',
  format: 'Formato',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Compressione',
  levelHint: (n: number) =>
    n === 0
      ? '0 (senza compressione)'
      : n === 1
        ? '1 (più veloce)'
        : n === 9
          ? '9 (più piccolo)'
          : `${n}`,
  to: 'Nella cartella',
  suggestions: 'Suggerimenti',
  intoSubfolder: (name: string) => `In una sottocartella «${name}»`,
  intoSubfolderMany: 'Ogni archivio in una sottocartella con il suo nome',
  ifExists: 'Se un file esiste già',
  linksHint: 'I collegamenti non vengono compressi (vengono segnalati).',
  unpackHint:
    'I collegamenti e gli elementi con nomi non sicuri (.., percorsi assoluti) non vengono mai estratti.',
  pack: 'Comprimi',
  unpack: 'Decomprimi',
  cancel: 'Annulla',
  emptyName: 'Inserisci un nome.',
  emptyTarget: 'Inserisci una cartella di destinazione.',
  targetIsFile: 'La destinazione è un file – scegli una cartella.',
  noArchive:
    'Nessun archivio selezionato – posiziona il cursore su un file .zip, .7z, .rar, .tar o .tar.gz.',
  readOnly: 'Non possibile all’interno di un archivio – estrai prima gli elementi (F5).',
  intoArchive:
    'Impossibile copiare in un archivio 7z o RAR – si possono modificare solo ZIP, TAR e TAR.GZ.',
  readOnlyFormat:
    'Gli archivi 7z e RAR si possono solo leggere – ZIP, TAR e TAR.GZ si possono modificare.',
  noRenameInto: 'Quando si copia in un archivio non è possibile indicare un nuovo nome.',
  linkIntoArchive: 'Non è possibile creare collegamenti in un archivio.',
  deleteNoTrash:
    'Gli elementi in un archivio vengono rimossi definitivamente – un archivio non ha un Cestino.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 elemento non sicuro nascosto' : `${n} elementi non sicuri nascosti`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · sola lettura`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'cifrato',
  password: 'Password',
  passwordOptional: 'Password (se cifrato)',
  packPassword: 'Password (facoltativa)',
  passwordRepeat: 'Ripeti password',
  passwordTitle: 'Archivio cifrato',
  passwordIntro: (path: string) => `«${path}» è cifrato. Inserisci la password:`,
  passwordWrongBefore: 'La password non era corretta – riprova.',
  passwordKept: 'Resta in memoria fino alla chiusura dell’app – non viene mai salvata.',
  open: 'Apri',
  emptyPassword: 'Inserisci la password.',
  passwordsDiffer: 'Le due password non coincidono.',
  passwordTooLongRar: (n: number) => `Le password RAR hanno al massimo ${n} caratteri.`,
  passwordNeeded: (path: string) => `«${path}» è cifrato – riprova per inserire la password.`,
  zipAesHint:
    'I file ZIP con password usano AES-256: Esplora file di Windows e Utility Compressione di macOS non possono aprirli (7-Zip, WinZip e Keka sì).',
  sevenZHint: '7z con password cifra anche i nomi dei file.',
};
