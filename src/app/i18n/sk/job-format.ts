import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, folders, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopírovanie',
  move: 'presúvanie',
  delete: 'odstraňovanie',
  extract: 'rozbaľovanie',
  pack: 'zbaľovanie',
};

const doneText = (n: number) =>
  `${n} ${form(n, { one: 'hotová', few: 'hotové', other: 'hotových' })}`;
const skippedText = (n: number) =>
  `${n} ${form(n, { one: 'preskočená', few: 'preskočené', other: 'preskočených' })}`;
const failedText = (n: number) =>
  `${n} ${form(n, { one: 'neúspešná', few: 'neúspešné', other: 'neúspešných' })}`;

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Úlohy',
  jobsTitle: 'Úlohy',
  noJobs: 'Žiadne úlohy.',
  pause: 'Pozastaviť',
  resume: 'Pokračovať',
  cancel: 'Zrušiť',
  answer: 'Odpovedať…',
  clearFinished: 'Odobrať dokončené',
  details: 'Podrobnosti',
  colStatus: 'Stav',
  colProgress: 'Priebeh',
  colBar: 'Hotovo',
  colAction: 'Úloha',
  colButtons: 'Akcie',
  detailsOf: (title: string) => `Podrobnosti: ${title}`,
  selectHint: 'Kliknutím na úlohu zobrazíte jej podrobnosti.',
  close: 'Zavrieť',
  errors: (n: number) => `${n} ${form(n, { one: 'chyba', few: 'chyby', other: 'chýb' })}`,
  moreErrors: (n: number) =>
    `… a ${n} ${form(n, { one: 'ďalšia', few: 'ďalšie', other: 'ďalších' })}`,
  copyError: 'Kliknutím skopírujete chybu',
  errorCopied: 'Chyba skopírovaná do schránky',
  conflictTitle: 'Súbor už existuje',
  conflictIntro: 'Cieľový priečinok už obsahuje súbor s týmto názvom.',
  readOnlyTitle: 'Chránené proti zápisu',
  readOnlyIntro: 'Táto položka je chránená proti zápisu. Napriek tomu ju odstrániť?',
  entry: 'Položka',
  source: 'Nový',
  target: 'Existujúci',
  overwrite: 'Prepísať',
  skip: 'Preskočiť',
  rename: 'Premenovať',
  newer: 'Prepísať, ak je novší',
  cancelJob: 'Zrušiť kopírovanie',
  applyToAll: 'Použiť na všetky ďalšie konflikty',
  newName: 'Nový názov',
  later: 'Neskôr',
  diskFullHint: 'Uvoľnite miesto a potom vyberte Pokračovať – alebo úlohu zrušte.',
  copyTitle: 'Kopírovať',
  copyMessage: (n: number) => `Kopírovať ${entriesAcc(n)} do`,
  copyConfirm: 'Kopírovať',
  nothingToCopy: 'Nie je čo kopírovať – označte položky alebo na niektorú umiestnite kurzor.',
  noTarget: 'Druhý panel nezobrazuje žiadny priečinok.',
  quitTitle: 'Prebiehajú úlohy',
  quitMessage: (n: number) =>
    form(n, {
      one: `Ešte prebieha ${n} úloha. Zrušiť ju a ukončiť aplikáciu?`,
      few: `Ešte prebiehajú ${n} úlohy. Zrušiť ich a ukončiť aplikáciu?`,
      other: `Ešte prebieha ${n} úloh. Zrušiť ich a ukončiť aplikáciu?`,
    }),
  quitConfirm: 'Zrušiť úlohy a ukončiť',
  startNow: 'Spustiť teraz',
  startNowTitle: 'Spustiť teraz?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Táto úloha pracuje s rovnakými súbormi alebo priečinkami ako iná nedokončená úloha:'
      : `Táto úloha pracuje s rovnakými súbormi alebo priečinkami ako ${n} ${form(n, {
          one: 'iná nedokončená úloha',
          few: 'iné nedokončené úlohy',
          other: 'iných nedokončených úloh',
        })}:`,
  startNowDetail:
    'Ak pobežia súčasne, môžu si navzájom prekážať – napríklad sa súbor môže presunúť, kým sa ešte kopíruje.',
  startNowConfirm: 'Napriek tomu spustiť',
  undo: 'Vrátiť späť',
  undoLabel: (title: string) => `Vrátiť späť: ${title}`,
  retry: 'Zopakovať',
  retryLabel: (title: string) => `Zopakovať: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Zopakovať neúspešné',
  retryFailedLabel: (title: string) => `Zopakovať neúspešné položky: ${title}`,
  retryRefused: (reason: string) => `Úlohu sa nepodarilo zopakovať: ${reason}`,
  of: (done: string, total: string) => `${done} z ${total}`,
  conflictHint: 'Alt+písmeno vyberá · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'P', 'repísať'],
    skip: ['Pre', 's', 'kočiť'],
    rename: ['Pre', 'm', 'enovať…'],
    newer: ['Prepísať, ak je ', 'n', 'ovší'],
    deleteAnyway: ['Napriek tomu ', 'o', 'dstrániť'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['', 'Z', `rušiť ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${doneText(done)} · ${skippedText(skipped)} · ${failedText(failed)}`,
  left: (time: string) => `zostáva ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} z ${total}`,
  processing: 'spracúva sa (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => doneText(done),
  skippedFailed: (skipped: number, failed: number) =>
    `${skippedText(skipped)} · ${failedText(failed)}`,
  states: {
    queued: 'Čaká',
    planning: 'Pripravuje sa',
    running: 'Prebieha',
    paused: 'Pozastavená',
    waitingForDecision: 'Čaká na vašu odpoveď',
    done: 'Hotová',
    doneWithErrors: 'Hotová s chybami',
    failed: 'Zlyhala',
    cancelled: 'Zrušená',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopírovať' : 'Presunúť'} ${what} → ${target}${renameTo ? ` ako ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Presunúť ${what} do koša` : `Odstrániť ${what} natrvalo`,
    rename: (what: string, undo: boolean) =>
      undo ? `Vrátiť späť premenovanie: ${what}` : `Premenovať ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Zoskupiť súbory: ${transfer === 'copy' ? 'Kopírovať' : 'Presunúť'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Upratať ${where}: ${entries(n)} ${trash ? 'do koša' : 'natrvalo'}`,
    search: (name: string, where: string) => `Hľadať „${name}“ – ${where}`,
    extract: (what: string, target: string) => `Rozbaliť ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entriesAcc(n)} z ${archive}`,
    pack: (what: string, target: string, name: string) => `Zbaliť ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Odkaz na ${what} → ${target}${renameTo ? ` ako ${renameTo}` : ''}`,
    duplicates: (where: string) => `Nájsť duplikáty – ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = `${n} ${form(n, { one: 'duplikát', few: 'duplikáty', other: 'duplikátov' })}`;
      return action === 'trash'
        ? `Presunúť ${what} do koša`
        : action === 'permanent'
          ? `Odstrániť ${what} natrvalo`
          : `Presunúť ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Kontrolné súčty ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Overiť kontrolné súčty: ${file}`,
    compare: (left: string, right: string) => `Porovnať ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synchronizovať ${left} ↔ ${right} (${n} ${form(n, {
        one: 'operácia',
        few: 'operácie',
        other: 'operácií',
      })})`,
    count: (what: string) => `Spočítať ${what}`,
    dirSize: (path: string) => `Veľkosť priečinka ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Využitie disku: analyzovať znova` : `Využitie disku: ${what}`,
    volumeOf: (path: string) => `disk, na ktorom je ${path}`,
    simulate: (n: number) =>
      `Testovacia úloha (${n} ${form(n, { one: 'krok', few: 'kroky', other: 'krokov' })})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (v ${cwd})`,
    viewEntry: (path: string) => `Otvoriť z archívu: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Presunúť' : 'Kopírovať'} ${what} do ${target}`,
    archiveDelete: (what: string) => `Odstrániť ${what} z archívu`,
    archiveMkdir: (name: string, parent: string) => `Vytvoriť priečinok ${name} v ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Zmeniť atribúty: ${what}${recursive ? ' vrátane obsahu' : ''}`,
    download: (n: number, target: string) =>
      `Stiahnuť ${n} ${form(n, { one: 'adresu URL', few: 'adresy URL', other: 'adries URL' })} → ${target}`,
    fetchImage: (target: string) => `Uložiť obrázok z prehliadača → ${target}`,
    metadata: (what: string) => `Načítať metaúdaje: ${what}`,
    molePreview: 'Mole: náhľad',
    moleClean: 'Mole: upratanie',
    moleInstall: 'Inštalovať Mole (Homebrew)',
    metadataInstall: 'Inštalovať ExifTool (Homebrew)',
  },
};
