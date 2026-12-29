import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'Másolás',
  move: 'Áthelyezés',
  delete: 'Törlés',
  extract: 'Kibontás',
  pack: 'Tömörítés',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Feladatok',
  jobsTitle: 'Feladatok',
  noJobs: 'Nincsenek feladatok.',
  pause: 'Szünet',
  resume: 'Folytatás',
  cancel: 'Megszakítás',
  answer: 'Válasz…',
  clearFinished: 'Befejezettek eltávolítása',
  details: 'Részletek',
  colStatus: 'Állapot',
  colProgress: 'Haladás',
  colBar: 'Kész',
  colAction: 'Feladat',
  colButtons: 'Műveletek',
  detailsOf: (title: string) => `Részletek: ${title}`,
  selectHint: 'Kattintson egy feladatra a részleteiért.',
  close: 'Bezárás',
  errors: (n: number) => `${n} hiba`,
  moreErrors: (n: number) => `… és további ${n}`,
  copyError: 'Kattintson a hiba másolásához',
  errorCopied: 'A hiba a vágólapra másolva',
  conflictTitle: 'A fájl már létezik',
  conflictIntro: 'A célmappában már van ilyen nevű fájl.',
  readOnlyTitle: 'Írásvédett',
  readOnlyIntro: 'Ez az elem írásvédett. Mindenképpen törli?',
  entry: 'Elem',
  source: 'Új',
  target: 'Meglévő',
  overwrite: 'Felülírás',
  skip: 'Kihagyás',
  rename: 'Átnevezés',
  newer: 'Felülírás, ha újabb',
  cancelJob: 'Másolás megszakítása',
  applyToAll: 'Alkalmazás minden további ütközésre',
  newName: 'Új név',
  later: 'Később',
  diskFullHint: 'Szabadítson fel helyet, majd válassza a Folytatás gombot – vagy szakítsa meg.',
  copyTitle: 'Másolás',
  copyMessage: (n: number) => `${n} elem másolása ide:`,
  copyConfirm: 'Másolás',
  nothingToCopy: 'Nincs mit másolni – jelöljön ki elemeket, vagy vigye a kurzort egy elemre.',
  noTarget: 'A másik panel nem mutat mappát.',
  quitTitle: 'Feladatok futnak',
  quitMessage: (n: number) =>
    n === 1
      ? 'Még fut 1 feladat. Megszakítja, és kilép?'
      : `Még fut ${n} feladat. Megszakítja őket, és kilép?`,
  quitConfirm: 'Feladatok megszakítása és kilépés',
  startNow: 'Indítás most',
  startNowTitle: 'Indítja most?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Ez a feladat ugyanazokkal a fájlokkal vagy mappákkal dolgozik, mint egy másik, még be nem fejezett feladat:'
      : `Ez a feladat ugyanazokkal a fájlokkal vagy mappákkal dolgozik, mint ${n} másik, még be nem fejezett feladat:`,
  startNowDetail:
    'Ha egyszerre futnak, akadályozhatják egymást – például egy fájl áthelyezésre kerülhet, miközben még másolódik.',
  startNowConfirm: 'Indítás mindenképpen',
  undo: 'Visszavonás',
  undoLabel: (title: string) => `Visszavonás: ${title}`,
  retry: 'Újrapróbálás',
  retryLabel: (title: string) => `Újrapróbálás: ${title}`,
  retryFailed: 'Sikertelenek újra',
  retryFailedLabel: (title: string) => `A sikertelen elemek újrapróbálása: ${title}`,
  retryRefused: (reason: string) => `A feladatot nem sikerült újrapróbálni: ${reason}`,
  of: (done: string, total: string) => `${done} / ${total}`,
  conflictHint: 'Alt+betű: választás · Esc:',
  conflictKeys: {
    overwrite: ['', 'F', 'elülírás'],
    skip: ['', 'K', 'ihagyás'],
    rename: ['Át', 'n', 'evezés…'],
    newer: ['Felülírás, ', 'h', 'a újabb'],
    deleteAnyway: ['', 'T', 'örlés mindenképpen'],
    cancel: (kind: CancelKind) => [`${CANCEL_VERBS[kind]} `, 'm', 'egszakítása'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} kész · ${skipped} kihagyva · ${failed} sikertelen`,
  left: (time: string) => `hátravan: ${time}`,
  urlOf: (n: number, total: number) => `URL: ${n} / ${total}`,
  processing: 'feldolgozás (ffmpeg)',
  doneCount: (done: number) => `${done} kész`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} kihagyva · ${failed} sikertelen`,
  states: {
    queued: 'Várakozik',
    planning: 'Előkészítés',
    running: 'Fut',
    paused: 'Szünetel',
    waitingForDecision: 'Az Ön válaszára vár',
    done: 'Kész',
    doneWithErrors: 'Kész, hibákkal',
    failed: 'Sikertelen',
    cancelled: 'Megszakítva',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => `${n} elem`,
    folders: (n: number) => `${n} mappa`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Másolás' : 'Áthelyezés'}: ${what} → ${target}${renameTo ? `, új név: ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Áthelyezés a Kukába: ${what}` : `Végleges törlés: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Átnevezés visszavonása: ${what}` : `Átnevezés: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Fájlok csoportosítása, ${transfer === 'copy' ? 'másolás' : 'áthelyezés'}: ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Takarítás – ${where}: ${n} elem ${trash ? 'a Kukába' : 'végleges törlése'}`,
    search: (name: string, where: string) => `Keresés: „${name}”, itt: ${where}`,
    extract: (what: string, target: string) => `Kibontás: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${n} elem innen: ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Tömörítés: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Hivatkozás: ${what} → ${target}${renameTo ? `, új név: ${renameTo}` : ''}`,
    duplicates: (where: string) => `Duplikátumok keresése itt: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${n} duplikátum ${
        action === 'trash'
          ? 'a Kukába'
          : action === 'permanent'
            ? 'végleges törlése'
            : `áthelyezése → ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo} ellenőrzőösszegek: ${what}`,
    verifyChecksums: (file: string) => `Ellenőrzőösszegek ellenőrzése: ${file}`,
    compare: (left: string, right: string) => `Összehasonlítás: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Szinkronizálás: ${left} ↔ ${right} (${n} művelet)`,
    count: (what: string) => `Számlálás: ${what}`,
    dirSize: (path: string) => `Mappaméret: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Lemezhasználat: felmérés újra` : `Lemezhasználat: ${what}`,
    volumeOf: (path: string) => `teljes meghajtó (${path})`,
    simulate: (n: number) => `Tesztfeladat (${n} lépés)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (itt: ${cwd})`,
    viewEntry: (path: string) => `Megnyitás az archívumból: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Áthelyezés' : 'Másolás'} archívumba: ${what} → ${target}`,
    archiveDelete: (what: string) => `Eltávolítás az archívumból: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Új mappa: ${name}, itt: ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Attribútumok módosítása: ${what}${recursive ? ' és a tartalmuk' : ''}`,
    download: (n: number, target: string) => `${n} URL letöltése → ${target}`,
    fetchImage: (target: string) => `Kép mentése a böngészőből → ${target}`,
    metadata: (what: string) => `Metaadatok beolvasása: ${what}`,
    molePreview: 'Mole: előnézet',
    moleClean: 'Mole: takarítás',
    moleInstall: 'Mole telepítése (Homebrew)',
    metadataInstall: 'ExifTool telepítése (Homebrew)',
  },
};
