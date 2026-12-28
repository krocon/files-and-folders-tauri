import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const dirs = (n: number) => (n === 1 ? '1 cartella' : `${n} cartelle`);

const files = (n: number) => (n === 1 ? '1 file' : `${n} file`);

const cleaned = (n: number) => (n === 1 ? 'Ripulito 1 elemento' : `Ripuliti ${n} elementi`);

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Ripulisci cartelle – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} in ${where}`,
  profile: 'Profilo',
  profiles: {
    empty: 'Solo cartelle vuote',
    release: 'Residui di release',
    custom: 'Personalizzato',
  },
  profileHelp: {
    empty: 'Cartelle che non contengono nulla – o solo .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Una cartella che contiene solo residui di una release (.nfo, .sfv, sample …) viene eliminata per intero. Tutto il resto è contenuto e resta.',
    custom: 'Nomi e criteri scelti da te.',
  },
  rules: 'Regole',
  extras: (names: string) => `Extra: ${names}`,
  samples: (shapes: string, endings: string) => `Sample: ${shapes} – solo video (${endings})`,
  loosened: 'più ampio dei valori predefiniti',
  junkMax: 'Extra per criterio fino a (MiB)',
  sampleMax: 'Sample fino a (MiB)',
  junkDirs:
    'Anche le cartelle che contengono solo extra accanto al contenuto (Sample/ accanto al film)',
  emptyDirs: 'Elimina cartelle vuote',
  junk: 'Considera vuote le cartelle che contengono solo',
  junkField: 'Nomi di file superflui o criteri come *.nfo (separati da ;)',
  patterns: 'Elimina i file che corrispondono a',
  patternsField: 'Criteri per i nomi dei file (* e ?, separati da ;)',
  listLabel: 'Cartelle',
  colFolder: 'Cartella',
  colVerdict: 'Esito',
  colRemoves: 'Elimina',
  colKeeps: 'Resta',
  verdict: {
    residue: 'residuo',
    partial: 'in parte',
    keep: 'resta',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `sample più grande di ${limit}` : `${n} sample più grandi di ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1 ? `1 extra più grande di ${limit}` : `${n} extra più grandi di ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 elemento nascosto' : `${n} elementi nascosti`),
  links: (n: number) => (n === 1 ? '1 collegamento' : `${n} collegamenti`),
  blocked: (n: number) =>
    n === 1
      ? '1 elemento che non può essere verificato'
      : `${n} elementi che non possono essere verificati`,
  junkKept: (n: number) =>
    n === 1 ? '1 extra resta accanto al contenuto' : `${n} extra restano accanto al contenuto`,
  onlyExtras: (n: number) => (n === 1 ? 'solo 1 extra' : `solo ${n} extra`),
  danger: {
    root: 'la radice di un’unità o di un volume non viene mai eliminata',
    home: 'la tua cartella home non viene mai eliminata',
    system: 'una cartella di sistema non viene mai eliminata',
  },
  linkedRoot: 'raggiunta tramite un collegamento – mai eliminata per intero',
  ownFolder: 'la cartella del pannello stesso resta',
  incomplete: 'ricerca non completa',
  empty: 'vuota',
  details: (name: string) => `Dettagli – ${name}`,
  detailsNone: 'Dettagli',
  colWhat: 'Cosa',
  colEntry: 'Elemento',
  colInfo: 'Perché',
  goes: 'eliminato',
  stays: 'resta',
  wholeFolder: '(la cartella stessa)',
  kindDir: 'cartella',
  kindFile: 'file',
  emptyDir: 'cartella vuota',
  matchesPattern: 'corrisponde al criterio di eliminazione',
  junkInside: (n: number, size: string) =>
    n === 1 ? `con 1 extra (${size})` : `con ${n} extra (${size})`,
  keepReason: {
    content: 'contenuto',
    tooLarge: (limit: string) => `extra più grande di ${limit}`,
    sampleTooLarge: (limit: string) => `sample più grande di ${limit}`,
    hidden: 'nascosto – mai toccato',
    link: 'collegamento – mai seguito',
    unreadable: 'non leggibile',
    otherFs: 'un altro file system',
    special: 'file speciale',
    package: 'pacchetto – mai aperto',
  },
  moreKept: (n: number) => (n === 1 ? '… e 1 altro elemento' : `… e altri ${n} elementi`),
  keysHelp: 'Spazio seleziona o deseleziona la cartella · ↑ ↓ spostano · Invio ripulisce',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', selezionata' : ''}`,
  scanning: 'Ricerca…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? '1 cartella viene ripulita' : `${roots} cartelle vengono ripulite`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 file selezionato viene ignorato' : `${n} file selezionati vengono ignorati`,
  unreadable: (n: number) => (n === 1 ? '1 cartella non leggibile' : `${n} cartelle non leggibili`),
  truncated: 'La ricerca si è fermata al suo limite – scegli una cartella più piccola per il resto',
  nothing: 'Niente da eliminare',
  noneSelected: 'Nessuna cartella selezionata',
  tryRelease:
    'Le cartelle non sono vuote. Se contengono solo residui come file .nfo o sample, prova il profilo «Residui di release».',
  tryReleaseButton: 'Residui di release',
  mode: 'Elimina',
  trash: 'spostando nel Cestino',
  permanent: 'definitivamente',
  cancel: 'Annulla',
  delete: 'Ripulisci',
  deletePermanent: 'Elimina definitivamente',
  noFolder: 'Questo pannello non mostra una cartella',
  failed: (msg: string) => `Pulizia non riuscita: ${msg}`,
  withErrors: (n: number) =>
    `Pulizia terminata – ${n === 1 ? '1 elemento non è stato eliminato' : `${n} elementi non sono stati eliminati`}`,
  doneTrash: (n: number, size: string) => `${cleaned(n)} – ${size} nel Cestino`,
  donePermanent: (n: number, size: string) => `${cleaned(n)} – ${size} liberati`,
};
