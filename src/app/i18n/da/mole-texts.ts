import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** What Mole itself prints (areas, notes, sizes) stays as Mole wrote it – English. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Ryd op på Mac (Mole)',
  checking: 'Leder efter Mole…',
  unsupported: 'Mole findes kun til macOS.',
  missing: 'Mole er ikke installeret.',
  installInfo:
    'Mole er et gratis oprydningsprogram til Mac (GPL-3.0, af tw93). Files and Folders kan installere den med Homebrew fra homebrew-core. Mole medleveres ikke og opdateres ikke herfra – opdateringer klares af Homebrew.',
  noBrew:
    'Homebrew blev ikke fundet, så Mole kan ikke installeres herfra. Installér først Homebrew, eller kør dette i en terminal:',
  install: 'Installér med Homebrew',
  homepage: 'Åbn projektsiden',
  copyCommand: 'Kopiér kommando',
  installing: 'Installerer Mole med Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} er for gammel – Files and Folders kræver 1.53.0 eller nyere. Opdatér den i en terminal:`
      : 'Denne Mole oplyser ikke sin version – Files and Folders kræver 1.53.0 eller nyere. Opdatér den i en terminal:',
  scanning:
    'Trin 1 af 2 – forhåndsvisning. Mole undersøger, hvad der kan ryddes op; intet slettes endnu.',
  stepsLabel: 'Områder, Mole har gennemgået',
  stepDone: 'færdig',
  stepRunning: 'i gang',
  starting: 'Starter…',
  idle: 'Der er ingen forhåndsvisning endnu.',
  makePreview: 'Lav forhåndsvisning',
  refresh: 'Opdatér forhåndsvisning',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Område',
  colPath: 'Sti',
  colSize: 'Størrelse',
  tableLabel: 'Hvad Mole ville fjerne',
  trashEntries: (n: number) => (n === 1 ? '(1 element)' : `(${n} elementer)`),
  notesTitle: 'Desuden, uden sti',
  systemSkipped: 'Systemcacher røres ikke (de kræver sudo).',
  summary: (space: string, items: number) => `Muligt: ${space} · ${items} elementer`,
  protectedCount: (n: number) => (n === 1 ? '1 mønster beskyttet' : `${n} mønstre beskyttet`),
  showWhitelist: 'Vis hvidliste',
  notRecognised:
    'Files and Folders genkendte ikke formatet på denne forhåndsvisning. Dette er Moles egen tekst:',
  adminSession:
    'Mole har muligvis administratoradgang på denne Mac (sudo uden adgangskode). I så fald ville den også rydde systemcacher – det gør Files and Folders ikke. Kør dette i en terminal i stedet:',
  reveal: 'Vis i panel',
  protect: 'Beskyt',
  protectHint:
    '”Beskyt” føjer stien til Moles hvidliste. Mole beholder så måske mere end dette ene element (mapperne over det).',
  clean: 'Ryd op…',
  close: 'Luk',
  cancel: 'Annullér',
  cleaning: 'Trin 2 af 2 – Mole rydder op…',
  done: 'Mole er færdig.',
  cancelledClean: 'Annulleret. Det, Mole nåede at slette, forbliver slettet.',
  newPreview: 'Ny forhåndsvisning',
  retry: 'Prøv igen',
  failed: 'Det lykkedes ikke.',
  confirmTitle: 'Ryd op nu?',
  confirmPermanent: 'Mole sletter permanent – intet lægges i papirkurven.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole tømmer papirkurven (1 element).' : `Mole tømmer papirkurven (${n} elementer).`,
  confirmTrashMaybe: 'Mole tømmer papirkurven, hvis den ikke er tom til den tid.',
  confirmDecides:
    'Mole afgør det på ny, når den kører. Det kan blive mere eller mindre end i forhåndsvisningen.',
  confirmTools: 'Mole kører også andre programmer til dette (for eksempel Homebrew, npm).',
  confirmSpace: (space: string) => `Forhåndsvisningen fandt omkring ${space}.`,
  confirmClean: 'Ryd op',
};
