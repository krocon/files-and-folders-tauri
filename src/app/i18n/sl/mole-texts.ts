import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

/** What Mole itself prints (areas, notes, sizes) stays as Mole wrote it – English. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Počisti Mac (Mole)',
  checking: 'Iskanje programa Mole…',
  unsupported: 'Mole je na voljo samo v sistemu macOS.',
  missing: 'Mole ni nameščen.',
  installInfo:
    'Mole je brezplačen čistilnik za Mac (GPL-3.0, avtor tw93). Files and Folders ga lahko namesti s Homebrew iz homebrew-core. Aplikacija ga ne vsebuje in ga ne posodablja – za posodobitve skrbi Homebrew.',
  noBrew:
    'Homebrew ni bil najden, zato programa Mole ni mogoče namestiti od tukaj. Najprej namestite Homebrew ali pa v terminalu zaženite:',
  install: 'Namesti s Homebrew',
  homepage: 'Odpri stran projekta',
  copyCommand: 'Kopiraj ukaz',
  installing: 'Nameščanje programa Mole s Homebrew…',
  tooOld: (version) =>
    version
      ? `Mole ${version} je prestar – Files and Folders potrebuje različico 1.53.0 ali novejšo. Posodobite ga v terminalu:`
      : 'Ta Mole ne sporoči svoje različice – Files and Folders potrebuje 1.53.0 ali novejšo. Posodobite ga v terminalu:',
  scanning:
    '1. korak od 2 – predogled. Mole preverja, kaj bi bilo mogoče počistiti; nič še ni izbrisano.',
  stepsLabel: 'Območja, ki jih je Mole pregledal',
  stepDone: 'končano',
  stepRunning: 'v teku',
  starting: 'Zaganjanje…',
  idle: 'Predogleda še ni.',
  makePreview: 'Ustvari predogled',
  refresh: 'Osveži predogled',
  version: (version) => `Mole ${version}`,
  colSection: 'Območje',
  colPath: 'Pot',
  colSize: 'Velikost',
  tableLabel: 'Kaj bi Mole odstranil',
  trashEntries: (n) => `(${entries(n)})`,
  notesTitle: 'Poleg tega, brez poti',
  systemSkipped: 'Sistemski predpomnilniki ostanejo nedotaknjeni (zanje je potreben sudo).',
  summary: (space, items) => `Mogoče: ${space} · ${entries(items)}`,
  protectedCount: (n) =>
    counted({
      one: 'vzorec je zaščiten',
      two: 'vzorca sta zaščitena',
      few: 'vzorci so zaščiteni',
      other: 'vzorcev je zaščitenih',
    })(n),
  showWhitelist: 'Pokaži seznam zaščitenih poti',
  notRecognised:
    'Files and Folders ni prepoznal oblike tega predogleda. To je izvirno besedilo programa Mole:',
  adminSession:
    'Mole ima na tem Macu morda skrbniški dostop (sudo brez gesla). Tako bi počistil tudi sistemske predpomnilnike – Files and Folders tega ne počne. Namesto tega v terminalu zaženite:',
  reveal: 'Pokaži v podoknu',
  protect: 'Zaščiti',
  protectHint:
    '»Zaščiti« doda pot na seznam zaščitenih poti programa Mole (whitelist). Mole lahko nato obdrži več kot samo ta element (mape nad njim).',
  clean: 'Počisti…',
  close: 'Zapri',
  cancel: 'Prekliči',
  cleaning: '2. korak od 2 – Mole čisti…',
  done: 'Mole je končal.',
  cancelledClean: 'Preklicano. Kar je Mole do takrat izbrisal, ostane izbrisano.',
  newPreview: 'Nov predogled',
  retry: 'Poskusi znova',
  failed: 'To ni uspelo.',
  confirmTitle: 'Želite počistiti zdaj?',
  confirmPermanent: 'Mole briše trajno – ne v koš.',
  confirmTrashCount: (n) => `Mole izprazni koš (${entries(n)}).`,
  confirmTrashMaybe: 'Mole izprazni koš, če do takrat ne bo prazen.',
  confirmDecides:
    'Mole se ob zagonu odloči na novo. Izbrisanega je lahko več ali manj kot v predogledu.',
  confirmTools: 'Mole za to zažene tudi druge programe (na primer Homebrew, npm).',
  confirmSpace: (space) => `Predogled je našel približno ${space}.`,
  confirmClean: 'Počisti',
};
