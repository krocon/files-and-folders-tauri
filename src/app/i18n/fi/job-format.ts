import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries, errors, folders, word } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiointi',
  move: 'siirto',
  delete: 'poisto',
  extract: 'purkaminen',
  pack: 'pakkaaminen',
};

const done = (n: number) => count(n, 'valmis', 'valmista');
const skippedFailed = (skipped: number, failed: number) =>
  `${count(skipped, 'ohitettu', 'ohitettua')} · ${count(failed, 'epäonnistunut', 'epäonnistunutta')}`;

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tehtävät',
  jobsTitle: 'Tehtävät',
  noJobs: 'Ei tehtäviä.',
  pause: 'Keskeytä',
  resume: 'Jatka',
  cancel: 'Peruuta',
  answer: 'Vastaa…',
  clearFinished: 'Poista valmiit luettelosta',
  details: 'Tiedot',
  colStatus: 'Tila',
  colProgress: 'Edistyminen',
  colBar: 'Valmiina',
  colAction: 'Tehtävä',
  colButtons: 'Toiminnot',
  detailsOf: (title: string) => `Tiedot: ${title}`,
  selectHint: 'Napsauta tehtävää, niin näet sen tiedot.',
  close: 'Sulje',
  errors,
  moreErrors: (n: number) => `… ja ${n} muuta`,
  copyError: 'Kopioi virhe napsauttamalla',
  errorCopied: 'Virhe kopioitu leikepöydälle',
  conflictTitle: 'Tiedosto on jo olemassa',
  conflictIntro: 'Kohdekansiossa on jo tiedosto, jolla on tämä nimi.',
  readOnlyTitle: 'Kirjoitussuojattu',
  readOnlyIntro: 'Tämä kohde on kirjoitussuojattu. Poistetaanko se silti?',
  entry: 'Kohde',
  source: 'Uusi',
  target: 'Olemassa oleva',
  overwrite: 'Korvaa',
  skip: 'Ohita',
  rename: 'Nimeä uudelleen',
  newer: 'Korvaa, jos uudempi',
  cancelJob: 'Peruuta kopiointi',
  applyToAll: 'Käytä kaikkiin seuraaviin ristiriitoihin',
  newName: 'Uusi nimi',
  later: 'Myöhemmin',
  diskFullHint: 'Vapauta tilaa ja valitse sitten Jatka – tai peruuta.',
  copyTitle: 'Kopioi',
  copyMessage: (n: number) => `Kopioi ${entries(n)} kansioon`,
  copyConfirm: 'Kopioi',
  nothingToCopy: 'Ei mitään kopioitavaa – valitse kohteita tai siirrä kohdistin kohteeseen.',
  noTarget: 'Toisessa paneelissa ei ole kansiota.',
  quitTitle: 'Tehtäviä on käynnissä',
  quitMessage: (n: number) =>
    n === 1
      ? '1 tehtävä on vielä käynnissä. Perutaanko se ja lopetetaan sovellus?'
      : `${n} tehtävää on vielä käynnissä. Perutaanko ne ja lopetetaan sovellus?`,
  quitConfirm: 'Peruuta tehtävät ja lopeta',
  startNow: 'Aloita nyt',
  startNowTitle: 'Aloitetaanko nyt?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Tämä tehtävä käsittelee samoja tiedostoja tai kansioita kuin toinen keskeneräinen tehtävä:'
      : `Tämä tehtävä käsittelee samoja tiedostoja tai kansioita kuin ${n} muuta keskeneräistä tehtävää:`,
  startNowDetail:
    'Samaan aikaan käynnissä olevat tehtävät voivat häiritä toisiaan – esimerkiksi tiedosto saatetaan siirtää, kun sitä vielä kopioidaan.',
  startNowConfirm: 'Aloita silti',
  undo: 'Kumoa',
  undoLabel: (title: string) => `Kumoa: ${title}`,
  retry: 'Yritä uudelleen',
  retryLabel: (title: string) => `Yritä uudelleen: ${title}`,
  retryFailed: 'Yritä epäonnistuneita uudelleen',
  retryFailedLabel: (title: string) => `Yritä epäonnistuneita kohteita uudelleen: ${title}`,
  retryRefused: (reason: string) => `Tehtävää ei voitu yrittää uudelleen: ${reason}`,
  of: (d: string, total: string) => `${d} / ${total}`,
  conflictHint: 'Alt+kirjain valitsee · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'K', 'orvaa'],
    skip: ['', 'O', 'hita'],
    rename: ['', 'N', 'imeä uudelleen…'],
    newer: ['Korvaa, jos ', 'u', 'udempi'],
    deleteAnyway: ['', 'P', 'oista silti'],
    cancel: (kind: CancelKind) => ['Pe', 'r', `uuta ${CANCEL_NOUNS[kind]}`],
  },
  summary: (d: number, skipped: number, failed: number) =>
    `${done(d)} · ${skippedFailed(skipped, failed)}`,
  left: (time: string) => `${time} jäljellä`,
  urlOf: (n: number, total: number) => `URL ${n}/${total}`,
  processing: 'käsitellään (ffmpeg)',
  doneCount: done,
  skippedFailed,
  states: {
    queued: 'Odottaa',
    planning: 'Valmistellaan',
    running: 'Käynnissä',
    paused: 'Keskeytetty',
    waitingForDecision: 'Odottaa vastaustasi',
    done: 'Valmis',
    doneWithErrors: 'Valmis, virheitä',
    failed: 'Epäonnistui',
    cancelled: 'Peruutettu',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopioi' : 'Siirrä'} ${what} → ${target}${renameTo ? ` nimellä ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Siirrä ${what} roskakoriin` : `Poista ${what} pysyvästi`,
    rename: (what: string, undo: boolean) =>
      undo ? `Kumoa uudelleennimeäminen: ${what}` : `Nimeä uudelleen: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Ryhmittele tiedostot: ${transfer === 'copy' ? 'Kopioi' : 'Siirrä'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Siivoa ${where}: ${entries(n)} ${trash ? 'roskakoriin' : 'pois pysyvästi'}`,
    search: (name: string, where: string) => `Etsi ”${name}”: ${where}`,
    extract: (what: string, target: string) => `Pura ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} arkistosta ${archive}`,
    pack: (what: string, target: string, name: string) => `Pakkaa ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Luo linkki: ${what} → ${target}${renameTo ? ` nimellä ${renameTo}` : ''}`,
    duplicates: (where: string) => `Etsi kaksoiskappaleet: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = count(n, 'kaksoiskappale', 'kaksoiskappaletta');
      return action === 'trash'
        ? `Siirrä ${what} roskakoriin`
        : action === 'permanent'
          ? `Poista ${what} pysyvästi`
          : `Siirrä ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `${algo}-tarkistussummat: ${what}`,
    verifyChecksums: (file: string) => `Tarkista tarkistussummat: ${file}`,
    compare: (left: string, right: string) => `Vertaa ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synkronoi ${left} ↔ ${right} (${count(n, 'toimenpide', 'toimenpidettä')})`,
    count: (what: string) => `Laske: ${what}`,
    dirSize: (path: string) => `Kansion koko: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Levynkäyttö: skannaa uudelleen` : `Levynkäyttö: ${what}`,
    volumeOf: (path: string) => `asema, jolla on ${path}`,
    simulate: (n: number) => `Testitehtävä (${n} ${word(n, 'vaihe', 'vaihetta')})`,
    shell: (command: string, cwd: string) => `Komentorivi: ${command} (kansiossa ${cwd})`,
    viewEntry: (path: string) => `Avaa arkistosta: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Siirrä' : 'Kopioi'} ${what} arkistoon ${target}`,
    archiveDelete: (what: string) => `Poista ${what} arkistosta`,
    archiveMkdir: (name: string, parent: string) => `Luo kansio ${name}, sijainti ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Muuta määritteitä: ${what}${recursive ? ' sisältöineen' : ''}`,
    download: (n: number, target: string) =>
      `Lataa ${count(n, 'URL-osoite', 'URL-osoitetta')} → ${target}`,
    fetchImage: (target: string) => `Tallenna kuva selaimesta → ${target}`,
    metadata: (what: string) => `Lue metatiedot: ${what}`,
    molePreview: 'Mole: esikatselu',
    moleClean: 'Mole: siivous',
    moleInstall: 'Asenna Mole (Homebrew)',
    metadataInstall: 'Asenna ExifTool (Homebrew)',
  },
};
