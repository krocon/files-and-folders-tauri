import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries } from './words';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Siivoa Mac (Mole)',
  checking: 'Etsitään Molea…',
  unsupported: 'Mole on saatavilla vain macOS:lle.',
  missing: 'Molea ei ole asennettu.',
  installInfo:
    'Mole on ilmainen siivousohjelma Macille (GPL-3.0, tekijä tw93). Files and Folders voi asentaa sen Homebrew’lla homebrew-coresta. Se ei toimita Molea eikä päivitä sitä – päivitykset hoitaa Homebrew.',
  noBrew:
    'Homebrew’ta ei löytynyt, joten Molea ei voi asentaa täältä. Asenna ensin Homebrew tai suorita tämä päätteessä:',
  install: 'Asenna Homebrew’lla',
  homepage: 'Avaa projektin sivu',
  copyCommand: 'Kopioi komento',
  installing: 'Asennetaan Molea Homebrew’lla…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} on liian vanha – Files and Folders tarvitsee version 1.53.0 tai uudemman. Päivitä se päätteessä:`
      : 'Tämä Mole ei kerro versiotaan – Files and Folders tarvitsee version 1.53.0 tai uudemman. Päivitä se päätteessä:',
  scanning: 'Vaihe 1/2 – esikatselu. Mole selvittää, mitä voisi siivota; mitään ei vielä poisteta.',
  stepsLabel: 'Alueet, jotka Mole on käynyt läpi',
  stepDone: 'valmis',
  stepRunning: 'käynnissä',
  starting: 'Käynnistetään…',
  idle: 'Esikatselua ei vielä ole.',
  makePreview: 'Luo esikatselu',
  refresh: 'Päivitä esikatselu',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Alue',
  colPath: 'Polku',
  colSize: 'Koko',
  tableLabel: 'Mitä Mole poistaisi',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Lisäksi, ilman polkua',
  systemSkipped: 'Järjestelmän välimuisteihin ei kosketa (ne vaativat sudo-oikeudet).',
  summary: (space: string, items: number) => `Mahdollista: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => `${count(n, 'kaava', 'kaavaa')} suojattu`,
  showWhitelist: 'Näytä suojausluettelo',
  notRecognised:
    'Files and Folders ei tunnistanut tämän esikatselun muotoa. Tämä on Molen oma teksti:',
  adminSession:
    'Molella saattaa olla ylläpitäjän oikeudet tässä Macissa (sudo ilman salasanaa). Silloin se siivoaisi myös järjestelmän välimuistit – Files and Folders ei tee sitä. Suorita sen sijaan tämä päätteessä:',
  reveal: 'Näytä paneelissa',
  protect: 'Suojaa',
  protectHint:
    '”Suojaa” lisää polun Molen suojausluetteloon. Mole saattaa silloin säilyttää muutakin kuin tämän yhden kohteen (sen yläpuolella olevat kansiot).',
  clean: 'Siivoa…',
  close: 'Sulje',
  cancel: 'Peruuta',
  cleaning: 'Vaihe 2/2 – Mole siivoaa…',
  done: 'Mole on valmis.',
  cancelledClean: 'Peruutettu. Se, minkä Mole ehti poistaa, pysyy poistettuna.',
  newPreview: 'Uusi esikatselu',
  retry: 'Yritä uudelleen',
  failed: 'Se ei onnistunut.',
  confirmTitle: 'Siivotaanko nyt?',
  confirmPermanent: 'Mole poistaa pysyvästi – ei siirrä roskakoriin.',
  confirmTrashCount: (n: number) => `Mole tyhjentää roskakorin (${entries(n)}).`,
  confirmTrashMaybe: 'Mole tyhjentää roskakorin, ellei se ole siihen mennessä tyhjä.',
  confirmDecides:
    'Mole päättää uudelleen, kun se suoritetaan. Poistettavaa voi olla enemmän tai vähemmän kuin esikatselussa.',
  confirmTools: 'Mole käyttää tähän myös muita ohjelmia (esimerkiksi Homebrew, npm).',
  confirmSpace: (space: string) => `Esikatselu löysi noin ${space}.`,
  confirmClean: 'Siivoa',
};
