import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** What Mole itself prints (areas, notes, sizes) stays as Mole wrote it – English. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Garbitu Mac-a (Mole)',
  checking: 'Mole bilatzen…',
  unsupported: 'Mole macOS sisteman bakarrik dago erabilgarri.',
  missing: 'Mole ez dago instalatuta.',
  installInfo:
    'Mole Mac-erako doako garbitzailea da (GPL-3.0, egilea: tw93). Files and Folders aplikazioak Homebrew bidez instala dezake, homebrew-core biltegitik. Ez du Mole banatzen eta ez du eguneratzen – eguneraketak Homebrew programaren esku geratzen dira.',
  noBrew:
    'Ez da Homebrew aurkitu, eta beraz ezin da Mole hemendik instalatu. Instalatu Homebrew lehenik, edo exekutatu hau terminal batean:',
  install: 'Instalatu Homebrew bidez',
  homepage: 'Ireki proiektuaren orria',
  copyCommand: 'Kopiatu komandoa',
  installing: 'Mole instalatzen Homebrew bidez…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} zaharregia da – Files and Folders aplikazioak 1.53.0 edo berriagoa behar du. Eguneratu terminal batean:`
      : 'Mole honek ez du bere bertsioa adierazten – Files and Folders aplikazioak 1.53.0 edo berriagoa behar du. Eguneratu terminal batean:',
  scanning:
    '1. urratsa / 2 – aurrebista. Mole zer garbi litekeen begiratzen ari da; oraindik ez da ezer ezabatzen.',
  stepsLabel: 'Mole programak aztertutako arloak',
  stepDone: 'eginda',
  stepRunning: 'martxan',
  starting: 'Abiarazten…',
  idle: 'Oraindik ez dago aurrebistarik.',
  makePreview: 'Sortu aurrebista',
  refresh: 'Freskatu aurrebista',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Arloa',
  colPath: 'Bide-izena',
  colSize: 'Tamaina',
  tableLabel: 'Mole programak kenduko lukeena',
  trashEntries: (n: number) => (n === 1 ? '(sarrera 1)' : `(${n} sarrera)`),
  notesTitle: 'Gainera, bide-izenik gabe',
  systemSkipped: 'Sistemaren cacheak ez dira ukitzen (sudo behar dute).',
  summary: (space: string, items: number) => `Posible: ${space} · ${items} sarrera`,
  protectedCount: (n: number) => (n === 1 ? 'babestutako eredu 1' : `babestutako ${n} eredu`),
  showWhitelist: 'Erakutsi zerrenda zuria',
  notRecognised:
    'Files and Folders aplikazioak ez du aurrebista honen formatua ezagutu. Hau Mole programaren testua bera da:',
  adminSession:
    'Baliteke Mole programak administratzaile-sarbidea izatea Mac honetan (sudo pasahitzik gabe). Orduan sistemaren cacheak ere garbituko lituzke – Files and Folders aplikazioak ez du hori egiten. Horren ordez, exekutatu hau terminal batean:',
  reveal: 'Erakutsi panelean',
  protect: 'Babestu',
  protectHint:
    '“Babestu” aukerak bide-izena Mole programaren zerrenda zurira gehitzen du. Gero Mole programak sarrera hau baino gehiago manten dezake (haren gaineko karpetak).',
  clean: 'Garbitu…',
  close: 'Itxi',
  cancel: 'Utzi',
  cleaning: '2. urratsa / 2 – Mole garbitzen ari da…',
  done: 'Mole programak amaitu du.',
  cancelledClean:
    'Bertan behera utzita. Mole programak ordura arte ezabatutakoa ezabatuta geratzen da.',
  newPreview: 'Aurrebista berria',
  retry: 'Saiatu berriro',
  failed: 'Horrek ez du funtzionatu.',
  confirmTitle: 'Orain garbitu?',
  confirmPermanent: 'Mole programak betiko ezabatzen du – ez du zakarrontzira eramaten.',
  confirmTrashCount: (n: number) =>
    n === 1
      ? 'Mole programak zakarrontzia husten du (sarrera 1).'
      : `Mole programak zakarrontzia husten du (${n} sarrera).`,
  confirmTrashMaybe: 'Mole programak zakarrontzia husten du, ordurako hutsik ez badago.',
  confirmDecides:
    'Mole programak berriro erabakitzen du exekutatzen denean. Aurrebistan baino gehiago edo gutxiago izan daiteke.',
  confirmTools:
    'Mole programak beste programa batzuk ere exekutatzen ditu horretarako (adibidez Homebrew, npm).',
  confirmSpace: (space: string) => `Aurrebistak aurkitutako lekua, gutxi gorabehera: ${space}.`,
  confirmClean: 'Garbitu',
};
