import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Pääte',
  fallbackTab: 'Pääte',
  tabs: 'Päätteet',
  newTab: 'Uusi pääte',
  newTabWith: 'Uusi pääte, komentotulkki…',
  closeTab: (name: string) => `Sulje ${name}`,
  split: 'Jaa',
  find: 'Etsi tulosteesta',
  cdHere: 'Siirry aktiivisen paneelin kansioon',
  hide: 'Piilota pääte',
  resize: 'Päätteen korkeus',
  screen: (name: string) => `Pääte ${name}`,
  empty: 'Yhtään päätettä ei ole käynnissä.',
  start: 'Käynnistä pääte',
  starting: 'Käynnistetään…',
  exited: (code: number | null) =>
    code === null
      ? 'Komentotulkki on päättynyt.'
      : `Komentotulkki on päättynyt (paluukoodi ${code}).`,
  closePane: 'Sulje',
  restart: 'Käynnistä uudelleen',
  failed: (reason: string) => `Päätettä ei voitu käynnistää. ${reason}`,
  findLabel: 'Etsi',
  findPlaceholder: 'Etsi tulosteesta',
  findNext: 'Seuraava osuma',
  findPrev: 'Edellinen osuma',
  findClose: 'Sulje haku',
  findCount: (index: number, count: number) => (count === 0 ? 'Ei osumia' : `${index} / ${count}`),
  tooMany: 'Liian monta päätettä on auki – sulje ensin yksi.',
  cdBusy: 'Tässä päätteessä on käynnissä koko ruudun ohjelma.',
  pasteAsk: (lines: number) =>
    `Liitetäänkö ${lines} ${lines === 1 ? 'rivi' : 'riviä'}? Tämä komentotulkki suorittaa jokaisen rivin heti.`,
  paste: 'Liitä',
  pasteCancel: 'Peruuta',
  noFolder: 'Tässä paneelissa ei ole paikallista kansiota.',
  announceOpen: 'Pääte näytetään',
  announceHidden: 'Pääte piilotettu',
};
