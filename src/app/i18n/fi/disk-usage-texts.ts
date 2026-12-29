import { formatCount } from '../../shared/format';
import type { USAGE_EN } from '../../features/diskusage/disk-usage-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { grouped } from './words';

export const diskUsage: PartialTranslation<typeof USAGE_EN> = {
  header: 'Levynkäyttö',
  tabLabel: (name: string) => `Levynkäyttö: ${name}`,
  chartTabLabel: (name: string) => `Kaavio: ${name}`,
  showChart: 'Kaavio',
  showChartTitle: 'Näyttää renkaat tai ruudut ja keräilykorin omassa välilehdessään',
  chartGone: 'Tämä skannaus ei ole enää muistissa – käynnistä Levynkäyttö uudelleen.',
  noChartTab: 'Toisessa paneelissa ei ole tilaa kaavion välilehdelle – sulje siellä välilehti.',
  selection: 'Valinta',
  headerTitle: 'Levynkäyttö – Enter avaa kansion, Backspace siirtyy ylös, F8 poistaa',
  objects: (n: number) => grouped(n, 'kohde', 'kohdetta'),
  scanning: (entries: number, size: string) =>
    `skannataan… ${grouped(entries, 'kohde', 'kohdetta')}, ${size}`,
  scanned: (entries: number, seconds: string) =>
    `${grouped(entries, 'kohde', 'kohdetta')}, kesto ${seconds} s`,
  asOf: (time: string) => `tilanne ${time}`,
  incomplete: 'epätäydellinen (pysäytetty)',
  unreadable: (n: number) => `${formatCount(n)} ei luettavissa`,
  simplified: 'yksinkertaistettu (erittäin paljon kohteita)',
  stop: 'Pysäytä',
  rescan: 'Skannaa uudelleen',
  rescanTitle: 'Skannaa näytetyn kansion uudelleen (Ctrl/⌘+R)',
  everything: 'Kaikki',
  largest: 'Suurimmat tiedostot',
  smallFiles: (n: number) => grouped(n, 'pienempi tiedosto', 'pienempää tiedostoa'),
  rest: (n: number) => grouped(n, 'pienempi kohde', 'pienempää kohdetta'),
  shareColumn: 'Osuus',
  itemsColumn: 'Kohteet',
  // chart
  chartLabel: 'Kaavio',
  sunburst: 'Renkaat',
  treemap: 'Ruudut',
  chartAria: (name: string, parts: string) => `Levynkäyttö, ${name}: ${parts}`,
  up: 'Yksi taso ylös',
  tipSize: (allocated: string, logical: string) => `${allocated} levyllä · koko ${logical}`,
  tipShare: (pct: string) => `${pct} näytetystä kansiosta`,
  tipObjects: (files: number, dirs: number) =>
    `${grouped(files, 'tiedosto', 'tiedostoa')}, ${grouped(dirs, 'kansio', 'kansiota')}`,
  mountNote: 'toinen asema – ei skannattu',
  unreadableNote: 'ei voitu lukea',
  // basket
  basketTitle: 'Valittu poistettavaksi',
  basketEmpty:
    'Kerää kohteita tähän valitsemalla ne välilyönnillä tai Insertillä – myös eri kansioista.',
  basketSum: (n: number, size: string) => `${grouped(n, 'kohde', 'kohdetta')} · ${size}`,
  remove: 'Poista…',
  basketRemoving: (n: number) => `${grouped(n, 'kohde', 'kohdetta')} poistumassa`,
  removeTitle: 'Siirtää valitut kohteet roskakoriin (F8; Shift+F8 poistaa pysyvästi)',
  clear: 'Tyhjennä valinnat',
  unmark: (name: string) => `Poista valinta: ${name}`,
  inMarkedFolder: 'valitussa kansiossa',
  // volume
  volumeUsed: 'skannattu',
  volumeUncounted: 'ei laskettu',
  volumeFree: 'vapaana',
  volumeTitle: (scanned: string, uncounted: string, free: string, total: string) =>
    `${scanned} skannattu · ${uncounted} ei laskettu (ei käyttöoikeutta, tilannevedokset, järjestelmä) · ${free} vapaana, yhteensä ${total}`,
  // messages
  noFolder: 'Valitse kansioita tai siirrä kohdistin kansioon.',
  filesIgnored: 'Valitut tiedostot jätetään pois – vain kansiot skannataan.',
  notInArchive: 'Levynkäyttö toimii tavallisissa kansioissa, ei arkiston sisällä.',
  notInResult: 'Ei onnistu tulosvälilehdellä – avaa ensin kansio.',
  notHere: 'Ei onnistu levynkäytön näkymässä.',
  network: 'Verkkoasema – skannaus voi kestää jonkin aikaa.',
  tooManyTabs: 'Liikaa välilehtiä – sulje ensin yksi.',
  mountNotScanned: 'Tämä on toinen asema – sitä ei skannattu. Skannaa se erikseen.',
  unreadableFolder: 'Tätä kansiota ei voitu lukea.',
  scanAge: (minutes: number) =>
    minutes < 1
      ? 'Skannaus on alle minuutin vanha.'
      : minutes === 1
        ? 'Skannaus on 1 minuutin vanha – kansiot ovat voineet muuttua sen jälkeen.'
        : `Skannaus on ${formatCount(minutes)} minuuttia vanha – kansiot ovat voineet muuttua sen jälkeen.`,
  cancelled: 'Skannaus pysäytettiin, ennen kuin se alkoi.',
};
