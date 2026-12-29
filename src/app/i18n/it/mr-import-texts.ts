import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importa da Files and Folders (vecchia versione)',
  intro:
    'Riprende ciò che hai modificato nella vecchia versione (files-and-folders-mr): scorciatoie, pulsanti, tipi di file, criteri di ricerca, strumenti, temi e due impostazioni.',
  folder: 'Cartella della vecchia installazione',
  folderHelp: 'La cartella del repository, apps/fnf-api/src/assets o la sua cartella assets.',
  search: 'Cerca',
  searching: 'Ricerca…',
  found: (root: string) => `Trovata: ${root}`,
  notFound: (path: string) => `Nessuna configurazione della vecchia versione trovata in ${path}.`,
  areasLegend: 'Cosa importare',
  areaNames: {
    shortcuts: 'Scorciatoie da tastiera',
    buttons: 'Pulsanti',
    fileTypes: 'Tipi di file',
    search: 'Criteri di ricerca',
    tools: 'Strumenti',
    colors: 'Temi',
    setup: 'Impostazioni',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Scorciatoie da tastiera (${os})`,
  toImport: (n: number) => `${n} da importare`,
  conflicts: (n: number) => (n === 1 ? '1 conflitto' : `${n} conflitti`),
  skipped: (n: number) => (n === 1 ? '1 non trasferita' : `${n} non trasferite`),
  unchanged: (n: number) => (n === 1 ? '1 invariata' : `${n} invariate`),
  nothingNew: 'niente di nuovo',
  notFoundArea: 'non trovato',
  details: 'Dettagli',
  conflictsHeading: 'Conflitti',
  skippedHeading: 'Voci non trasferite',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – la tua voce viene sostituita`,
  copied: (name: string) => `${name} – esiste già, viene aggiunta come copia`,
  changedSetting: (name: string) => `${name} – il tuo valore viene sostituito`,
  reasons: {
    table_navigation: 'i tasti di navigazione ora appartengono all’elenco file',
    no_equivalent: 'questa funzione non esiste più',
    unknown_action: 'azione sconosciuta',
    never_fired: 'non ha mai funzionato nella vecchia versione',
    meta_key: 'usa il tasto Windows',
    unknown_key: 'tasto sconosciuto',
    removed: 'rimossa nella vecchia versione – resta com’è',
    too_many: 'troppe voci',
    old_script: 'usa uno script della vecchia versione',
    invalid: 'voce non valida',
    not_applicable: 'non necessaria – le finestre di dialogo si aprono nella finestra principale',
    too_big: 'il file è troppo grande',
    broken: 'il file non è valido',
    unreadable: 'non è stato possibile leggere il file',
    invalid_shortcut: 'scorciatoia non valida',
    reserved: 'scorciatoia riservata',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Gli strumenti avviano programmi – controllali dopo l’importazione.',
  modeLegend: 'In caso di conflitti',
  merge: 'Unisci – prevale l’importazione',
  replace: 'Sostituisci le mie voci nelle aree scelte',
  modeHelp:
    'I temi vengono sempre aggiunti. Strumenti: la sostituzione conserva l’impostazione del terminale.',
  backupsNote: 'Accanto a ogni file modificato viene conservata una copia di sicurezza (.bak).',
  importButton: 'Importa',
  close: 'Chiudi',
  confirmTitle: 'Importare la vecchia configurazione?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? '1 voce esistente cambia' : `${n} voci esistenti cambiano`} (vedi «Dettagli»). Accanto ai file vengono conservate copie di sicurezza.`,
  confirmReplace:
    'Sostituisci: le tue voci nelle aree scelte vengono scartate. Accanto ai file vengono conservate copie di sicurezza.',
  importing: 'Importazione…',
  done: (areas: string) => `Importati: ${areas}.`,
  doneNothing: 'Non è stato importato nulla.',
  backups: (n: number) =>
    n === 1 ? 'Creata 1 copia di sicurezza.' : `Create ${n} copie di sicurezza.`,
  partFailed: (part: string, path: string) => `${part}: scrittura non riuscita (${path}).`,
  partSkipped: (part: string) =>
    `${part}: parte saltata, perché il file esistente non era leggibile o appartiene a una versione più recente.`,
  sourceChanged:
    'Gli strumenti non sono stati importati: il file della vecchia versione è cambiato dopo l’anteprima – ripeti la ricerca.',
  tooManyTools: 'Gli strumenti non sono stati importati: sarebbero troppi (al massimo 200).',
  valueRefused: (key: string) =>
    `${key} non è stato modificato: il valore importato è troppo grande o non valido.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} appartiene a ${owner} – lo strumento non riceve una scorciatoia`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importazione non riuscita: ${reason}`,
};
