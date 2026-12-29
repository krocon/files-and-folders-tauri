import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Mac opschonen (Mole)',
  checking: 'Mole zoeken…',
  unsupported: 'Mole is alleen beschikbaar op macOS.',
  missing: 'Mole is niet geïnstalleerd.',
  installInfo:
    'Mole is een gratis opschoonprogramma voor de Mac (GPL-3.0, van tw93). Files and Folders kan het met Homebrew installeren vanuit homebrew-core. Het levert Mole niet mee en werkt het niet bij – updates blijven een zaak van Homebrew.',
  noBrew:
    'Homebrew is niet gevonden, dus Mole kan hiervandaan niet worden geïnstalleerd. Installeer eerst Homebrew of voer dit uit in een terminal:',
  install: 'Installeren met Homebrew',
  homepage: 'Projectpagina openen',
  copyCommand: 'Opdracht kopiëren',
  installing: 'Mole installeren met Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} is te oud – Files and Folders heeft 1.53.0 of nieuwer nodig. Werk het bij in een terminal:`
      : 'Deze Mole meldt zijn versie niet – Files and Folders heeft 1.53.0 of nieuwer nodig. Werk het bij in een terminal:',
  scanning:
    'Stap 1 van 2 – voorvertoning. Mole kijkt wat er kan worden opgeschoond; er wordt nog niets verwijderd.',
  stepsLabel: 'Onderdelen die Mole heeft doorlopen',
  stepDone: 'gereed',
  stepRunning: 'bezig',
  starting: 'Starten…',
  idle: 'Er is nog geen voorvertoning.',
  makePreview: 'Voorvertoning maken',
  refresh: 'Voorvertoning vernieuwen',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Onderdeel',
  colPath: 'Pad',
  colSize: 'Grootte',
  tableLabel: 'Wat Mole zou verwijderen',
  trashEntries: (n: number) => (n === 1 ? '(1 item)' : `(${n} items)`),
  notesTitle: 'Daarnaast, zonder pad',
  systemSkipped: 'Systeemcaches blijven ongemoeid (daarvoor is sudo nodig).',
  summary: (space: string, items: number) =>
    `Mogelijk: ${space} · ${items === 1 ? '1 item' : `${items} items`}`,
  protectedCount: (n: number) => (n === 1 ? '1 patroon beschermd' : `${n} patronen beschermd`),
  showWhitelist: 'Whitelist tonen',
  notRecognised:
    'Files and Folders herkent de indeling van deze voorvertoning niet. Dit is de tekst van Mole zelf:',
  adminSession:
    'Mole heeft op deze Mac mogelijk beheerderstoegang (sudo zonder wachtwoord). Het zou dan ook systeemcaches opschonen – dat doet Files and Folders niet. Voer in plaats daarvan dit uit in een terminal:',
  reveal: 'Tonen in paneel',
  protect: 'Beschermen',
  protectHint:
    '“Beschermen” voegt het pad toe aan de whitelist van Mole. Mole bewaart daardoor mogelijk meer dan dit ene item (de mappen erboven).',
  clean: 'Opschonen…',
  close: 'Sluiten',
  cancel: 'Annuleren',
  cleaning: 'Stap 2 van 2 – Mole is aan het opschonen…',
  done: 'Mole is klaar.',
  cancelledClean: 'Geannuleerd. Wat Mole tot dan toe heeft verwijderd, blijft verwijderd.',
  newPreview: 'Nieuwe voorvertoning',
  retry: 'Opnieuw proberen',
  failed: 'Dat is niet gelukt.',
  confirmTitle: 'Nu opschonen?',
  confirmPermanent: 'Mole verwijdert definitief – niet naar de prullenbak.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole leegt de prullenbak (1 item).' : `Mole leegt de prullenbak (${n} items).`,
  confirmTrashMaybe: 'Mole leegt de prullenbak, als die dan niet leeg is.',
  confirmDecides:
    'Mole beslist opnieuw wanneer het wordt uitgevoerd. Het kan meer of minder zijn dan in de voorvertoning.',
  confirmTools: 'Mole voert hiervoor ook andere programma’s uit (bijvoorbeeld Homebrew, npm).',
  confirmSpace: (space: string) => `De voorvertoning vond ongeveer ${space}.`,
  confirmClean: 'Opschonen',
};
