import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** What Mole itself prints (areas, notes, sizes) stays as Mole wrote it – English. */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Rydd opp på Mac (Mole)',
  checking: 'Leter etter Mole…',
  unsupported: 'Mole er bare tilgjengelig på macOS.',
  missing: 'Mole er ikke installert.',
  installInfo:
    'Mole er et gratis oppryddingsprogram for Mac (GPL-3.0, av tw93). Files and Folders kan installere det med Homebrew fra homebrew-core. Appen leveres ikke med Mole og oppdaterer det ikke – oppdateringer tar Homebrew seg av.',
  noBrew:
    'Homebrew ble ikke funnet, så Mole kan ikke installeres herfra. Installer Homebrew først, eller kjør dette i en terminal:',
  install: 'Installer med Homebrew',
  homepage: 'Åpne prosjektsiden',
  copyCommand: 'Kopier kommandoen',
  installing: 'Installerer Mole med Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} er for gammelt – Files and Folders trenger 1.53.0 eller nyere. Oppdater det i en terminal:`
      : 'Denne Mole-installasjonen oppgir ikke versjonen sin – Files and Folders trenger 1.53.0 eller nyere. Oppdater det i en terminal:',
  scanning:
    'Trinn 1 av 2 – forhåndsvisning. Mole ser etter hva som kan ryddes opp; ingenting slettes ennå.',
  stepsLabel: 'Områder Mole har gått gjennom',
  stepDone: 'ferdig',
  stepRunning: 'pågår',
  starting: 'Starter…',
  idle: 'Det finnes ingen forhåndsvisning ennå.',
  makePreview: 'Lag forhåndsvisning',
  refresh: 'Oppdater forhåndsvisningen',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Område',
  colPath: 'Bane',
  colSize: 'Størrelse',
  tableLabel: 'Dette ville Mole fjerne',
  trashEntries: (n: number) => (n === 1 ? '(1 element)' : `(${n} elementer)`),
  notesTitle: 'I tillegg, uten bane',
  systemSkipped: 'Systemets hurtigbuffere røres ikke (de krever sudo).',
  summary: (space: string, items: number) =>
    `Mulig: ${space} · ${items} ${items === 1 ? 'element' : 'elementer'}`,
  protectedCount: (n: number) => (n === 1 ? '1 mønster er beskyttet' : `${n} mønstre er beskyttet`),
  showWhitelist: 'Vis beskyttelseslisten',
  notRecognised:
    'Files and Folders kjente ikke igjen formatet på denne forhåndsvisningen. Dette er Moles egen tekst:',
  adminSession:
    'Mole kan ha administratortilgang på denne Macen (sudo uten passord). Da ville Mole også rydde systemets hurtigbuffere – det gjør ikke Files and Folders. Kjør dette i en terminal i stedet:',
  reveal: 'Vis i panelet',
  protect: 'Beskytt',
  protectHint:
    '«Beskytt» legger banen til i Moles beskyttelsesliste. Mole kan da beholde mer enn dette ene elementet (mappene over det).',
  clean: 'Rydd opp…',
  close: 'Lukk',
  cancel: 'Avbryt',
  cleaning: 'Trinn 2 av 2 – Mole rydder opp…',
  done: 'Mole er ferdig.',
  cancelledClean: 'Avbrutt. Det Mole har slettet fram til da, forblir slettet.',
  newPreview: 'Ny forhåndsvisning',
  retry: 'Prøv igjen',
  failed: 'Det gikk ikke.',
  confirmTitle: 'Rydde opp nå?',
  confirmPermanent: 'Mole sletter for godt – ikke til papirkurven.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole tømmer papirkurven (1 element).' : `Mole tømmer papirkurven (${n} elementer).`,
  confirmTrashMaybe: 'Mole tømmer papirkurven hvis den ikke er tom på det tidspunktet.',
  confirmDecides:
    'Mole avgjør på nytt når det kjører. Det kan bli mer eller mindre enn i forhåndsvisningen.',
  confirmTools: 'Mole kjører også andre programmer til dette (for eksempel Homebrew, npm).',
  confirmSpace: (space: string) => `Forhåndsvisningen fant omtrent ${space}.`,
  confirmClean: 'Rydd opp',
};
