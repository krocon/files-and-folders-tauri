import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Finn duplikater',
  searchIn: 'Søk i',
  markedFolders: (n: number) => (n === 1 ? '1 merket mappe' : `${n} merkede mapper`),
  folders: (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`),
  compare: 'Likt betyr',
  compareContent: 'samme innhold (størrelse, deretter SHA-256)',
  compareSize: 'bare samme størrelse (raskt, kun en pekepinn)',
  sameName: 'og samme navn',
  minSize: 'Ignorer filer mindre enn',
  hidden: 'Skjulte elementer',
  excludes: 'Utelat',
  maxFiles: 'Maks. antall filer å sammenligne',
  find: 'Søk',
  cancel: 'Avbryt',
  invalidNumber: 'Skriv inn et tall.',
  tooLarge: (max: number) => `Høyst ${formatCount(max)}.`,
  noFolder: 'Det er ingen mappe å søke i.',
  // result tab
  header: 'Duplikater',
  summary: (groups: number, files: number, redundant: string) =>
    `${formatCount(groups)} ${groups === 1 ? 'gruppe' : 'grupper'}, ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}, ${redundant} overflødig`,
  scanning: (files: number) => `skanner… ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}`,
  hashing: (done: string, total: string) => `sammenligner innhold… ${done} av ${total}`,
  keep: 'Behold:',
  keepNewest: 'nyeste',
  keepOldest: 'eldste',
  keepFirst: 'første',
  keepTitle: 'Merker alle filene i hver gruppe unntatt én – slett de merkede med F8 (papirkurven)',
  groupColumn: 'Gruppe',
  sizeOnlyHeader:
    'bare samme størrelse – innholdet er ikke sammenlignet, ingen hjelp til å velge hva som beholdes',
  sizeOnlyDelete:
    'Disse filene har bare samme størrelse – innholdet er ikke sammenlignet, og det kan godt være ulikt.',
  wholeGroups: (n: number) =>
    n === 1
      ? 'Alle filene i 1 gruppe med duplikater er merket – ingen kopi ville bli igjen.'
      : `Alle filene i ${n} grupper med duplikater er merket – ingen kopi av dem ville bli igjen.`,
  // design 042: modes, filter, rules
  mode: 'Finn',
  modeExact: 'eksakte duplikater (samme innhold)',
  modeImages: 'lignende bilder',
  modeComics: 'lignende tegneserier (.cbz, .cbr, .cb7)',
  names: 'Filnavnmønstre',
  namesHint: 'f.eks. *.jpg;*.png – tomt = alle',
  paranoid: 'sammenlign også byte for byte (langsommere)',
  similarity: 'Likhet',
  strict: 'streng',
  loose: 'løs',
  thresholdValue: (n: number) =>
    n === 1 ? '1 av 64 biter kan være ulik' : `${n} av 64 biter kan være ulike`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC og AVIF støttes ikke',
  ruleSet: 'Merk deretter med',
  ruleSetHint: 'merker bare – ingenting slettes før du bekrefter',
  noRules: 'ingen regler (merk ingenting)',
  builtIn: {
    copyNamesThenOldest: 'Filer med kopinavn fjernes, ellers behold den eldste',
    oldest: 'Behold den eldste',
    newest: 'Behold den nyeste',
    shortestPath: 'Behold den korteste banen',
    resolution: 'Behold den høyeste oppløsningen, deretter den største filen',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'lignende bilder'
      : mode === 'comics'
        ? 'lignende tegneserier'
        : 'eksakte',
  toDelete: (files: number, bytes: string) =>
    files === 0
      ? 'ingenting er merket'
      : `slett ${formatCount(files)} ${files === 1 ? 'fil' : 'filer'}, ${bytes} frigjøres`,
  undecided: (n: number) =>
    n === 1 ? '1 gruppe er uavgjort' : `${formatCount(n)} grupper er uavgjort`,
  withoutKeep: (n: number) =>
    n === 1
      ? '1 gruppe uten en fil som beholdes'
      : `${formatCount(n)} grupper uten en fil som beholdes`,
  imaging: (done: number, total: number) =>
    `leser bilder… ${formatCount(done)} av ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF hoppet over`,
  apply: 'Bruk',
  applyTitle: 'Merk kopiene etter de valgte reglene (erstatter merkingen)',
  rulesButton: 'Regler…',
  deleteButton: 'Slett…',
  deleteTitle: 'Slett de merkede kopiene – du må bekrefte først (F8)',
  ruleSetLabel: 'Regelsett',
  replaceManual: 'Bruke reglene og erstatte din egen merking?',
  // decisions (column and group view)
  decisionColumn: 'Avgjørelse',
  decision: {
    keep: 'behold',
    delete: 'slett',
    same: 'samme fil',
    spare: 'hard lenke',
    undecided: 'uavgjort',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Et annet navn (hard lenke) på en fil i denne gruppen – den samme filen, slettes aldri',
    spare:
      'Denne filen har andre navn (harde lenker) – å slette dette navnet ville ikke frigjøre noe',
    undecided: 'Ingen regel skilte disse filene fra hverandre – ingenting er merket',
  } as Record<string, string>,
  reasonManual: 'av deg',
  reasonLinks: 'har harde lenker',
  sameFileNoMark:
    'Den samme filen som en annen i gruppen (hard lenke) – å slette den frigjør ingenting.',
  resolutionColumn: 'Piksler',
  pages: (n: number) => (n === 1 ? '1 side' : `${formatCount(n)} sider`),
  distance: (n: number) =>
    n === 0 ? 'identisk utseende' : n === 1 ? '1 bit er ulik' : `${n} biter er ulike`,
  // group view (other side)
  groupOf: (g: number, n: number) => `Gruppe ${formatCount(g)} av ${formatCount(n)}`,
  groupRegion: 'Filene i duplikatgruppen under markøren',
  keepThis: 'Behold denne (Enter)',
  noGroup: 'Sett markøren på et duplikat for å se gruppen her.',
  // rules
  rule: {
    oldest: 'eldste fil (endret)',
    newest: 'nyeste fil (endret)',
    shortestName: 'korteste navn',
    longestName: 'lengste navn',
    shortestPath: 'korteste bane',
    longestPath: 'lengste bane',
    pathPattern: 'banen passer til et mønster',
    inFolder: 'ligger i en mappe',
    noCopySuffix: 'navn uten «kopi» (Kopie, copy, (1) …)',
    largerResolution: 'høyere oppløsning',
    largerFile: 'større fil',
    firstFound: 'funnet først',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'eldste',
    newest: 'nyeste',
    shortestName: 'korteste navn',
    longestName: 'lengste navn',
    shortestPath: 'korteste bane',
    longestPath: 'lengste bane',
    pathPattern: 'mønster',
    inFolder: 'mappe',
    noCopySuffix: 'ikke kopinavn',
    largerResolution: 'oppløsning',
    largerFile: 'større fil',
    firstFound: 'funnet først',
  } as Record<string, string>,
  preferKeep: 'behold disse',
  preferDelete: 'slett disse',
  glob: 'Glob',
  regex: 'Regulært uttrykk',
  caseSensitive: 'Skill mellom store og små bokstaver',
  pattern: 'Mønster',
  folder: 'Mappe',
  folderFromOther: 'Mappen på den andre siden',
  ruleErrors: {
    emptyPattern: 'Regel {n}: skriv inn et mønster.',
    badRegex: 'Regel {n}: det regulære uttrykket er ugyldig.',
    noFolder: 'Regel {n}: velg en mappe.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Regel {n} er ugyldig.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Hvilken fil beholdes?',
  rulesIntro:
    'Reglene brukes i rekkefølge; den første som skiller filene i en gruppe, avgjør, og de neste brukes når det står likt. Hvis ingen gjør det, forblir gruppen umerket.',
  addRule: 'Legg til regel',
  removeRule: 'Fjern',
  moveUp: 'Opp',
  moveDown: 'Ned',
  rulesPreview: (decided: number, undecided: number) =>
    `${formatCount(decided)} ${decided === 1 ? 'gruppe' : 'grupper'} avgjort, ${formatCount(undecided)} uavgjort`,
  presetName: 'Lagre som',
  save: 'Lagre',
  deletePreset: 'Slett settet',
  applyAndClose: 'Bruk',
  close: 'Lukk',
  rulesList: 'Regler',
  // delete confirmation
  dedupeTitle: 'Slett duplikater',
  dedupeSummary: (files: number, groups: number, bytes: string) =>
    `${formatCount(files)} ${files === 1 ? 'kopi' : 'kopier'} fra ${formatCount(groups)} ${groups === 1 ? 'gruppe' : 'grupper'} · ${bytes} frigjøres`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – ingenting av dette slettes` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Hva som skjer med kopiene',
  actionTrash: 'Til papirkurven',
  actionPermanent: 'Slett permanent',
  actionMove: 'Flytt til en mappe',
  moveTarget: (path: string) => `Til: ${path}`,
  noMoveTarget: 'Den andre siden viser ingen mappe.',
  verifyContent: 'Rett før sammenlignes hver kopi byte for byte med filen som beholdes.',
  verifyUnchanged:
    'Rett før kontrolleres det at hver fil er uendret siden søket. Lignende filer er ikke de samme – se på bildene.',
  groupsTitle: 'Grupper',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} av ${n}`,
  previous: 'Forrige',
  next: 'Neste',
  stays: 'beholdes',
  goes: 'fjernes',
  confirm: (n: number) => (n === 1 ? 'Slett 1 kopi' : `Slett ${formatCount(n)} kopier`),
  confirmMove: (n: number) => (n === 1 ? 'Flytt 1 kopi' : `Flytt ${formatCount(n)} kopier`),
  confirmPermanent: 'Vil du virkelig slette permanent?',
  nothingMarked: 'Ingen kopier er merket – bruk regler eller merk kopier først.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} ${n === 1 ? 'fil' : 'filer'} ble ikke rørt – se Oppgaver.`,
};
