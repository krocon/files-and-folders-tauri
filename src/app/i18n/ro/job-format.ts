import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, errors, folders, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'copierea',
  move: 'mutarea',
  delete: 'ștergerea',
  extract: 'extragerea',
  pack: 'arhivarea',
};

const done = (n: number) => `${n} ${form(n, { one: 'finalizat', other: 'finalizate' })}`;
const skipped = (n: number) => `${n} ${form(n, { one: 'omis', other: 'omise' })}`;
const failed = (n: number) => `${n} ${form(n, { one: 'eșuat', other: 'eșuate' })}`;

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Activități',
  jobsTitle: 'Activități',
  noJobs: 'Nicio activitate.',
  pause: 'Pauză',
  resume: 'Reia',
  cancel: 'Anulează',
  answer: 'Răspunde…',
  clearFinished: 'Elimină activitățile încheiate',
  details: 'Detalii',
  colStatus: 'Stare',
  colProgress: 'Progres',
  colBar: 'Efectuat',
  colAction: 'Activitate',
  colButtons: 'Acțiuni',
  detailsOf: (title: string) => `Detalii: ${title}`,
  selectHint: 'Faceți clic pe o activitate pentru a-i vedea detaliile.',
  close: 'Închide',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… și încă ${n}`,
  copyError: 'Faceți clic pentru a copia eroarea',
  errorCopied: 'Eroarea a fost copiată în clipboard',
  conflictTitle: 'Fișierul există deja',
  conflictIntro: 'Dosarul de destinație conține deja un fișier cu acest nume.',
  readOnlyTitle: 'Protejat la scriere',
  readOnlyIntro: 'Acest element este protejat la scriere. Îl ștergeți oricum?',
  entry: 'Element',
  source: 'Nou',
  target: 'Existent',
  overwrite: 'Suprascrie',
  skip: 'Omite',
  rename: 'Redenumește',
  newer: 'Suprascrie dacă este mai nou',
  cancelJob: 'Anulează copierea',
  applyToAll: 'Aplică la toate conflictele următoare',
  newName: 'Nume nou',
  later: 'Mai târziu',
  diskFullHint: 'Eliberați spațiu, apoi alegeți „Reia” – sau anulați.',
  copyTitle: 'Copiază',
  copyMessage: (n: number) => `Copiază ${entries(n)} în`,
  copyConfirm: 'Copiază',
  nothingToCopy: 'Nimic de copiat – selectați elemente sau puneți cursorul pe unul.',
  noTarget: 'Celălalt panou nu afișează niciun dosar.',
  quitTitle: 'Există activități în curs',
  quitMessage: (n: number) =>
    n === 1
      ? '1 activitate este încă în curs. O anulați și ieșiți?'
      : `${counted('activitate', 'activități')(n)} sunt încă în curs. Le anulați și ieșiți?`,
  quitConfirm: 'Anulează activitățile și ieși',
  startNow: 'Pornește acum',
  startNowTitle: 'Porniți acum?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Această activitate lucrează cu aceleași fișiere sau dosare ca o altă activitate neterminată:'
      : `Această activitate lucrează cu aceleași fișiere sau dosare ca alte ${counted('activitate neterminată', 'activități neterminate')(n)}:`,
  startNowDetail:
    'Dacă rulează în același timp, se pot încurca reciproc – de exemplu, un fișier ar putea fi mutat în timp ce este copiat.',
  startNowConfirm: 'Pornește oricum',
  undo: 'Desfă',
  undoLabel: (title: string) => `Desfă: ${title}`,
  retry: 'Reîncearcă',
  retryLabel: (title: string) => `Reîncearcă: ${title}`,
  retryFailed: 'Reîncearcă elementele eșuate',
  retryFailedLabel: (title: string) => `Reîncearcă elementele eșuate: ${title}`,
  retryRefused: (reason: string) => `Activitatea nu a putut fi reîncercată: ${reason}`,
  of: (d: string, total: string) => `${d} din ${total}`,
  conflictHint: 'Alt+literă alege · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'S', 'uprascrie'],
    skip: ['', 'O', 'mite'],
    rename: ['', 'R', 'edenumește…'],
    newer: ['Suprascrie dacă este mai ', 'n', 'ou'],
    deleteAnyway: ['Ș', 't', 'erge oricum'],
    cancel: (kind: CancelKind) => ['', 'A', `nulează ${CANCEL_NOUNS[kind]}`],
  },
  summary: (d: number, s: number, f: number) => `${done(d)} · ${skipped(s)} · ${failed(f)}`,
  left: (time: string) => `încă ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} din ${total}`,
  processing: 'se procesează (ffmpeg)',
  doneCount: (d: number) => done(d),
  skippedFailed: (s: number, f: number) => `${skipped(s)} · ${failed(f)}`,
  states: {
    queued: 'În așteptare',
    planning: 'Se pregătește',
    running: 'În curs',
    paused: 'În pauză',
    waitingForDecision: 'Așteaptă răspunsul dvs.',
    done: 'Finalizată',
    doneWithErrors: 'Finalizată cu erori',
    failed: 'Eșuată',
    cancelled: 'Anulată',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copiază' : 'Mută'} ${what} → ${target}${renameTo ? ` ca ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Mută ${what} în coșul de gunoi` : `Șterge definitiv ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Desfă redenumirea: ${what}` : `Redenumește ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupează fișierele: ${transfer === 'copy' ? 'copiază' : 'mută'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Curăță ${where}: ${trash ? `mută ${entries(n)} în coșul de gunoi` : `șterge definitiv ${entries(n)}`}`,
    search: (name: string, where: string) => `Caută „${name}” în ${where}`,
    extract: (what: string, target: string) => `Extrage ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} din ${archive}`,
    pack: (what: string, target: string, name: string) => `Arhivează ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Creează legătură la ${what} → ${target}${renameTo ? ` ca ${renameTo}` : ''}`,
    duplicates: (where: string) => `Caută duplicate în ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = counted('duplicat', 'duplicate')(n);
      return action === 'trash'
        ? `Mută ${what} în coșul de gunoi`
        : action === 'permanent'
          ? `Șterge definitiv ${what}`
          : `Mută ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Sume de control ${algo} pentru ${what}`,
    verifyChecksums: (file: string) => `Verifică sumele de control din ${file}`,
    compare: (left: string, right: string) => `Compară ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sincronizează ${left} ↔ ${right} (${counted('operație', 'operații')(n)})`,
    count: (what: string) => `Numără ${what}`,
    dirSize: (path: string) => `Dimensiunea dosarului ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Utilizarea discului: scanează din nou` : `Utilizarea discului: ${what}`,
    volumeOf: (path: string) => `unitatea care conține ${path}`,
    simulate: (n: number) => `Activitate de test (${counted('pas', 'pași')(n)})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (în ${cwd})`,
    viewEntry: (path: string) => `Deschide din arhivă: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Mută' : 'Copiază'} ${what} în ${target}`,
    archiveDelete: (what: string) => `Elimină ${what} din arhivă`,
    archiveMkdir: (name: string, parent: string) => `Creează dosarul ${name} în ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Modifică atributele: ${what}${recursive ? ', inclusiv conținutul' : ''}`,
    download: (n: number, target: string) => `Descarcă ${counted('URL', 'URL-uri')(n)} → ${target}`,
    fetchImage: (target: string) => `Salvează imaginea din browser → ${target}`,
    metadata: (what: string) => `Citește metadatele: ${what}`,
    molePreview: 'Mole: previzualizare',
    moleClean: 'Mole: curățare',
    moleInstall: 'Instalează Mole (Homebrew)',
    metadataInstall: 'Instalează ExifTool (Homebrew)',
  },
};
