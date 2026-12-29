import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'Kopiëren',
  move: 'Verplaatsen',
  delete: 'Verwijderen',
  extract: 'Uitpakken',
  pack: 'Inpakken',
};

const entries = (n: number) => (n === 1 ? '1 item' : `${n} items`);

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Taken',
  jobsTitle: 'Taken',
  noJobs: 'Geen taken.',
  pause: 'Pauzeren',
  resume: 'Hervatten',
  cancel: 'Annuleren',
  answer: 'Antwoorden…',
  clearFinished: 'Voltooide uit lijst wissen',
  details: 'Details',
  colStatus: 'Status',
  colProgress: 'Voortgang',
  colBar: 'Gereed',
  colAction: 'Taak',
  colButtons: 'Acties',
  detailsOf: (title: string) => `Details: ${title}`,
  selectHint: 'Klik op een taak om de details te zien.',
  close: 'Sluiten',
  errors: (n: number) => (n === 1 ? '1 fout' : `${n} fouten`),
  moreErrors: (n: number) => `… en nog ${n}`,
  copyError: 'Klik om de fout te kopiëren',
  errorCopied: 'Fout gekopieerd naar het klembord',
  conflictTitle: 'Bestand bestaat al',
  conflictIntro: 'De doelmap bevat al een bestand met deze naam.',
  readOnlyTitle: 'Beveiligd tegen schrijven',
  readOnlyIntro: 'Dit item is beveiligd tegen schrijven. Toch verwijderen?',
  entry: 'Item',
  source: 'Nieuw',
  target: 'Bestaand',
  overwrite: 'Overschrijven',
  skip: 'Overslaan',
  rename: 'Hernoemen',
  newer: 'Overschrijven indien nieuwer',
  cancelJob: 'Kopiëren annuleren',
  applyToAll: 'Toepassen op alle verdere conflicten',
  newName: 'Nieuwe naam',
  later: 'Later',
  diskFullHint: 'Maak ruimte vrij en kies dan Hervatten – of annuleer.',
  copyTitle: 'Kopiëren',
  copyMessage: (n: number) => (n === 1 ? '1 item kopiëren naar' : `${n} items kopiëren naar`),
  copyConfirm: 'Kopiëren',
  nothingToCopy: 'Niets te kopiëren – markeer items of plaats de cursor op een item.',
  noTarget: 'Het andere paneel toont geen map.',
  quitTitle: 'Er lopen nog taken',
  quitMessage: (n: number) =>
    n === 1
      ? 'Er loopt nog 1 taak. Deze annuleren en afsluiten?'
      : `Er lopen nog ${n} taken. Deze annuleren en afsluiten?`,
  quitConfirm: 'Taken annuleren en afsluiten',
  startNow: 'Nu starten',
  startNowTitle: 'Nu starten?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Deze taak werkt met dezelfde bestanden of mappen als een andere taak die nog niet klaar is:'
      : `Deze taak werkt met dezelfde bestanden of mappen als ${n} andere taken die nog niet klaar zijn:`,
  startNowDetail:
    'Als ze tegelijk lopen, kunnen ze elkaar in de weg zitten – zo kan een bestand worden verplaatst terwijl het nog wordt gekopieerd.',
  startNowConfirm: 'Toch starten',
  undo: 'Ongedaan maken',
  undoLabel: (title: string) => `Ongedaan maken: ${title}`,
  retry: 'Opnieuw proberen',
  retryLabel: (title: string) => `Opnieuw proberen: ${title}`,
  retryFailed: 'Mislukte opnieuw proberen',
  retryFailedLabel: (title: string) => `De mislukte items opnieuw proberen: ${title}`,
  retryRefused: (reason: string) => `De taak kan niet opnieuw worden uitgevoerd: ${reason}`,
  of: (done: string, total: string) => `${done} van ${total}`,
  conflictHint: 'Alt+letter kiest · Esc:',
  conflictKeys: {
    overwrite: ['', 'O', 'verschrijven'],
    skip: ['Over', 's', 'laan'],
    rename: ['', 'H', 'ernoemen…'],
    newer: ['Overschrijven indien ', 'n', 'ieuwer'],
    deleteAnyway: ['Toch ', 'v', 'erwijderen'],
    cancel: (kind: CancelKind) => [`${CANCEL_VERBS[kind]} `, 'a', 'nnuleren'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} gereed · ${skipped} overgeslagen · ${failed} mislukt`,
  left: (time: string) => `nog ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} van ${total}`,
  processing: 'verwerken (ffmpeg)',
  doneCount: (done: number) => `${done} gereed`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} overgeslagen · ${failed} mislukt`,
  states: {
    queued: 'Wacht',
    planning: 'Voorbereiden',
    running: 'Bezig',
    paused: 'Gepauzeerd',
    waitingForDecision: 'Wacht op je antwoord',
    done: 'Gereed',
    doneWithErrors: 'Gereed met fouten',
    failed: 'Mislukt',
    cancelled: 'Geannuleerd',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => (n === 1 ? '1 map' : `${n} mappen`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${what} ${kind === 'copy' ? 'kopiëren' : 'verplaatsen'} → ${target}${renameTo ? ` als ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `${what} naar de prullenbak verplaatsen` : `${what} definitief verwijderen`,
    rename: (what: string, undo: boolean) =>
      undo ? `Hernoemen van ${what} ongedaan maken` : `${what} hernoemen`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Bestanden groeperen: ${what} ${transfer === 'copy' ? 'kopiëren' : 'verplaatsen'} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `${where} opschonen: ${entries(n)} ${trash ? 'naar de prullenbak' : 'definitief verwijderen'}`,
    search: (name: string, where: string) => `Zoeken naar “${name}” in ${where}`,
    extract: (what: string, target: string) => `${what} uitpakken → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} uit ${archive}`,
    pack: (what: string, target: string, name: string) => `${what} inpakken → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Koppeling naar ${what} → ${target}${renameTo ? ` als ${renameTo}` : ''}`,
    duplicates: (where: string) => `Duplicaten zoeken in ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${n === 1 ? '1 duplicaat' : `${n} duplicaten`} ${
        action === 'trash'
          ? 'naar de prullenbak verplaatsen'
          : action === 'permanent'
            ? 'definitief verwijderen'
            : `verplaatsen → ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo}-controlesommen van ${what}`,
    verifyChecksums: (file: string) => `Controlesommen van ${file} verifiëren`,
    compare: (left: string, right: string) => `Vergelijken ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synchroniseren ${left} ↔ ${right} (${n === 1 ? '1 bewerking' : `${n} bewerkingen`})`,
    count: (what: string) => `${what} tellen`,
    dirSize: (path: string) => `Mapgrootte van ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Schijfgebruik: opnieuw scannen` : `Schijfgebruik van ${what}`,
    volumeOf: (path: string) => `de schijf van ${path}`,
    simulate: (n: number) => `Testtaak (${n === 1 ? '1 stap' : `${n} stappen`})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (in ${cwd})`,
    viewEntry: (path: string) => `Openen uit het archief: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${what} ${move ? 'verplaatsen' : 'kopiëren'} naar ${target}`,
    archiveDelete: (what: string) => `${what} uit het archief verwijderen`,
    archiveMkdir: (name: string, parent: string) => `Map ${name} maken in ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Kenmerken van ${what}${recursive ? ' en de inhoud ervan' : ''} wijzigen`,
    download: (n: number, target: string) =>
      `${n === 1 ? '1 URL' : `${n} URL’s`} downloaden → ${target}`,
    fetchImage: (target: string) => `Afbeelding uit de browser opslaan → ${target}`,
    metadata: (what: string) => `Metagegevens van ${what} lezen`,
    molePreview: 'Mole: voorvertoning',
    moleClean: 'Mole: opschonen',
    moleInstall: 'Mole installeren (Homebrew)',
    metadataInstall: 'ExifTool installeren (Homebrew)',
  },
};
