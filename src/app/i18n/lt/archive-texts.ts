import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Supakuoti',
  unpackTitle: 'Išpakuoti',
  extractTitle: 'Išskleisti iš archyvo',
  entries: (n: number) => entries(n),
  archives: (n: number) =>
    `${n} ${form(n, { one: 'archyvas', few: 'archyvai', other: 'archyvų' })}`,
  name: 'Archyvo pavadinimas',
  format: 'Formatas',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Glaudinimas',
  levelHint: (n: number) =>
    n === 0
      ? '0 (neglaudinti)'
      : n === 1
        ? '1 (greičiausias)'
        : n === 9
          ? '9 (mažiausias failas)'
          : `${n}`,
  to: 'Į aplanką',
  suggestions: 'Pasiūlymai',
  intoSubfolder: (name: string) => `Į poaplankį „${name}“`,
  intoSubfolderMany: 'Kiekvieną archyvą į poaplankį jo pavadinimu',
  ifExists: 'Jei failas jau yra',
  linksHint: 'Nuorodos nepakuojamos (apie jas pranešama).',
  unpackHint:
    'Nuorodos ir elementai nesaugiais pavadinimais (.., absoliutieji keliai) niekada neišskleidžiami.',
  pack: 'Supakuoti',
  unpack: 'Išpakuoti',
  cancel: 'Atšaukti',
  emptyName: 'Įveskite pavadinimą.',
  emptyTarget: 'Įveskite paskirties aplanką.',
  targetIsFile: 'Paskirtis yra failas – pasirinkite aplanką.',
  noArchive:
    'Nepasirinktas joks archyvas – pastatykite žymeklį ant .zip, .7z, .rar, .tar arba .tar.gz failo.',
  readOnly: 'Archyve to atlikti negalima – pirma išskleiskite elementus (F5).',
  intoArchive: 'Į 7z arba RAR archyvą kopijuoti negalima – keisti galima tik ZIP, TAR ir TAR.GZ.',
  readOnlyFormat:
    '7z ir RAR archyvus galima tik skaityti – keisti galima ZIP, TAR ir TAR.GZ archyvus.',
  noRenameInto: 'Kopijuojant į archyvą naujo pavadinimo suteikti negalima.',
  linkIntoArchive: 'Archyve nuorodų kurti negalima.',
  deleteNoTrash: 'Archyvo elementai ištrinami visam laikui – archyvas neturi šiukšlinės.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, {
      one: 'nesaugus elementas paslėptas',
      few: 'nesaugūs elementai paslėpti',
      other: 'nesaugių elementų paslėpta',
    })}`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · tik skaityti`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'užšifruotas',
  password: 'Slaptažodis',
  passwordOptional: 'Slaptažodis (jei užšifruota)',
  packPassword: 'Slaptažodis (nebūtina)',
  passwordRepeat: 'Pakartokite slaptažodį',
  passwordTitle: 'Užšifruotas archyvas',
  passwordIntro: (path: string) => `„${path}“ užšifruotas. Įveskite jo slaptažodį:`,
  passwordWrongBefore: 'Slaptažodis netiko – bandykite dar kartą.',
  passwordKept: 'Laikomas atmintyje, kol programa veikia – niekada neįrašomas.',
  open: 'Atidaryti',
  emptyPassword: 'Įveskite slaptažodį.',
  passwordsDiffer: 'Slaptažodžiai nesutampa.',
  passwordTooLongRar: (n: number) =>
    `RAR slaptažodį sudaro ne daugiau kaip ${n} ${form(n, { one: 'simbolis', few: 'simboliai', other: 'simbolių' })}.`,
  passwordNeeded: (path: string) =>
    `„${path}“ užšifruotas – bandykite dar kartą ir įveskite jo slaptažodį.`,
  zipAesHint:
    'ZIP su slaptažodžiu naudoja AES-256: „Windows“ naršyklė „Explorer“ ir macOS „Archive Utility“ jo atidaryti negali (7-Zip, WinZip, Keka gali).',
  sevenZHint: '7z su slaptažodžiu užšifruoja ir failų pavadinimus.',
};
