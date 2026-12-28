import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Städa upp Mac (Mole)',
  checking: 'Söker efter Mole…',
  unsupported: 'Mole finns bara för macOS.',
  missing: 'Mole är inte installerat.',
  installInfo:
    'Mole är ett kostnadsfritt städprogram för Mac (GPL-3.0, av tw93). Files and Folders kan installera det med Homebrew från homebrew-core. Mole levereras inte med och uppdateras inte härifrån – uppdateringar sköts av Homebrew.',
  noBrew:
    'Homebrew hittades inte, så Mole kan inte installeras härifrån. Installera Homebrew först eller kör det här i en terminal:',
  install: 'Installera med Homebrew',
  homepage: 'Öppna projektsidan',
  copyCommand: 'Kopiera kommandot',
  installing: 'Installerar Mole med Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} är för gammalt – Files and Folders behöver 1.53.0 eller nyare. Uppdatera det i en terminal:`
      : 'Mole anger inte sin version – Files and Folders behöver 1.53.0 eller nyare. Uppdatera det i en terminal:',
  scanning:
    'Steg 1 av 2 – förhandsgranskning. Mole undersöker vad som kan städas bort; inget tas bort än.',
  stepsLabel: 'Områden som Mole har gått igenom',
  stepDone: 'klart',
  stepRunning: 'pågår',
  starting: 'Startar…',
  idle: 'Det finns ingen förhandsgranskning än.',
  makePreview: 'Skapa förhandsgranskning',
  refresh: 'Uppdatera förhandsgranskningen',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Område',
  colPath: 'Sökväg',
  colSize: 'Storlek',
  tableLabel: 'Vad Mole skulle ta bort',
  trashEntries: (n: number) => `(${n} objekt)`,
  notesTitle: 'Dessutom, utan sökväg',
  systemSkipped: 'Systemcacher lämnas orörda (de kräver sudo).',
  summary: (space: string, items: number) => `Möjligt: ${space} · ${items} objekt`,
  protectedCount: (n: number) => (n === 1 ? '1 mönster skyddat' : `${n} mönster skyddade`),
  showWhitelist: 'Visa skyddslistan',
  notRecognised:
    'Files and Folders kände inte igen formatet på den här förhandsgranskningen. Det här är Moles egen text:',
  adminSession:
    'Mole kan ha administratörsåtkomst på den här Mac-datorn (sudo utan lösenord). Då skulle Mole även rensa systemcacher – det gör inte Files and Folders. Kör det här i en terminal i stället:',
  reveal: 'Visa i panelen',
  protect: 'Skydda',
  protectHint:
    '”Skydda” lägger till sökvägen i Moles skyddslista (whitelist). Mole kan då behålla mer än bara det här objektet (mapparna ovanför det).',
  clean: 'Städa upp…',
  close: 'Stäng',
  cancel: 'Avbryt',
  cleaning: 'Steg 2 av 2 – Mole städar upp…',
  done: 'Mole är klart.',
  cancelledClean: 'Avbrutet. Det som Mole hann ta bort förblir borttaget.',
  newPreview: 'Ny förhandsgranskning',
  retry: 'Försök igen',
  failed: 'Det fungerade inte.',
  confirmTitle: 'Vill du städa upp nu?',
  confirmPermanent: 'Mole tar bort permanent – inte till papperskorgen.',
  confirmTrashCount: (n: number) => `Mole tömmer papperskorgen (${n} objekt).`,
  confirmTrashMaybe: 'Mole tömmer papperskorgen om den då inte är tom.',
  confirmDecides:
    'Mole avgör på nytt när det körs. Det kan bli mer eller mindre än i förhandsgranskningen.',
  confirmTools: 'Mole kör även andra program för detta (till exempel Homebrew, npm).',
  confirmSpace: (space: string) => `Förhandsgranskningen hittade ungefär ${space}.`,
  confirmClean: 'Städa upp',
};
