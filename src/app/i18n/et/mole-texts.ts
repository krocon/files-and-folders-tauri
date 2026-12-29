import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const entries = (n: number) => (n === 1 ? '1 kirje' : `${n} kirjet`);

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Maci puhastamine (Mole)',
  checking: 'Mole’i otsimine…',
  unsupported: 'Mole on saadaval ainult macOS-is.',
  missing: 'Mole pole installitud.',
  installInfo:
    'Mole on tasuta puhastusprogramm Macile (GPL-3.0, autor tw93). Files and Folders saab selle installida Homebrew abil homebrew-core’ist. Rakendus ei sisalda Mole’i ega uuenda seda – uuendamine jääb Homebrew hooleks.',
  noBrew:
    'Homebrew’d ei leitud, seega ei saa Mole’i siit installida. Installige kõigepealt Homebrew või käivitage terminalis:',
  install: 'Installi Homebrew abil',
  homepage: 'Ava projekti leht',
  copyCommand: 'Kopeeri käsk',
  installing: 'Mole’i installimine Homebrew abil…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} on liiga vana – Files and Folders vajab versiooni 1.53.0 või uuemat. Uuendage see terminalis:`
      : 'See Mole ei teata oma versiooni – Files and Folders vajab versiooni 1.53.0 või uuemat. Uuendage see terminalis:',
  scanning: '1. samm 2-st – eelvaade. Mole vaatab, mida saaks puhastada; veel ei kustutata midagi.',
  stepsLabel: 'Alad, mille Mole on läbi käinud',
  stepDone: 'valmis',
  stepRunning: 'pooleli',
  starting: 'Käivitamine…',
  idle: 'Eelvaadet veel pole.',
  makePreview: 'Loo eelvaade',
  refresh: 'Värskenda eelvaadet',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Ala',
  colPath: 'Tee',
  colSize: 'Suurus',
  tableLabel: 'Mida Mole eemaldaks',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Lisaks, ilma teeta',
  systemSkipped: 'Süsteemi vahemälusid ei puututa (need vajavad sudo’t).',
  summary: (space: string, items: number) => `Võimalik: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => (n === 1 ? '1 muster kaitstud' : `${n} mustrit kaitstud`),
  showWhitelist: 'Näita kaitstud loendit',
  notRecognised:
    'Files and Folders ei tundnud selle eelvaate vormingut ära. See on Mole’i enda tekst:',
  adminSession:
    'Mole’il võib selles Macis olla administraatori juurdepääs (sudo ilma paroolita). Siis puhastaks see ka süsteemi vahemälud – Files and Folders seda ei tee. Käivitage selle asemel terminalis:',
  reveal: 'Näita paneelil',
  protect: 'Kaitse',
  protectHint:
    '„Kaitse” lisab tee Mole’i kaitstud loendisse. Mole võib siis alles jätta rohkem kui ainult selle kirje (ka selle kohal olevad kaustad).',
  clean: 'Puhasta…',
  close: 'Sule',
  cancel: 'Katkesta',
  cleaning: '2. samm 2-st – Mole puhastab…',
  done: 'Mole on lõpetanud.',
  cancelledClean: 'Katkestatud. See, mille Mole selleks ajaks kustutas, jääb kustutatuks.',
  newPreview: 'Uus eelvaade',
  retry: 'Proovi uuesti',
  failed: 'See ei õnnestunud.',
  confirmTitle: 'Kas puhastada kohe?',
  confirmPermanent: 'Mole kustutab jäädavalt – mitte prügikasti.',
  confirmTrashCount: (n: number) => `Mole tühjendab prügikasti (${entries(n)}).`,
  confirmTrashMaybe: 'Mole tühjendab prügikasti, kui see pole selleks ajaks tühi.',
  confirmDecides:
    'Mole otsustab töötamise ajal uuesti. Kustutatavat võib olla rohkem või vähem kui eelvaates.',
  confirmTools: 'Mole käivitab selleks ka teisi programme (näiteks Homebrew, npm).',
  confirmSpace: (space: string) => `Eelvaade leidis umbes ${space}.`,
  confirmClean: 'Puhasta',
};
