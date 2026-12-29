import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, word } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Asemat',
  readingDrives: 'Luetaan asemia…',
  noDrives: '(ei löytynyt)',
  notReachable: 'ei tavoitettavissa',
  nothingSelected: 'Mitään ei ole valittu – valitse kohteita tai siirrä kohdistin kohteeseen.',
  noFolder: 'Tässä paneelissa ei ole kansiota.',
  noEditTool: 'Työkalua ”edit” ei ole määritetty (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${what === 'names' ? count(n, 'nimi', 'nimeä') : count(n, 'polku', 'polkua')} kopioitu${json ? ' JSON-muodossa' : ''}.`,
  pasteNoFiles: 'Leikepöydällä ei ole tiedostoja – kopioi ne ensin tiedostonhallinnassa.',
  pasteGone: 'Leikepöydän tiedostoja ei ole (enää) olemassa.',
  pasteSameFolder: 'Leikepöydän tiedostot ovat jo tässä kansiossa.',
  pasteMissing: (n: number) =>
    `${n} leikepöydän ${word(n, 'kohde', 'kohdetta')} jätettiin pois, koska ${word(n, 'sitä', 'niitä')} ei ole olemassa.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} käynnistetty.` : `${label} käynnistetty ${n} kertaa.`,
  toolsHeading: 'Työkalut',
  toolsPalette: 'Avaa työkalulla',
  configTitle: 'Työkalujen määritykset',
  configIntro:
    'Työkalut määritetään JSON-tiedostossa (ohjelma + argumenttiluettelo, paikkamerkit {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} argumenttia kohden; mitään ei suoriteta komentotulkin kautta). Vanhan files-and-folders-muodon määritykset (cmd, para, $file, $dir) muunnetaan ladattaessa.',
  configFile: 'Tiedosto',
  configNoFile: '(sovelluksen määrityskansio ei ole käytettävissä)',
  openFile: 'Avaa tools.json',
  reload: 'Lataa uudelleen',
  close: 'Sulje',
  warnings: 'Ongelmat',
  perFile: (limit: number) => `yksi käynnistys kohdetta kohden, enint. ${limit}`,
  allFiles: (limit: number) => `kaikki kohteet yhdellä käynnistyksellä, enint. ${limit}`,
  noFiles: 'kohteita ei tarvita',
  reloaded: (n: number) => `${count(n, 'työkalu', 'työkalua')} ladattu.`,
  freeOf: (free: string, total: string) => `${free} vapaana, yhteensä ${total}`,
};
