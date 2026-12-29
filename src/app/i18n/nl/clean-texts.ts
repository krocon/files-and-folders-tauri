import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 map' : `${n} mappen`);

const files = (n: number) => (n === 1 ? '1 bestand' : `${n} bestanden`);

const entries = (n: number) => (n === 1 ? '1 item' : `${n} items`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Mappen opschonen – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} in ${where}`,
  profile: 'Profiel',
  profiles: {
    empty: 'Alleen lege mappen',
    release: 'Restanten van releases',
    custom: 'Aangepast',
  },
  profileHelp: {
    empty: 'Mappen die niets bevatten – of alleen .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Een map die alleen restanten van een release bevat (.nfo, .sfv, samples …) gaat in zijn geheel weg. Al het andere is inhoud en blijft.',
    custom: 'Je eigen namen en patronen.',
  },
  rules: 'Regels',
  extras: (names: string) => `Extra’s: ${names}`,
  samples: (shapes: string, endings: string) => `Samples: ${shapes} – alleen video’s (${endings})`,
  loosened: 'ruimer dan de standaardwaarden',
  junkMax: 'Extra’s op patroon tot (MiB)',
  sampleMax: 'Samples tot (MiB)',
  junkDirs: 'Ook mappen met alleen extra’s naast inhoud (Sample/ naast de film)',
  emptyDirs: 'Lege mappen verwijderen',
  junk: 'Mappen als leeg beschouwen die alleen dit bevatten',
  junkField: 'Namen van rommelbestanden of patronen zoals *.nfo (gescheiden door ;)',
  patterns: 'Bestanden verwijderen die passen op',
  patternsField: 'Patronen voor bestandsnamen (* en ?, gescheiden door ;)',
  listLabel: 'Mappen',
  colFolder: 'Map',
  colVerdict: 'Oordeel',
  colRemoves: 'Verwijdert',
  colKeeps: 'Blijft',
  verdict: {
    residue: 'restant',
    partial: 'gedeeltelijk',
    keep: 'blijft',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `sample groter dan ${limit}` : `${n} samples groter dan ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 extra groter dan ${limit}` : `${n} extra’s groter dan ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 verborgen item' : `${n} verborgen items`),
  links: (n: number) => (n === 1 ? '1 koppeling' : `${n} koppelingen`),
  blocked: (n: number) =>
    n === 1
      ? '1 item dat niet kan worden gecontroleerd'
      : `${n} items die niet kunnen worden gecontroleerd`,
  junkKept: (n: number) =>
    n === 1 ? '1 extra blijft naast inhoud staan' : `${n} extra’s blijven naast inhoud staan`,
  onlyExtras: (n: number) => (n === 1 ? 'alleen 1 extra' : `alleen ${n} extra’s`),
  danger: {
    root: 'de hoofdmap van een schijf of volume wordt nooit verwijderd',
    home: 'je thuismap wordt nooit verwijderd',
    system: 'een systeemmap wordt nooit verwijderd',
  },
  linkedRoot: 'bereikt via een koppeling – wordt nooit in zijn geheel verwijderd',
  ownFolder: 'de map van het paneel zelf blijft',
  incomplete: 'niet volledig doorzocht',
  empty: 'leeg',
  details: (name: string) => `Details – ${name}`,
  detailsNone: 'Details',
  colWhat: 'Wat',
  colEntry: 'Item',
  colInfo: 'Waarom',
  goes: 'gaat weg',
  stays: 'blijft',
  wholeFolder: '(de map zelf)',
  kindDir: 'map',
  kindFile: 'bestand',
  emptyDir: 'lege map',
  matchesPattern: 'past op het verwijderpatroon',
  junkInside: (n: number, size: string) =>
    n === 1 ? `met 1 extra (${size})` : `met ${n} extra’s (${size})`,
  keepReason: {
    content: 'inhoud',
    tooLarge: (limit: string) => `extra groter dan ${limit}`,
    sampleTooLarge: (limit: string) => `sample groter dan ${limit}`,
    hidden: 'verborgen – wordt nooit aangeraakt',
    link: 'koppeling – wordt nooit gevolgd',
    unreadable: 'niet leesbaar',
    otherFs: 'een ander bestandssysteem',
    special: 'speciaal bestand',
    package: 'pakket – wordt nooit geopend',
  },
  moreKept: (n: number) => `… en nog ${entries(n)}`,
  keysHelp:
    'Spatie selecteert of deselecteert de map · ↑ ↓ verplaatsen de cursor · Enter schoont op',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', geselecteerd' : ''}`,
  scanning: 'Zoeken…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? '1 map wordt opgeschoond' : `${roots} mappen worden opgeschoond`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1
      ? '1 gemarkeerd bestand wordt genegeerd'
      : `${n} gemarkeerde bestanden worden genegeerd`,
  unreadable: (n: number) => (n === 1 ? '1 map niet leesbaar' : `${n} mappen niet leesbaar`),
  truncated: 'Het zoeken is bij de limiet gestopt – kies een kleinere map voor de rest',
  nothing: 'Niets te verwijderen',
  noneSelected: 'Geen map geselecteerd',
  tryRelease:
    'De mappen zijn niet leeg. Zitten er alleen restanten in, zoals .nfo-bestanden of samples, probeer dan het profiel “Restanten van releases”.',
  tryReleaseButton: 'Restanten van releases',
  mode: 'Verwijderen',
  trash: 'naar de prullenbak',
  permanent: 'definitief',
  cancel: 'Annuleren',
  delete: 'Opschonen',
  deletePermanent: 'Definitief verwijderen',
  noFolder: 'Dit paneel toont geen map',
  failed: (msg: string) => `Opschonen mislukt: ${msg}`,
  withErrors: (n: number) =>
    `Opschonen voltooid – ${entries(n)} ${n === 1 ? 'is' : 'zijn'} blijven staan`,
  doneTrash: (n: number, size: string) =>
    `${entries(n)} opgeschoond – ${size} naar de prullenbak verplaatst`,
  donePermanent: (n: number, size: string) => `${entries(n)} opgeschoond – ${size} vrijgemaakt`,
};
