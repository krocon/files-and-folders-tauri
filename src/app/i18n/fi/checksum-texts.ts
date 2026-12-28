import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries, files } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Luo tarkistussummat – ${entries(n)}`,
  algo: 'Algoritmi',
  output: 'Kirjoita',
  outputList: 'Yksi tarkistussummatiedosto kaikille',
  outputPerFile: 'Yksi tarkistussummatiedosto kunkin tiedoston viereen',
  name: 'Tiedoston nimi',
  inFolder: 'Kansio',
  exists: 'Tiedosto on jo olemassa – korvaa se',
  perFileHelp: 'Olemassa olevat tarkistussummatiedostot säilytetään.',
  foldersHelp: 'Kansioista otetaan mukaan kaikki niiden tiedostot; linkit ohitetaan.',
  cancel: 'Peruuta',
  create: 'Luo',
  close: 'Sulje',
  noFolder: 'Tässä paneelissa ei ole kansiota',
  nothingSelected: 'Mitään ei ole valittu',
  noFile: 'Kohdistin ei ole tiedostossa',
  noChecksumFile:
    'Kohdistin ei ole tarkistussummatiedostossa (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Tarkistussummat kirjoitettu (${files(n)}): ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${count(n, 'tarkistussummatiedosto', 'tarkistussummatiedostoa')} kirjoitettu` +
    (skipped > 0 ? `, ${skipped} säilytetty ennallaan` : ''),
  copied: (algo: string, name: string) => `${algo} kopioitu: ${name}`,
  failed: (reason: string) => `Tarkistussummat epäonnistuivat: ${reason}`,
  // verify
  resultTitle: (name: string) => `Tarkistussummat: ${name}`,
  resultOk: (n: number) => `${files(n)} kunnossa`,
  resultAllOk: (n: number) => `Kaikki kunnossa (${files(n)}).`,
  resultProblems: (n: number) => count(n, 'ongelma', 'ongelmaa'),
  moreProblems: (n: number) => `… ja ${n} muuta (ei luettelossa)`,
  colName: 'Nimi',
  colStatus: 'Tila',
  status: {
    mismatch: 'muuttunut',
    missing: 'puuttuu',
    unreadable: 'ei luettavissa',
    invalid: 'ei tarkistussummarivi',
    refused: 'kansion ulkopuolella – ei luettu',
  },
  markChanged: 'Valitse muuttuneet tiedostot',
  marked: (n: number) => `${files(n)} valittu`,
  cancelled: 'Tarkistussummien tarkistus peruutettiin',
};
