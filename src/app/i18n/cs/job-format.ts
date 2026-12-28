import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, folders, form, more } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopírování',
  move: 'přesouvání',
  delete: 'mazání',
  extract: 'rozbalování',
  pack: 'balení',
};

const doneText = (n: number) => `${n} hotovo`;
const skippedText = (n: number) => `${n} přeskočeno`;
const failedText = (n: number) => `${n} selhalo`;

/** Texty rozhraní úloh. */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Úlohy',
  jobsTitle: 'Úlohy',
  noJobs: 'Žádné úlohy.',
  pause: 'Pozastavit',
  resume: 'Pokračovat',
  cancel: 'Zrušit',
  answer: 'Odpovědět…',
  clearFinished: 'Odebrat dokončené',
  details: 'Podrobnosti',
  colStatus: 'Stav',
  colProgress: 'Průběh',
  colBar: 'Hotovo',
  colAction: 'Úloha',
  colButtons: 'Akce',
  detailsOf: (title: string) => `Podrobnosti: ${title}`,
  selectHint: 'Kliknutím na úlohu zobrazíte podrobnosti.',
  close: 'Zavřít',
  errors: (n: number) => `${n} ${form(n, { one: 'chyba', few: 'chyby', other: 'chyb' })}`,
  moreErrors: (n: number) => `… a ${more(n)}`,
  copyError: 'Kliknutím zkopírujete chybu',
  errorCopied: 'Chyba zkopírována do schránky',
  conflictTitle: 'Soubor už existuje',
  conflictIntro: 'Cílová složka už obsahuje soubor s tímto názvem.',
  readOnlyTitle: 'Chráněno proti zápisu',
  readOnlyIntro: 'Tato položka je chráněna proti zápisu. Přesto ji smazat?',
  entry: 'Položka',
  source: 'Nový',
  target: 'Stávající',
  overwrite: 'Přepsat',
  skip: 'Přeskočit',
  rename: 'Přejmenovat',
  newer: 'Přepsat, pokud je novější',
  cancelJob: 'Zrušit kopírování',
  applyToAll: 'Použít pro všechny další konflikty',
  newName: 'Nový název',
  later: 'Později',
  diskFullHint: 'Uvolněte místo a pak zvolte Pokračovat – nebo úlohu zrušte.',
  copyTitle: 'Kopírovat',
  copyMessage: (n: number) => `Kopírovat ${entriesAcc(n)} do`,
  copyConfirm: 'Kopírovat',
  nothingToCopy: 'Není co kopírovat – označte položky nebo na některou umístěte kurzor.',
  noTarget: 'Druhý panel nezobrazuje žádnou složku.',
  quitTitle: 'Běží úlohy',
  quitMessage: (n: number) =>
    n === 1
      ? '1 úloha ještě běží. Zrušit ji a ukončit aplikaci?'
      : `${n} ${form(n, { one: 'úloha ještě běží', few: 'úlohy ještě běží', other: 'úloh ještě běží' })}. Zrušit je a ukončit aplikaci?`,
  quitConfirm: 'Zrušit úlohy a ukončit',
  startNow: 'Spustit hned',
  startNowTitle: 'Spustit hned?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Tato úloha pracuje se stejnými soubory nebo složkami jako jiná nedokončená úloha:'
      : `Tato úloha pracuje se stejnými soubory nebo složkami jako ${n} ${form(n, { one: 'jiná nedokončená úloha', few: 'jiné nedokončené úlohy', other: 'jiných nedokončených úloh' })}:`,
  startNowDetail:
    'Současný běh obou úloh může vést ke kolizím – například se soubor přesune, zatímco se kopíruje.',
  startNowConfirm: 'Přesto spustit',
  undo: 'Vrátit zpět',
  undoLabel: (title: string) => `Vrátit zpět: ${title}`,
  retry: 'Opakovat',
  retryLabel: (title: string) => `Opakovat: ${title}`,
  retryFailed: 'Opakovat neúspěšné',
  retryFailedLabel: (title: string) => `Opakovat neúspěšné položky: ${title}`,
  retryRefused: (reason: string) => `Úlohu se nepodařilo zopakovat: ${reason}`,
  of: (done: string, total: string) => `${done} z ${total}`,
  conflictHint: 'Alt+písmeno vybírá · Esc:',
  conflictKeys: {
    overwrite: ['', 'P', 'řepsat'],
    skip: ['Pře', 's', 'kočit'],
    rename: ['Přej', 'm', 'enovat…'],
    newer: ['Přepsat, pokud je ', 'n', 'ovější'],
    deleteAnyway: ['Přesto sm', 'a', 'zat'],
    cancel: (kind: CancelKind) => ['', 'Z', `rušit ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${doneText(done)} · ${skippedText(skipped)} · ${failedText(failed)}`,
  left: (time: string) => `zbývá ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} z ${total}`,
  processing: 'zpracování (ffmpeg)',
  doneCount: doneText,
  skippedFailed: (skipped: number, failed: number) =>
    `${skippedText(skipped)} · ${failedText(failed)}`,
  states: {
    queued: 'Čeká',
    planning: 'Příprava',
    running: 'Probíhá',
    paused: 'Pozastaveno',
    waitingForDecision: 'Čeká na vaši odpověď',
    done: 'Hotovo',
    doneWithErrors: 'Hotovo s chybami',
    failed: 'Selhalo',
    cancelled: 'Zrušeno',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopírovat' : 'Přesunout'} ${what} → ${target}${renameTo ? ` jako ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Přesunout ${what} do koše` : `Trvale smazat ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Vrátit přejmenování: ${what}` : `Přejmenovat ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Seskupit soubory: ${transfer === 'copy' ? 'Kopírovat' : 'Přesunout'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      trash
        ? `Uklidit ${where}: přesunout ${entriesAcc(n)} do koše`
        : `Uklidit ${where}: trvale smazat ${entriesAcc(n)}`,
    search: (name: string, where: string) => `Hledat „${name}“ – ${where}`,
    extract: (what: string, target: string) => `Rozbalit ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entriesAcc(n)} z archivu ${archive}`,
    pack: (what: string, target: string, name: string) => `Zabalit ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Vytvořit odkaz na ${what} → ${target}${renameTo ? ` jako ${renameTo}` : ''}`,
    duplicates: (where: string) => `Najít duplikáty – ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = `${n} ${form(n, { one: 'duplikát', few: 'duplikáty', other: 'duplikátů' })}`;
      return action === 'trash'
        ? `Přesunout ${what} do koše`
        : action === 'permanent'
          ? `Trvale smazat ${what}`
          : `Přesunout ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Kontrolní součty ${algo} pro ${what}`,
    verifyChecksums: (file: string) => `Ověřit kontrolní součty z ${file}`,
    compare: (left: string, right: string) => `Porovnat ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synchronizovat ${left} ↔ ${right} (${n} ${form(n, { one: 'operace', few: 'operace', other: 'operací' })})`,
    count: (what: string) => `Spočítat ${what}`,
    dirSize: (path: string) => `Velikost složky ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? 'Využití disku: znovu prohledat' : `Využití disku: ${what}`,
    volumeOf: (path: string) => `celý disk s ${path}`,
    simulate: (n: number) =>
      `Testovací úloha (${n} ${form(n, { one: 'krok', few: 'kroky', other: 'kroků' })})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (v ${cwd})`,
    viewEntry: (path: string) => `Otevřít z archivu: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Přesunout' : 'Kopírovat'} ${what} do ${target}`,
    archiveDelete: (what: string) => `Odebrat ${what} z archivu`,
    archiveMkdir: (name: string, parent: string) => `Vytvořit složku ${name} v ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Změnit atributy pro ${what}${recursive ? ' včetně obsahu' : ''}`,
    download: (n: number, target: string) => `Stáhnout ${n} URL → ${target}`,
    fetchImage: (target: string) => `Uložit obrázek z prohlížeče → ${target}`,
    metadata: (what: string) => `Načíst metadata pro ${what}`,
    molePreview: 'Mole: náhled',
    moleClean: 'Mole: vyčištění',
    moleInstall: 'Instalovat Mole (Homebrew)',
    metadataInstall: 'Instalovat ExifTool (Homebrew)',
  },
};
