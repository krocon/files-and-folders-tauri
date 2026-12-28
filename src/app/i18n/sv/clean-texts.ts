import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 mapp' : `${n} mappar`);

const files = (n: number) => (n === 1 ? '1 fil' : `${n} filer`);

const entries = (n: number) => `${n} objekt`;

/** Texts of the clean-folders dialog (design 008, 077; central for prompt 015). */
export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Städa mappar – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} i ${where}`,
  profile: 'Profil',
  profiles: {
    empty: 'Endast tomma mappar',
    release: 'Releaserester',
    custom: 'Egen',
  },
  profileHelp: {
    empty: 'Mappar som är helt tomma – eller bara innehåller .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'En mapp som bara innehåller rester av en release (.nfo, .sfv, samples …) tas bort i sin helhet. Allt annat är innehåll och blir kvar.',
    custom: 'Dina egna namn och mönster.',
  },
  rules: 'Regler',
  extras: (names: string) => `Extrafiler: ${names}`,
  samples: (shapes: string, endings: string) => `Samples: ${shapes} – endast videor (${endings})`,
  loosened: 'vidare än standardvärdena',
  junkMax: 'Extrafiler enligt mönster upp till (MiB)',
  sampleMax: 'Samples upp till (MiB)',
  junkDirs: 'Även mappar som bara innehåller extrafiler bredvid innehåll (Sample/ bredvid filmen)',
  emptyDirs: 'Ta bort tomma mappar',
  junk: 'Behandla mappar som tomma om de bara innehåller',
  junkField: 'Skräpfilers namn eller mönster, till exempel *.nfo (åtskilda av ;)',
  patterns: 'Ta bort filer som matchar',
  patternsField: 'Filnamnsmönster (* och ?, åtskilda av ;)',
  listLabel: 'Mappar',
  colFolder: 'Mapp',
  colVerdict: 'Bedömning',
  colRemoves: 'Tas bort',
  colKeeps: 'Blir kvar',
  verdict: {
    residue: 'rest',
    partial: 'delvis',
    keep: 'blir kvar',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `sample större än ${limit}` : `${n} samples större än ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 extrafil större än ${limit}` : `${n} extrafiler större än ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 dolt objekt' : `${n} dolda objekt`),
  links: (n: number) => (n === 1 ? '1 länk' : `${n} länkar`),
  blocked: (n: number) => `${n} objekt som inte kan kontrolleras`,
  junkKept: (n: number) =>
    n === 1
      ? '1 extrafil blir kvar bredvid innehåll'
      : `${n} extrafiler blir kvar bredvid innehåll`,
  onlyExtras: (n: number) => (n === 1 ? 'endast 1 extrafil' : `endast ${n} extrafiler`),
  danger: {
    root: 'roten på en enhet eller volym tas aldrig bort',
    home: 'din hemmapp tas aldrig bort',
    system: 'en systemmapp tas aldrig bort',
  },
  linkedRoot: 'nås via en länk – tas aldrig bort i sin helhet',
  ownFolder: 'panelens egen mapp blir kvar',
  incomplete: 'inte fullständigt genomsökt',
  empty: 'tom',
  details: (name: string) => `Detaljer – ${name}`,
  detailsNone: 'Detaljer',
  colWhat: 'Vad',
  colEntry: 'Objekt',
  colInfo: 'Varför',
  goes: 'tas bort',
  stays: 'blir kvar',
  wholeFolder: '(själva mappen)',
  kindDir: 'mapp',
  kindFile: 'fil',
  emptyDir: 'tom mapp',
  matchesPattern: 'matchar borttagningsmönstret',
  junkInside: (n: number, size: string) =>
    n === 1 ? `med 1 extrafil (${size})` : `med ${n} extrafiler (${size})`,
  keepReason: {
    content: 'innehåll',
    tooLarge: (limit: string) => `extrafil större än ${limit}`,
    sampleTooLarge: (limit: string) => `sample större än ${limit}`,
    hidden: 'dolt – rörs aldrig',
    link: 'länk – följs aldrig',
    unreadable: 'går inte att läsa',
    otherFs: 'ett annat filsystem',
    special: 'specialfil',
    package: 'paket – öppnas aldrig',
  },
  moreKept: (n: number) => `… och ${entries(n)} till`,
  keysHelp: 'Mellanslag väljer eller väljer bort mappen · ↑ ↓ flyttar · Enter städar',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', vald' : ''}`,
  scanning: 'Söker…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? '1 mapp städas' : `${roots} mappar städas`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 markerad fil ignoreras' : `${n} markerade filer ignoreras`,
  unreadable: (n: number) =>
    n === 1 ? '1 mapp går inte att läsa' : `${n} mappar går inte att läsa`,
  truncated: 'Sökningen stannade vid sin gräns – välj en mindre mapp för resten',
  nothing: 'Inget att ta bort',
  noneSelected: 'Ingen mapp är vald',
  tryRelease:
    'Mapparna är inte tomma. Om de bara innehåller rester som .nfo-filer eller samples kan du prova profilen ”Releaserester”.',
  tryReleaseButton: 'Releaserester',
  mode: 'Ta bort',
  trash: 'till papperskorgen',
  permanent: 'permanent',
  cancel: 'Avbryt',
  delete: 'Städa',
  deletePermanent: 'Ta bort permanent',
  noFolder: 'Den här sidan visar ingen mapp',
  failed: (msg: string) => `Städningen misslyckades: ${msg}`,
  withErrors: (n: number) => `Städningen är klar – ${entries(n)} lämnades kvar`,
  doneTrash: (n: number, size: string) =>
    `${entries(n)} har städats – ${size} har flyttats till papperskorgen`,
  donePermanent: (n: number, size: string) => `${entries(n)} har städats – ${size} har frigjorts`,
};
