import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { characters, entries, noun } from './words';

const archives = noun('chartlann', 'chartlann', 'gcartlann', 'cartlann');
const unsafe = noun(
  'iontráil neamhshábháilte fholaithe',
  'iontráil neamhshábháilte fholaithe',
  'n-iontráil neamhshábháilte fholaithe',
  'iontráil neamhshábháilte fholaithe',
);

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pacáil',
  unpackTitle: 'Díphacáil',
  extractTitle: 'Bain amach as an gcartlann',
  entries: (n: number) => entries(n),
  archives: (n: number) => archives(n),
  name: 'Ainm na cartlainne',
  format: 'Formáid',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Comhbhrú',
  levelHint: (n: number) =>
    n === 0 ? '0 (stóráil amháin)' : n === 1 ? '1 (is tapúla)' : n === 9 ? '9 (is lú)' : `${n}`,
  to: 'Go fillteán',
  suggestions: 'Moltaí',
  intoSubfolder: (name: string) => `Isteach i bhfofhillteán “${name}”`,
  intoSubfolderMany: 'Gach cartlann isteach i bhfofhillteán dá hainm féin',
  ifExists: 'Má tá comhad ann cheana',
  linksHint: 'Ní phacáiltear naisc (tuairiscítear iad).',
  unpackHint:
    'Ní bhaintear amach choíche naisc ná iontrálacha a bhfuil ainmneacha neamhshábháilte orthu (.., conairí absalóideacha).',
  pack: 'Pacáil',
  unpack: 'Díphacáil',
  cancel: 'Cealaigh',
  emptyName: 'Cuir isteach ainm.',
  emptyTarget: 'Cuir isteach sprioc-fhillteán.',
  targetIsFile: 'Is comhad í an sprioc – roghnaigh fillteán.',
  noArchive:
    'Níl aon chartlann roghnaithe – cuir an cúrsóir ar chomhad .zip, .7z, .rar, .tar nó .tar.gz.',
  readOnly:
    'Ní féidir é seo a dhéanamh taobh istigh de chartlann – bain amach na hiontrálacha ar dtús (F5).',
  intoArchive:
    'Ní féidir cóipeáil isteach i gcartlann 7z ná RAR – ní féidir ach ZIP, TAR agus TAR.GZ a athrú.',
  readOnlyFormat:
    'Ní féidir ach cartlanna 7z agus RAR a léamh – is féidir ZIP, TAR agus TAR.GZ a athrú.',
  noRenameInto: 'Ní féidir ainm nua a thabhairt agus tú ag cóipeáil isteach i gcartlann.',
  linkIntoArchive: 'Ní féidir naisc a chruthú i gcartlann.',
  deleteNoTrash: 'Baintear iontrálacha as cartlann go buan – níl aon bhruscar ag cartlann.',
  unsafeHidden: (n: number) => unsafe(n),
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · inléite amháin`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'criptithe',
  password: 'Pasfhocal',
  passwordOptional: 'Pasfhocal (má tá sí criptithe)',
  packPassword: 'Pasfhocal (roghnach)',
  passwordRepeat: 'An pasfhocal arís',
  passwordTitle: 'Cartlann chriptithe',
  passwordIntro: (path: string) => `Tá “${path}” criptithe. Cuir isteach an pasfhocal:`,
  passwordWrongBefore: 'Níorbh é sin an pasfhocal ceart – bain triail eile as.',
  passwordKept: 'Coinnítear sa chuimhne é go dtí go ndúntar an aip – ní shábháiltear choíche é.',
  open: 'Oscail',
  emptyPassword: 'Cuir isteach an pasfhocal.',
  passwordsDiffer: 'Ní hionann an dá phasfhocal.',
  passwordTooLongRar: (n: number) => `Níl cead níos mó ná ${characters(n)} i bpasfhocal RAR.`,
  passwordNeeded: (path: string) =>
    `Tá “${path}” criptithe – bain triail eile as chun an pasfhocal a chur isteach.`,
  zipAesHint:
    'Úsáideann ZIP le pasfhocal AES-256: ní féidir le Windows Explorer ná le macOS Archive Utility é a oscailt (is féidir le 7-Zip, WinZip agus Keka).',
  sevenZHint: 'Criptíonn 7z le pasfhocal ainmneacha na gcomhad freisin.',
};
