import { formatCount } from '../../shared/format';
import { DUP_TEXTS, type DUP_EN } from '../../features/duplicates/duplicates-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, folders, grouped } from './words';

const groups = (n: number) => grouped(n, 'ryhmä', 'ryhmää');
const files = (n: number) => grouped(n, 'tiedosto', 'tiedostoa');
const copies = (n: number) => grouped(n, 'kopio', 'kopiota');

export const duplicates: PartialTranslation<typeof DUP_EN> = {
  title: 'Etsi kaksoiskappaleet',
  searchIn: 'Etsi kansiosta',
  markedFolders: (n: number) => count(n, 'valittu kansio', 'valittua kansiota'),
  folders,
  compare: 'Samaksi katsotaan',
  compareContent: 'sama sisältö (koko, sitten SHA-256)',
  compareSize: 'vain sama koko (nopea, pelkkä vihje)',
  sameName: 'ja sama nimi',
  minSize: 'Ohita tiedostot, joiden koko on alle',
  hidden: 'Piilotetut kohteet',
  excludes: 'Jätä pois',
  maxFiles: 'Vertailtavia tiedostoja enintään',
  find: 'Etsi',
  cancel: 'Peruuta',
  invalidNumber: 'Anna luku.',
  tooLarge: (max: number) => `Enintään ${formatCount(max)}.`,
  noFolder: 'Ei ole kansiota, josta etsiä.',
  // result tab
  header: 'Kaksoiskappaleet',
  summary: (g: number, f: number, redundant: string) =>
    `${groups(g)}, ${files(f)}, ylimääräistä ${redundant}`,
  scanning: (f: number) => `skannataan… ${files(f)}`,
  hashing: (done: string, total: string) => `vertaillaan sisältöjä… ${done} / ${total}`,
  keep: 'Säilytä:',
  keepNewest: 'uusin',
  keepOldest: 'vanhin',
  keepFirst: 'ensimmäinen',
  keepTitle:
    'Valitsee kunkin ryhmän kaikki tiedostot yhtä lukuun ottamatta – poista valitut painamalla F8 (roskakori)',
  groupColumn: 'Ryhmä',
  sizeOnlyHeader: 'vain sama koko – sisältöjä ei verrattu, ei säilytysehdotuksia',
  sizeOnlyDelete:
    'Näillä tiedostoilla on vain sama koko – niiden sisältöjä ei verrattu, ja ne voivat hyvinkin erota.',
  wholeGroups: (n: number) =>
    n === 1
      ? '1 kaksoiskappaleryhmästä on valittu kaikki tiedostot – siitä ei jäisi yhtään kopiota.'
      : `${n} kaksoiskappaleryhmästä on valittu kaikki tiedostot – niistä ei jäisi yhtään kopiota.`,
  // design 042: modes, filter, rules
  mode: 'Etsi',
  modeExact: 'täsmälleen samat (sama sisältö)',
  modeImages: 'samankaltaiset kuvat',
  modeComics: 'samankaltaiset sarjakuvat (.cbz, .cbr, .cb7)',
  names: 'Tiedostonimien kaavat',
  namesHint: 'esim. *.jpg;*.png – tyhjä = kaikki',
  paranoid: 'vertaa lisäksi tavu tavulta (hitaampi)',
  similarity: 'Samankaltaisuus',
  strict: 'tiukka',
  loose: 'väljä',
  thresholdValue: (n: number) => `erota saa ${n} bittiä 64:stä`,
  formats: 'JPEG, PNG, GIF, WebP, BMP, TIFF – HEIC- ja AVIF-kuvia ei tueta',
  ruleSet: 'Valitse sitten säännöillä',
  ruleSetHint: 'vain valitsee – mitään ei poisteta ennen vahvistustasi',
  noRules: 'ei sääntöjä (älä valitse mitään)',
  builtIn: {
    copyNamesThenOldest: 'Kopioiksi nimetyt pois, muuten säilytä vanhin',
    oldest: 'Säilytä vanhin',
    newest: 'Säilytä uusin',
    shortestPath: 'Säilytä lyhin polku',
    resolution: 'Säilytä suurin tarkkuus, sitten suurin tiedosto',
  } as Record<string, string>,
  // result tab
  modeLabel: (mode: string) =>
    mode === 'similarImages'
      ? 'samankaltaiset kuvat'
      : mode === 'comics'
        ? 'samankaltaiset sarjakuvat'
        : 'täsmälleen samat',
  toDelete: (f: number, bytes: string) =>
    f === 0 ? 'mitään ei ole valittu' : `poista ${files(f)}, vapautuu ${bytes}`,
  undecided: (n: number) => `${groups(n)} ratkaisematta`,
  withoutKeep: (n: number) => `${groups(n)} ilman säilytettävää tiedostoa`,
  imaging: (done: number, total: number) =>
    `luetaan kuvia… ${formatCount(done)} / ${formatCount(total)}`,
  unsupported: (n: number) => `${formatCount(n)} HEIC/AVIF ohitettu`,
  apply: 'Käytä',
  applyTitle: 'Valitse kopiot valittujen sääntöjen mukaan (korvaa nykyiset valinnat)',
  rulesButton: 'Säännöt…',
  deleteButton: 'Poista…',
  deleteTitle: 'Poista valitut kopiot – vahvistat ensin (F8)',
  ruleSetLabel: 'Sääntöjoukko',
  replaceManual: 'Käytetäänkö sääntöjä ja korvataanko omat valintasi?',
  // decisions (column and group view)
  decisionColumn: 'Päätös',
  decision: {
    keep: 'säilytä',
    delete: 'poista',
    same: 'sama tiedosto',
    spare: 'kova linkki',
    undecided: 'ratkaisematta',
  } as Record<string, string>,
  decisionTitle: {
    same: 'Tämän ryhmän tiedoston toinen nimi (kova linkki) – sama tiedosto, ei koskaan poisteta',
    spare:
      'Tällä tiedostolla on muita nimiä (kovia linkkejä) – tämän poistaminen ei vapauttaisi mitään',
    undecided: 'Mikään sääntö ei erottanut näitä tiedostoja – mitään ei ole valittu',
  } as Record<string, string>,
  reasonManual: 'oma valintasi',
  reasonLinks: 'on kovia linkkejä',
  sameFileNoMark:
    'Sama tiedosto kuin toinen ryhmässä (kova linkki) – sen poistaminen ei vapauta mitään.',
  resolutionColumn: 'Kuvapisteet',
  pages: (n: number) => grouped(n, 'sivu', 'sivua'),
  distance: (n: number) => (n === 0 ? 'näyttää samalta' : `${count(n, 'bitti', 'bittiä')} eroaa`),
  // group view (other side)
  groupOf: (g: number, n: number) => `Ryhmä ${formatCount(g)} / ${formatCount(n)}`,
  groupRegion: 'Kohdistimen kaksoiskappaleryhmän tiedostot',
  keepThis: 'Säilytä tämä (Enter)',
  noGroup: 'Siirrä kohdistin kaksoiskappaleeseen, niin sen ryhmä näkyy tässä.',
  // rules
  rule: {
    oldest: 'vanhin tiedosto (muokattu)',
    newest: 'uusin tiedosto (muokattu)',
    shortestName: 'lyhin nimi',
    longestName: 'pisin nimi',
    shortestPath: 'lyhin polku',
    longestPath: 'pisin polku',
    pathPattern: 'polku vastaa kaavaa',
    inFolder: 'on tietyssä kansiossa',
    noCopySuffix: 'nimi ilman kopiomerkintää (Kopie, copy, (1) …)',
    largerResolution: 'suurempi tarkkuus',
    largerFile: 'suurempi tiedosto',
    firstFound: 'löytyi ensin',
  } as Record<string, string>,
  ruleShort: {
    oldest: 'vanhin',
    newest: 'uusin',
    shortestName: 'lyhin nimi',
    longestName: 'pisin nimi',
    shortestPath: 'lyhin polku',
    longestPath: 'pisin polku',
    pathPattern: 'kaava',
    inFolder: 'kansio',
    noCopySuffix: 'ei kopionimeä',
    largerResolution: 'tarkkuus',
    largerFile: 'suurempi tiedosto',
    firstFound: 'löytyi ensin',
  } as Record<string, string>,
  preferKeep: 'säilytä nämä',
  preferDelete: 'poista nämä',
  glob: 'Jokerimerkit',
  regex: 'Säännöllinen lauseke',
  caseSensitive: 'Sama kirjainkoko',
  pattern: 'Kaava',
  folder: 'Kansio',
  folderFromOther: 'Toisen paneelin kansio',
  ruleErrors: {
    emptyPattern: 'Sääntö {n}: anna kaava.',
    badRegex: 'Sääntö {n}: säännöllinen lauseke on virheellinen.',
    noFolder: 'Sääntö {n}: valitse kansio.',
  } as Record<string, string>,
  ruleError: (reason: string, n: number) =>
    (DUP_TEXTS.ruleErrors[reason] ?? 'Sääntö {n} on virheellinen.').replace('{n}', String(n)),
  // rules dialog
  rulesTitle: 'Mikä tiedosto säilytetään?',
  rulesIntro:
    'Säännöt käydään läpi järjestyksessä; ensimmäinen, joka erottaa ryhmän tiedostot toisistaan, ratkaisee, ja seuraavat ratkaisevat tasatilanteet. Jos mikään ei erota niitä, ryhmästä ei valita mitään.',
  addRule: 'Lisää sääntö',
  removeRule: 'Poista',
  moveUp: 'Ylös',
  moveDown: 'Alas',
  rulesPreview: (decided: number, undecided: number) =>
    `${groups(decided)} ratkaistu, ${formatCount(undecided)} ratkaisematta`,
  presetName: 'Tallenna nimellä',
  save: 'Tallenna',
  deletePreset: 'Poista sääntöjoukko',
  applyAndClose: 'Käytä',
  close: 'Sulje',
  rulesList: 'Säännöt',
  // delete confirmation
  dedupeTitle: 'Poista kaksoiskappaleet',
  dedupeSummary: (f: number, g: number, bytes: string) =>
    `${copies(f)} ${formatCount(g)} ryhmästä · vapautuu ${bytes}`,
  dedupeSkipped: (undecided: number, withoutKeep: number) =>
    [
      undecided > 0 ? DUP_TEXTS.undecided(undecided) : '',
      withoutKeep > 0 ? `${DUP_TEXTS.withoutKeep(withoutKeep)} – niistä ei poisteta mitään` : '',
    ]
      .filter((s) => s !== '')
      .join(' · '),
  action: 'Mitä kopioille tehdään',
  actionTrash: 'Roskakoriin',
  actionPermanent: 'Poista pysyvästi',
  actionMove: 'Siirrä kansioon',
  moveTarget: (path: string) => `Kansioon: ${path}`,
  noMoveTarget: 'Toisessa paneelissa ei ole kansiota.',
  verifyContent:
    'Juuri ennen toimenpidettä jokaista kopiota verrataan tavu tavulta säilytettävään tiedostoon.',
  verifyUnchanged:
    'Juuri ennen toimenpidettä tarkistetaan, ettei yksikään tiedosto ole muuttunut haun jälkeen. Samankaltaiset tiedostot eivät ole samoja – katso kuvat.',
  groupsTitle: 'Ryhmät',
  groupPage: (from: number, to: number, n: number) => `${from}–${to} / ${n}`,
  previous: 'Edellinen',
  next: 'Seuraava',
  stays: 'säilyy',
  goes: 'lähtee',
  confirm: (n: number) => `Poista ${copies(n)}`,
  confirmMove: (n: number) => `Siirrä ${copies(n)}`,
  confirmPermanent: 'Poistetaanko todella pysyvästi?',
  nothingMarked: 'Kopioita ei ole valittu – käytä sääntöjä tai valitse ensin kopioita.',
  dedupeFinished: (title: string, n: number) =>
    `${title}: ${formatCount(n)} tiedostoon ei koskettu – katso Tehtävät.`,
};
