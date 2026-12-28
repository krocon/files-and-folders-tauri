import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, errors, folders, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopijavimą',
  move: 'perkėlimą',
  delete: 'trynimą',
  extract: 'išskleidimą',
  pack: 'pakavimą',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Užduotys',
  jobsTitle: 'Užduotys',
  noJobs: 'Užduočių nėra.',
  pause: 'Pristabdyti',
  resume: 'Tęsti',
  cancel: 'Atšaukti',
  answer: 'Atsakyti…',
  clearFinished: 'Pašalinti baigtas',
  details: 'Išsamiau',
  colStatus: 'Būsena',
  colProgress: 'Eiga',
  colBar: 'Atlikta',
  colAction: 'Užduotis',
  colButtons: 'Veiksmai',
  detailsOf: (title: string) => `Išsamiau: ${title}`,
  selectHint: 'Spustelėkite užduotį, kad pamatytumėte išsamią informaciją.',
  close: 'Uždaryti',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… ir dar ${n}`,
  copyError: 'Spustelėkite, kad nukopijuotumėte klaidą',
  errorCopied: 'Klaida nukopijuota į iškarpinę',
  conflictTitle: 'Failas jau yra',
  conflictIntro: 'Paskirties aplanke jau yra failas tokiu pavadinimu.',
  readOnlyTitle: 'Apsaugota nuo rašymo',
  readOnlyIntro: 'Šis elementas apsaugotas nuo rašymo. Vis tiek ištrinti?',
  entry: 'Elementas',
  source: 'Naujas',
  target: 'Esamas',
  overwrite: 'Perrašyti',
  skip: 'Praleisti',
  rename: 'Pervadinti',
  newer: 'Perrašyti, jei naujesnis',
  cancelJob: 'Atšaukti kopijavimą',
  applyToAll: 'Taikyti visiems tolesniems konfliktams',
  newName: 'Naujas pavadinimas',
  later: 'Vėliau',
  diskFullHint: 'Atlaisvinkite vietos ir pasirinkite „Tęsti“ – arba atšaukite.',
  copyTitle: 'Kopijuoti',
  copyMessage: (n: number) => `Kopijuoti ${entriesAcc(n)} į`,
  copyConfirm: 'Kopijuoti',
  nothingToCopy: 'Nėra ko kopijuoti – pažymėkite elementų arba pastatykite žymeklį ant elemento.',
  noTarget: 'Kitame skydelyje nerodomas joks aplankas.',
  quitTitle: 'Vykdomos užduotys',
  quitMessage: (n: number) =>
    n === 1
      ? 'Tebevykdoma 1 užduotis. Atšaukti ją ir baigti darbą?'
      : `Tebevykdoma ${n} ${form(n, { one: 'užduotis', few: 'užduotys', other: 'užduočių' })}. Atšaukti jas ir baigti darbą?`,
  quitConfirm: 'Atšaukti užduotis ir baigti darbą',
  startNow: 'Pradėti dabar',
  startNowTitle: 'Pradėti dabar?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Ši užduotis naudoja tuos pačius failus arba aplankus kaip ir kita nebaigta užduotis:'
      : `Ši užduotis naudoja tuos pačius failus arba aplankus kaip ir ${n} ${form(n, {
          one: 'kita nebaigta užduotis',
          few: 'kitos nebaigtos užduotys',
          other: 'kitų nebaigtų užduočių',
        })}:`,
  startNowDetail:
    'Vienu metu vykdomos užduotys gali trukdyti viena kitai – pavyzdžiui, failas gali būti perkeltas tuo metu, kai jis kopijuojamas.',
  startNowConfirm: 'Vis tiek pradėti',
  undo: 'Anuliuoti',
  undoLabel: (title: string) => `Anuliuoti: ${title}`,
  retry: 'Kartoti',
  retryLabel: (title: string) => `Kartoti: ${title}`,
  retryFailed: 'Kartoti nepavykusius',
  retryFailedLabel: (title: string) => `Kartoti nepavykusius elementus: ${title}`,
  retryRefused: (reason: string) => `Užduoties pakartoti nepavyko: ${reason}`,
  of: (done: string, total: string) => `${done} iš ${total}`,
  conflictHint: 'Alt+raidė – pasirinkti · Esc:',
  conflictKeys: {
    overwrite: ['', 'P', 'errašyti'],
    skip: ['Pra', 'l', 'eisti'],
    rename: ['Per', 'v', 'adinti…'],
    newer: ['Perrašyti, jei ', 'n', 'aujesnis'],
    deleteAnyway: ['Vis tiek ', 'i', 'štrinti'],
    cancel: (kind: CancelKind) => ['', 'A', `tšaukti ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `atlikta: ${done} · praleista: ${skipped} · nepavyko: ${failed}`,
  left: (time: string) => `liko ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} iš ${total}`,
  processing: 'apdorojama (ffmpeg)',
  doneCount: (done: number) => `atlikta: ${done}`,
  skippedFailed: (skipped: number, failed: number) => `praleista: ${skipped} · nepavyko: ${failed}`,
  states: {
    queued: 'Laukia',
    planning: 'Ruošiama',
    running: 'Vykdoma',
    paused: 'Pristabdyta',
    waitingForDecision: 'Laukia jūsų atsakymo',
    done: 'Baigta',
    doneWithErrors: 'Baigta su klaidomis',
    failed: 'Nepavyko',
    cancelled: 'Atšaukta',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopijuoti' : 'Perkelti'}: ${what} → ${target}${renameTo ? ` kaip ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Perkelti į šiukšlinę: ${what}` : `Ištrinti visam laikui: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Anuliuoti pervadinimą: ${what}` : `Pervadinti: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupuoti failus (${transfer === 'copy' ? 'kopijuoti' : 'perkelti'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Sutvarkyti ${where}: ${entries(n)} ${trash ? 'į šiukšlinę' : 'visam laikui'}`,
    search: (name: string, where: string) => `Ieškoti „${name}“, vieta: ${where}`,
    extract: (what: string, target: string) => `Išskleisti: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} iš ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Supakuoti: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Sukurti nuorodą: ${what} → ${target}${renameTo ? ` kaip ${renameTo}` : ''}`,
    duplicates: (where: string) => `Ieškoti dublikatų: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = `${n} ${form(n, { one: 'dublikatą', few: 'dublikatus', other: 'dublikatų' })}`;
      return action === 'trash'
        ? `Perkelti ${what} į šiukšlinę`
        : action === 'permanent'
          ? `Ištrinti ${what} visam laikui`
          : `Perkelti ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `${algo} kontrolinės sumos: ${what}`,
    verifyChecksums: (file: string) => `Tikrinti kontrolines sumas: ${file}`,
    compare: (left: string, right: string) => `Palyginti ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sinchronizuoti ${left} ↔ ${right} (${n} ${form(n, { one: 'operacija', few: 'operacijos', other: 'operacijų' })})`,
    count: (what: string) => `Suskaičiuoti: ${what}`,
    dirSize: (path: string) => `Aplanko dydis: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Disko naudojimas: skenuoti dar kartą` : `Disko naudojimas: ${what}`,
    volumeOf: (path: string) => `diskas, kuriame yra ${path}`,
    simulate: (n: number) =>
      `Bandomoji užduotis (${n} ${form(n, { one: 'žingsnis', few: 'žingsniai', other: 'žingsnių' })})`,
    shell: (command: string, cwd: string) => `Apvalkalas: ${command} (vieta: ${cwd})`,
    viewEntry: (path: string) => `Atidaryti iš archyvo: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Perkelti' : 'Kopijuoti'} į archyvą: ${what} → ${target}`,
    archiveDelete: (what: string) => `Pašalinti iš archyvo: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Sukurti aplanką ${name}, vieta: ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Keisti atributus: ${what}${recursive ? ' (su turiniu)' : ''}`,
    download: (n: number, target: string) => `Atsisiųsti ${n} URL → ${target}`,
    fetchImage: (target: string) => `Įrašyti paveikslėlį iš naršyklės → ${target}`,
    metadata: (what: string) => `Skaityti metaduomenis: ${what}`,
    molePreview: 'Mole: peržiūra',
    moleClean: 'Mole: valymas',
    moleInstall: 'Įdiegti Mole (Homebrew)',
    metadataInstall: 'Įdiegti ExifTool (Homebrew)',
  },
};
