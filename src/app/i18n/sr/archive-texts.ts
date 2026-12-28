import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Спакуј',
  unpackTitle: 'Распакуј',
  extractTitle: 'Издвој из архиве',
  entries: (n: number) => entries(n),
  archives: (n: number) => `${n} ${form(n, { one: 'архива', few: 'архиве', other: 'архива' })}`,
  name: 'Име архиве',
  format: 'Формат',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Компресија',
  levelHint: (n: number) =>
    n === 0 ? '0 (без компресије)' : n === 1 ? '1 (најбрже)' : n === 9 ? '9 (најмање)' : `${n}`,
  to: 'У фасциклу',
  suggestions: 'Предлози',
  intoSubfolder: (name: string) => `У потфасциклу „${name}“`,
  intoSubfolderMany: 'Сваку архиву у потфасциклу са њеним именом',
  ifExists: 'Ако датотека постоји',
  linksHint: 'Везе се не пакују (биће наведене у извештају).',
  unpackHint: 'Везе и ставке са небезбедним именима (.., апсолутне путање) никада се не издвајају.',
  pack: 'Спакуј',
  unpack: 'Распакуј',
  cancel: 'Откажи',
  emptyName: 'Унесите име.',
  emptyTarget: 'Унесите одредишну фасциклу.',
  targetIsFile: 'Одредиште је датотека – изаберите фасциклу.',
  noArchive:
    'Ниједна архива није изабрана – поставите курсор на датотеку .zip, .7z, .rar, .tar или .tar.gz.',
  readOnly: 'Није могуће унутар архиве – најпре издвојите ставке (F5).',
  intoArchive:
    'Није могуће копирати у 7z или RAR архиву – могу да се мењају само ZIP, TAR и TAR.GZ.',
  readOnlyFormat: '7z и RAR архиве могу само да се читају – могу да се мењају ZIP, TAR и TAR.GZ.',
  noRenameInto: 'Ново име није могуће задати при копирању у архиву.',
  linkIntoArchive: 'У архиви није могуће правити везе.',
  deleteNoTrash: 'Ставке у архиви се уклањају заувек – архива нема корпу за отпатке.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, {
      one: 'небезбедна ставка је сакривена',
      few: 'небезбедне ставке су сакривене',
      other: 'небезбедних ставки је сакривено',
    })}`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · само за читање`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'шифровано',
  password: 'Лозинка',
  passwordOptional: 'Лозинка (ако је шифровано)',
  packPassword: 'Лозинка (опционално)',
  passwordRepeat: 'Поновите лозинку',
  passwordTitle: 'Шифрована архива',
  passwordIntro: (path: string) => `Архива „${path}“ је шифрована. Унесите њену лозинку:`,
  passwordWrongBefore: 'Лозинка није одговарала – покушајте поново.',
  passwordKept: 'Чува се у меморији док се апликација не затвори – никада се не снима.',
  open: 'Отвори',
  emptyPassword: 'Унесите лозинку.',
  passwordsDiffer: 'Две лозинке се разликују.',
  passwordTooLongRar: (n: number) =>
    `RAR лозинке имају највише ${n} ${form(n, { one: 'знак', few: 'знака', other: 'знакова' })}.`,
  passwordNeeded: (path: string) =>
    `Архива „${path}“ је шифрована – покушајте поново да бисте унели њену лозинку.`,
  zipAesHint:
    'ZIP са лозинком користи AES-256: Windows Explorer и macOS Archive Utility не могу да га отворе (7-Zip, WinZip и Keka могу).',
  sevenZHint: '7z са лозинком шифрује и имена датотека.',
};
