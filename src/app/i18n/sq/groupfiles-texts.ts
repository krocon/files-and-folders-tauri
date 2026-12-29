import type { GroupMode } from '../../features/groupfiles/group-engine';
import type { GF_EN } from '../../features/groupfiles/groupfiles-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elemente`);

const groups = (n: number) => (n === 1 ? '1 grup' : `${n} grupe`);

export const groupfiles: PartialTranslation<typeof GF_EN> = {
  title: (n: number, g: number) => `Grupo skedarët – ${entries(n)} → ${groups(g)}`,
  mode: 'Mënyra',
  modes: {
    runningNumber: 'Numër rendor',
    newFolder: 'Dosje e re (me dorë)',
    minusSeparator: 'Minusi si ndarës',
    firstWord: 'Fjala e parë',
    firstLetter: 'Shkronja e parë',
    firstLetterLower: 'Shkronja e parë, e vogël',
    firstLetterUpper: 'Shkronja e parë, e madhe',
    twoLetters: 'Dy shkronja',
    twoLettersLower: 'Dy shkronja, të vogla',
    twoLettersUpper: 'Dy shkronja, të mëdha',
    metadata: 'Sipas metadatave',
  } satisfies Record<GroupMode, string>,
  newFolder: 'Dosje e re',
  minSize: 'Madhësia min. e grupit',
  minSizeNone: 'asnjë',
  ignoreBrackets: 'Shpërfill [ ] dhe ( )',
  useSourceDir: 'Dosja burim si rrënjë',
  root: 'Rrënja',
  noOtherPanel: '(ana tjetër nuk shfaq asnjë dosje)',
  preview: 'Pamja paraprake',
  colNr: 'Nr.',
  colName: 'Burimi',
  colGroup: 'Grupi',
  colInfo: 'Info',
  infoOk: 'OK',
  infoNone: 'pa grup',
  infoSmall: (min: number) => `grup më i vogël se ${min}`,
  summary: (g: number, ok: number, rest: number) =>
    `${groups(g)} · për grupim: ${ok} · pa grup: ${rest}`,
  cancel: 'Anulo',
  copy: 'Kopjo',
  move: 'Zhvendos',
  noFolder: 'Kjo anë nuk shfaq asnjë dosje',
  nothingSelected: 'Nuk ka asgjë për të grupuar në këtë dosje',
  failed: (msg: string) => `Grupimi dështoi: ${msg}`,
  withErrors: (n: number) =>
    `Grupimi përfundoi – ${n === 1 ? '1 element dështoi' : `${n} elemente dështuan`}`,
  done: (n: number) => (n === 1 ? 'U grupua 1 element' : `U grupuan ${n} elemente`),
  nameInvalid: 'nuk është emër i vlefshëm dosjeje',
  nameChars: 'përmban / \\ : * ? " < > | ose karaktere kontrolli',
  nameEnd: 'mbaron me pikë ose hapësirë',
  nameLong: 'tepër i gjatë',
  pattern: 'Modeli i emrit të dosjes',
  insert: 'Fut…',
  insertLabel: 'Fut një vendmbajtës',
  year: 'viti',
  yearMonth: 'viti-muaji',
  day: 'dita',
  patternEmpty: 'Shkruani një model',
  patternNoPlaceholder: 'Modelit i duhet një vendmbajtës, për shembull [=@taken;YM]',
  patternUnknown: (token: string) => `Vendmbajtës i panjohur: ${token}`,
  progress: (done: number, total: number) => `Metadatat: u lexuan ${done} nga ${total}`,
  retry: 'Provo përsëri',
  metaReasons: {
    unreadable: 'metadatat nuk lexohen',
    noValue: 'pa vlerë',
    reading: 'po lexohet…',
    needsTool: 'kërkon ExifTool',
    notRead: 'metadatat nuk u lexuan',
  },
};
