import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries, files, folders } from './words';

const extras = (n: number) => count(n, 'oheistiedosto', 'oheistiedostoa');

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Siivoa kansiot – ${where}`,
  folders,
  foldersIn: (n: number, where: string) => `${folders(n)} – ${where}`,
  profile: 'Profiili',
  profiles: {
    empty: 'Vain tyhjät kansiot',
    release: 'Julkaisujen jäänteet',
    custom: 'Mukautettu',
  },
  profileHelp: {
    empty: 'Kansiot, joissa ei ole mitään – tai vain .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Kansio, jossa on enää vain julkaisun jäänteitä (.nfo, .sfv, näytteet …), poistetaan kokonaan. Kaikki muu on sisältöä ja säilyy.',
    custom: 'Omat nimet ja kaavat.',
  },
  rules: 'Säännöt',
  extras: (names: string) => `Oheistiedostot: ${names}`,
  samples: (shapes: string, endings: string) => `Näytteet: ${shapes} – vain videot (${endings})`,
  loosened: 'oletuksia väljempi',
  junkMax: 'Kaavaan sopivat oheistiedostot enintään (MiB)',
  sampleMax: 'Näytteet enintään (MiB)',
  junkDirs:
    'Myös kansiot, joissa on vain oheistiedostoja, sisällön vieressä (Sample/ elokuvan vieressä)',
  emptyDirs: 'Poista tyhjät kansiot',
  junk: 'Tulkitse tyhjiksi kansiot, joissa on vain',
  junkField: 'Roskatiedostojen nimet tai kaavat, kuten *.nfo (erottimena ;)',
  patterns: 'Poista tiedostot, joiden nimi vastaa kaavaa',
  patternsField: 'Tiedostonimien kaavat (* ja ?, erottimena ;)',
  listLabel: 'Kansiot',
  colFolder: 'Kansio',
  colVerdict: 'Arvio',
  colRemoves: 'Poistetaan',
  colKeeps: 'Säilyy',
  verdict: {
    residue: 'jäänne',
    partial: 'osittain',
    keep: 'säilyy',
  },
  counts: (d: number, f: number, size: string) => `${folders(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `näyte suurempi kuin ${limit}` : `${n} näytettä suurempia kuin ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1
      ? `1 oheistiedosto suurempi kuin ${limit}`
      : `${n} oheistiedostoa suurempia kuin ${limit}`,
  hiddenFiles: (n: number) => count(n, 'piilotettu kohde', 'piilotettua kohdetta'),
  links: (n: number) => count(n, 'linkki', 'linkkiä'),
  blocked: (n: number) =>
    n === 1 ? '1 kohde, jota ei voi tarkistaa' : `${n} kohdetta, joita ei voi tarkistaa`,
  junkKept: (n: number) => `${extras(n)} jää sisällön viereen`,
  onlyExtras: (n: number) => `vain ${extras(n)}`,
  danger: {
    root: 'aseman tai taltion juurta ei koskaan poisteta',
    home: 'kotikansiotasi ei koskaan poisteta',
    system: 'järjestelmäkansiota ei koskaan poisteta',
  },
  linkedRoot: 'löytyi linkin kautta – ei koskaan poisteta kokonaan',
  ownFolder: 'paneelin oma kansio säilyy',
  incomplete: 'ei tutkittu kokonaan',
  empty: 'tyhjä',
  details: (name: string) => `Tiedot – ${name}`,
  detailsNone: 'Tiedot',
  colWhat: 'Mitä',
  colEntry: 'Kohde',
  colInfo: 'Syy',
  goes: 'poistetaan',
  stays: 'säilyy',
  wholeFolder: '(kansio itse)',
  kindDir: 'kansio',
  kindFile: 'tiedosto',
  emptyDir: 'tyhjä kansio',
  matchesPattern: 'vastaa poistokaavaa',
  junkInside: (n: number, size: string) =>
    n === 1 ? `sisältää 1 oheistiedoston (${size})` : `sisältää ${n} oheistiedostoa (${size})`,
  keepReason: {
    content: 'sisältöä',
    tooLarge: (limit: string) => `oheistiedosto suurempi kuin ${limit}`,
    sampleTooLarge: (limit: string) => `näyte suurempi kuin ${limit}`,
    hidden: 'piilotettu – ei koskaan kosketa',
    link: 'linkki – ei koskaan seurata',
    unreadable: 'ei luettavissa',
    otherFs: 'toinen tiedostojärjestelmä',
    special: 'erikoistiedosto',
    package: 'paketti – ei koskaan avata',
  },
  moreKept: (n: number) => `… ja vielä ${entries(n)}`,
  keysHelp: 'Välilyönti valitsee kansion tai poistaa valinnan · ↑ ↓ liikkuu · Enter siivoaa',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', valittu' : ''}`,
  scanning: 'Etsitään…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${folders(roots)} siivotaan · ${folders(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    `${count(n, 'valittu tiedosto', 'valittua tiedostoa')} jätetään huomiotta`,
  unreadable: (n: number) => `${folders(n)} ei luettavissa`,
  truncated: 'Haku pysähtyi rajaansa – valitse loppuja varten pienempi kansio',
  nothing: 'Ei mitään poistettavaa',
  noneSelected: 'Kansiota ei ole valittu',
  tryRelease:
    'Kansiot eivät ole tyhjiä. Jos niissä on vain jäänteitä, kuten .nfo-tiedostoja tai näytteitä, kokeile profiilia ”Julkaisujen jäänteet”.',
  tryReleaseButton: 'Julkaisujen jäänteet',
  mode: 'Poistotapa',
  trash: 'roskakoriin',
  permanent: 'pysyvästi',
  cancel: 'Peruuta',
  delete: 'Siivoa',
  deletePermanent: 'Poista pysyvästi',
  noFolder: 'Tässä paneelissa ei ole kansiota',
  failed: (msg: string) => `Siivous epäonnistui: ${msg}`,
  withErrors: (n: number) => `Siivous valmis – paikalleen jäi ${entries(n)}`,
  doneTrash: (n: number, size: string) => `Siivottu ${entries(n)} – ${size} siirretty roskakoriin`,
  donePermanent: (n: number, size: string) => `Siivottu ${entries(n)} – ${size} vapautettu`,
};
