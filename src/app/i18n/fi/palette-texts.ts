import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Tiedostot, kansiot, toiminnot… (> vain toiminnot, ~/ polku, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Tiedostot ja kansiot… (~/ polku, ext:pdf, in:, size>, modified:)',
  groupActions: 'Toiminnot',
  groupFolders: 'Kansiot',
  groupFiles: 'Tiedostot',
  groupEntries: 'Tässä kansiossa',
  more: (n: number) => `${n} lisää…`,
  goTo: (path: string) => `Siirry kansioon ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} / ${total.toLocaleString('fi-FI')}` : `${shown}`,
  searching: 'Etsitään…',
  results: (n: number) => count(n, 'osuma', 'osumaa'),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Mitään ei löytynyt',
  marked: (n: number) => `${n} valittu`,
  hitActions: 'Osuman toiminnot',
  hitActionsFor: (name: string) => `Toiminnot: ${name}`,
  hitActionsHint: 'Tab tai → näyttää, mitä osumalle voi tehdä',
  previewTitle: 'Esikatselu',
  previewNone: 'Tälle kohteelle ei ole esikatselua',
  previewHint: 'F3: esikatselu',
  index: {
    off: 'Hakemisto ei käytössä',
    waiting: 'Hakemisto käynnistyy pian',
    building: 'Hakemistoa luodaan – etsitään suoraan kansioista',
    ready: (entries: number) =>
      `Hakemisto: ${entries.toLocaleString('fi-FI')} ${entries === 1 ? 'kohde' : 'kohdetta'}`,
    truncated: 'Hakemisto on täynnä (muistiraja) – loput etsitään suoraan',
  },
  sources: {
    index: 'Hakemisto',
    live: 'Kansio',
    system: 'Järjestelmän haku',
    path: 'Polku',
  } as Readonly<Record<string, string>>,
  noFolder: 'Tämä kohde ei ole kansiossa, jonka voisi näyttää',
  oneOnly: 'Vain yhdelle osumalle',
  resultLabel: (text: string) => `Paletti: ${text}`,
  similarLabel: (name: string) => `Samankaltaiset: ${name}`,
};
