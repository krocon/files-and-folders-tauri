import type { SeriesTarget } from '../../features/seriesgroup/series-engine';
import type { SG_EN } from '../../features/seriesgroup/series-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, files, folders } from './words';

const episodes = (n: number) => count(n, 'jakso', 'jaksoa');
const seasons = (n: number) => count(n, 'kausi', 'kautta');

export const seriesgroup: PartialTranslation<typeof SG_EN> = {
  title: (n: number, s: number) => `Ryhmittele sarjat kausittain – ${episodes(n)}, ${seasons(s)}`,
  titleScanning: 'Ryhmittele sarjat kausittain',
  template: 'Kansion nimi',
  custom: 'Oma malli…',
  customTemplate: 'Malli ({n} = 1, {nn} = 01)',
  target: 'Kohdekansio',
  targets: {
    other: 'Toisen paneelin kansio',
    source: 'Sarjan oma kansio',
    otherSeries: 'Toinen paneeli + sarjan mukaan nimetty kansio',
  } satisfies Record<SeriesTarget, string>,
  blockedMixed:
    'Useat sarjat sekoittuisivat samoihin kausikansioihin – valitse ”Toinen paneeli + sarjan mukaan nimetty kansio” tai ”Sarjan oma kansio”.',
  blockedSeriesName: (name: string, why: string) => `”${name}” ei kelpaa kansion nimeksi: ${why}`,
  seriesCount: (n: number) => count(n, 'sarjakansio', 'sarjakansiota'),
  noOtherPanel: '(toisessa paneelissa ei ole kansiota)',
  subtitles: 'Tekstitykset mukaan',
  showIgnored: 'Näytä ohitetut tiedostot',
  videos: 'Videot',
  junk: 'Oheistiedostot (ohitetaan)',
  junkDirs: 'Kansiot',
  cleanup: 'Siivoa julkaisukansiot siirron jälkeen (roskakoriin, esikatselun kanssa)',
  preview: 'Esikatselu',
  scanning: 'Kerätään tiedostoja …',
  colNr: 'Nro',
  colSource: 'Lähde',
  colSeason: 'Kausi',
  colEpisode: 'Jakso',
  colTarget: 'Kohde',
  colInfo: 'Tiedot',
  infoOk: 'OK',
  infoSubtitle: 'tekstitys',
  infoInPlace: 'on jo kausikansiossaan',
  infoCopied: (folder: string) => `on jo kansiossa ${folder}`,
  infoUnrecognized: 'kautta/jaksoa ei löytynyt',
  infoJunkDir: (name: string) => `kansiossa ${name}`,
  infoJunk: 'oheistiedosto',
  infoNotVideo: 'ei video',
  infoDuplicate: 'jakso kahdesti',
  infoInvalid: (why: string) => `virheellinen kansion nimi: ${why}`,
  templateInvalid: 'Mallissa täytyy olla {n} tai {nn}.',
  summary: (perSeason: string, ok: number, ignored: number, other: number) =>
    `${perSeason}${perSeason ? ' — ' : ''}ryhmitellään ${ok}, ohitetaan ${ignored}, muita ${other}`,
  hintGaps: (list: string) => `Puuttuvat jaksot: ${list}`,
  hintSeries: (names: string) => `Tässä kansiossa on useita sarjoja: ${names}`,
  hintDuplicates: (n: number) => `${episodes(n)} löytyi kahdesti (kaikki otetaan mukaan)`,
  hintTruncated: 'Kaikkea ei luettu (liian monta tiedostoa tai kansiota).',
  hintUnreadable: (n: number) => `${folders(n)} ei luettavissa.`,
  cancel: 'Peruuta',
  copy: 'Kopioi',
  move: 'Siirrä',
  noFolder: 'Tässä paneelissa ei ole paikallista kansiota',
  failed: (msg: string) => `Sarjojen ryhmittely epäonnistui: ${msg}`,
  withErrors: (n: number) => `Sarjat ryhmitelty – epäonnistui: ${files(n)}`,
  done: (n: number) => `Sarjat ryhmitelty: ${files(n)}`,
};
