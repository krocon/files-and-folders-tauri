import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fitxategiak, karpetak, ekintzak… (> ekintzak bakarrik, ~/ bide-izena, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fitxategiak eta karpetak… (~/ bide-izena, ext:pdf, in:, size>, modified:)',
  groupActions: 'Ekintzak',
  groupFolders: 'Karpetak',
  groupFiles: 'Fitxategiak',
  groupEntries: 'Karpeta honetan',
  more: (n: number) => `beste ${n}…`,
  goTo: (path: string) => `Joan hona: ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} / ${total.toLocaleString()}` : `${shown}`,
  searching: 'Bilatzen…',
  results: (n: number) => (n === 1 ? 'emaitza 1' : `${n} emaitza`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ez da ezer aurkitu',
  marked: (n: number) => (n === 1 ? '1 markatuta' : `${n} markatuta`),
  hitActions: 'Emaitzarekin egiteko ekintzak',
  hitActionsFor: (name: string) => `Ekintzak: ${name}`,
  hitActionsHint: 'Tab edo → teklak emaitzarekin zer egin dezakezun erakusten du',
  previewTitle: 'Aurrebista',
  previewNone: 'Ez dago aurrebistarik sarrera honentzat',
  previewHint: 'F3: aurrebista',
  index: {
    off: 'Indizea desaktibatuta',
    waiting: 'Indizea laster hasiko da',
    building: 'Indizea eraikitzen ari da – karpetetan zuzenean bilatzen da',
    ready: (entries: number) => `Indizea: ${entries.toLocaleString()} sarrera`,
    truncated: 'Indizea beteta dago (memoria-muga) – gainerakoa zuzenean bilatzen da',
  },
  sources: {
    index: 'Indizea',
    live: 'Karpeta',
    system: 'Sistemaren bilaketa',
    path: 'Bide-izena',
  } as Readonly<Record<string, string>>,
  noFolder: 'Sarrera hau ez dago erakuts daitekeen karpeta batean',
  oneOnly: 'Emaitza bakar batekin bakarrik',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Antzekoak: ${name}`,
};
