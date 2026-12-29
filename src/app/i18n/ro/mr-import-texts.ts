import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts, counted, form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importă din Files and Folders (versiunea veche)',
  intro:
    'Preia ce ați modificat în versiunea veche (files-and-folders-mr): scurtături, butoane, tipuri de fișiere, modele de căutare, instrumente, scheme de culori și două setări.',
  folder: 'Dosarul instalării vechi',
  folderHelp: 'Dosarul depozitului de cod, apps/fnf-api/src/assets sau dosarul său assets.',
  search: 'Caută',
  searching: 'Se caută…',
  found: (root: string) => `Găsit: ${root}`,
  notFound: (path: string) => `În ${path} nu a fost găsită nicio configurație a versiunii vechi.`,
  areasLegend: 'Ce se importă',
  areaNames: {
    shortcuts: 'Scurtături de la tastatură',
    buttons: 'Butoane',
    fileTypes: 'Tipuri de fișiere',
    search: 'Modele de căutare',
    tools: 'Instrumente',
    colors: 'Scheme de culori',
    setup: 'Setări',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Scurtături de la tastatură (${os})`,
  toImport: (n: number) => `${n} de importat`,
  conflicts: (n: number) => conflicts(n),
  skipped: (n: number) => `${n} ${form(n, { one: 'nepreluat', other: 'nepreluate' })}`,
  unchanged: (n: number) => `${n} ${form(n, { one: 'neschimbat', other: 'neschimbate' })}`,
  nothingNew: 'nimic nou',
  notFoundArea: 'negăsit',
  details: 'Detalii',
  conflictsHeading: 'Conflicte',
  skippedHeading: 'Nepreluate',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – intrarea dvs. este înlocuită`,
  copied: (name: string) => `${name} – există deja, se adaugă ca o copie`,
  changedSetting: (name: string) => `${name} – valoarea dvs. este înlocuită`,
  reasons: {
    table_navigation: 'tastele de navigare aparțin acum listei de fișiere',
    no_equivalent: 'această funcție nu mai există',
    unknown_action: 'acțiune necunoscută',
    never_fired: 'nu a funcționat niciodată în versiunea veche',
    meta_key: 'folosește tasta Windows',
    unknown_key: 'tastă necunoscută',
    removed: 'eliminată în versiunea veche – rămâne așa cum este',
    too_many: 'prea multe intrări',
    old_script: 'folosește un script al versiunii vechi',
    invalid: 'intrare nevalidă',
    not_applicable: 'nu este necesar – ferestrele de dialog se deschid în fereastra principală',
    too_big: 'fișierul este prea mare',
    broken: 'fișierul nu este valid',
    unreadable: 'fișierul nu a putut fi citit',
    invalid_shortcut: 'scurtătură nevalidă',
    reserved: 'scurtătură rezervată',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Instrumentele pornesc programe – verificați-le după import.',
  modeLegend: 'În caz de conflict',
  merge: 'Îmbină – importul are prioritate',
  replace: 'Înlocuiește intrările proprii din zonele alese',
  modeHelp:
    'Schemele de culori se adaugă întotdeauna. Instrumente: înlocuirea păstrează setarea terminalului.',
  backupsNote: 'Lângă fiecare fișier modificat se păstrează o copie de rezervă (.bak).',
  importButton: 'Importă',
  close: 'Închide',
  confirmTitle: 'Importați configurația veche?',
  confirmConflicts: (n: number) =>
    `${counted('intrare existentă se modifică', 'intrări existente se modifică')(n)} (vedeți „Detalii”). Copiile de rezervă se păstrează lângă fișiere.`,
  confirmReplace:
    'Înlocuire: intrările proprii din zonele alese se pierd. Copiile de rezervă se păstrează lângă fișiere.',
  importing: 'Se importă…',
  done: (areas: string) => `Importat: ${areas}.`,
  doneNothing: 'Nu s-a importat nimic.',
  backups: (n: number) => `${counted('copie de rezervă creată', 'copii de rezervă create')(n)}.`,
  partFailed: (part: string, path: string) => `${part}: scrierea nu a reușit (${path}).`,
  partSkipped: (part: string) =>
    `${part}: omis – fișierul existent nu a putut fi citit sau aparține unei versiuni mai noi.`,
  sourceChanged:
    'Instrumentele nu au fost importate: fișierul versiunii vechi s-a modificat după previzualizare – căutați din nou.',
  tooManyTools: 'Instrumentele nu au fost importate: ar fi prea multe instrumente (cel mult 200).',
  valueRefused: (key: string) =>
    `${key} nu a fost modificat: valoarea importată este prea mare sau nevalidă.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} aparține deja: ${owner} – instrumentul nu primește nicio scurtătură`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importul a eșuat: ${reason}`,
};
