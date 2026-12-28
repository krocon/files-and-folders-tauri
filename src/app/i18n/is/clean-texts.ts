import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, folderWord, folderWordDat, form } from './words';

const dirs = (n: number) => `${n} ${folderWord(n)}`;

const files = (n: number) => `${n} ${fileWord(n)}`;

const entries = (n: number) => `${n} atriði`;

const extras = (n: number) => `${n} ${form(n, { one: 'aukaskrá', other: 'aukaskrár' })}`;

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Taka til í möppum – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} í ${where}`,
  profile: 'Snið',
  profiles: {
    empty: 'Aðeins tómar möppur',
    release: 'Leifar af útgáfum',
    custom: 'Sérsniðið',
  },
  profileHelp: {
    empty: 'Möppur sem innihalda ekkert – eða aðeins .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Mappa sem inniheldur ekkert nema leifar af útgáfu (.nfo, .sfv, sýnishorn …) fer í heilu lagi. Allt annað er efni og verður eftir.',
    custom: 'Þín eigin nöfn og mynstur.',
  },
  rules: 'Reglur',
  extras: (names: string) => `Aukaskrár: ${names}`,
  samples: (shapes: string, endings: string) =>
    `Sýnishorn: ${shapes} – aðeins myndskeið (${endings})`,
  loosened: 'víðara en sjálfgefið',
  junkMax: 'Aukaskrár eftir mynstri, að hámarki (MiB)',
  sampleMax: 'Sýnishorn, að hámarki (MiB)',
  junkDirs:
    'Líka möppur sem innihalda aðeins aukaskrár og eru við hlið efnis (Sample/ hjá kvikmyndinni)',
  emptyDirs: 'Eyða tómum möppum',
  junk: 'Telja möppur tómar ef þær innihalda aðeins',
  junkField: 'Heiti ruslskráa eða mynstur eins og *.nfo (aðskilin með ;)',
  patterns: 'Eyða skrám sem passa við',
  patternsField: 'Mynstur fyrir skráarheiti (* og ?, aðskilin með ;)',
  listLabel: 'Möppur',
  colFolder: 'Mappa',
  colVerdict: 'Niðurstaða',
  colRemoves: 'Verður eytt',
  colKeeps: 'Verður eftir',
  verdict: {
    residue: 'leifar',
    partial: 'að hluta',
    keep: 'verður eftir',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1
      ? `sýnishorn stærra en ${limit}`
      : `${n} sýnishorn ${form(n, { one: 'stærra', other: 'stærri' })} en ${limit}`,
  tooLarge: (n: number, limit: string) => `${extras(n)} stærri en ${limit}`,
  hiddenFiles: (n: number) => `${n} ${form(n, { one: 'falið', other: 'falin' })} atriði`,
  links: (n: number) => `${n} ${form(n, { one: 'tengill', other: 'tenglar' })}`,
  blocked: (n: number) => `${n} atriði sem ekki er hægt að athuga`,
  junkKept: (n: number) =>
    `${extras(n)} ${form(n, { one: 'verður', other: 'verða' })} eftir við hlið efnis`,
  onlyExtras: (n: number) => `aðeins ${extras(n)}`,
  danger: {
    root: 'rót drifs eða diskhluta er aldrei eytt',
    home: 'heimamöppunni þinni er aldrei eytt',
    system: 'kerfismöppu er aldrei eytt',
  },
  linkedRoot: 'opnuð í gegnum tengil – aldrei eytt í heilu lagi',
  ownFolder: 'mappa spjaldsins sjálfs verður eftir',
  incomplete: 'ekki leitað til fulls',
  empty: 'tóm',
  details: (name: string) => `Nánar – ${name}`,
  detailsNone: 'Nánar',
  colWhat: 'Hvað',
  colEntry: 'Atriði',
  colInfo: 'Hvers vegna',
  goes: 'fer',
  stays: 'verður eftir',
  wholeFolder: '(mappan sjálf)',
  kindDir: 'mappa',
  kindFile: 'skrá',
  emptyDir: 'tóm mappa',
  matchesPattern: 'passar við eyðingarmynstrið',
  junkInside: (n: number, size: string) =>
    `með ${n} ${form(n, { one: 'aukaskrá', other: 'aukaskrám' })} (${size})`,
  keepReason: {
    content: 'efni',
    tooLarge: (limit: string) => `aukaskrá stærri en ${limit}`,
    sampleTooLarge: (limit: string) => `sýnishorn stærra en ${limit}`,
    hidden: 'falið – aldrei hreyft við því',
    link: 'tengill – aldrei fylgt',
    unreadable: 'ólæsilegt',
    otherFs: 'annað skráakerfi',
    special: 'sérstök skrá',
    package: 'pakki – aldrei opnaður',
  },
  moreKept: (n: number) => `… og ${entries(n)} í viðbót`,
  keysHelp: 'Bilslá velur eða afvelur möppuna · ↑ ↓ færa bendilinn · Enter tekur til',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', valin' : ''}`,
  scanning: 'Leita…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `Tekið er til í ${roots} ${folderWordDat(roots)} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${n} ${form(n, { one: 'merkt skrá er hunsuð', other: 'merktar skrár eru hunsaðar' })}`,
  unreadable: (n: number) =>
    `${n} ${form(n, { one: 'ólæsileg mappa', other: 'ólæsilegar möppur' })}`,
  truncated: 'Leitin stöðvaðist við hámarkið – veldu minni möppu fyrir afganginn',
  nothing: 'Engu að eyða',
  noneSelected: 'Engin mappa valin',
  tryRelease:
    'Möppurnar eru ekki tómar. Ef aðeins eru leifar eins og .nfo-skrár eða sýnishorn í þeim skaltu prófa sniðið „Leifar af útgáfum“.',
  tryReleaseButton: 'Leifar af útgáfum',
  mode: 'Eyða',
  trash: 'í ruslakörfuna',
  permanent: 'varanlega',
  cancel: 'Hætta við',
  delete: 'Taka til',
  deletePermanent: 'Eyða varanlega',
  noFolder: 'Þessi hlið sýnir enga möppu',
  failed: (msg: string) => `Tiltekt mistókst: ${msg}`,
  withErrors: (n: number) =>
    `Tiltekt lokið – ${entries(n)} ${form(n, { one: 'varð', other: 'urðu' })} eftir`,
  doneTrash: (n: number, size: string) =>
    `Tiltekt lokið: ${entries(n)} – ${size} fært í ruslakörfuna`,
  donePermanent: (n: number, size: string) => `Tiltekt lokið: ${entries(n)} – ${size} losað`,
};
