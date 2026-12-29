import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminals',
  newTab: 'Nieuwe terminal',
  newTabWith: 'Nieuwe terminal met…',
  closeTab: (name: string) => `${name} sluiten`,
  split: 'Splitsen',
  find: 'Zoeken in uitvoer',
  cdHere: 'Ga naar de map van het actieve paneel',
  hide: 'Terminal verbergen',
  resize: 'Hoogte van de terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Er is geen terminal actief.',
  start: 'Terminal starten',
  starting: 'Starten…',
  exited: (code: number | null) =>
    code === null ? 'De shell is beëindigd.' : `De shell is beëindigd (exitcode ${code}).`,
  closePane: 'Sluiten',
  restart: 'Opnieuw starten',
  failed: (reason: string) => `De terminal kan niet worden gestart. ${reason}`,
  findLabel: 'Zoeken',
  findPlaceholder: 'Zoeken in uitvoer',
  findNext: 'Volgende overeenkomst',
  findPrev: 'Vorige overeenkomst',
  findClose: 'Zoeken sluiten',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Geen overeenkomsten' : `${index} van ${count}`,
  tooMany: 'Er zijn te veel terminals geopend – sluit er eerst een.',
  cdBusy: 'In deze terminal draait een programma op volledig scherm.',
  pasteAsk: (lines: number) =>
    `${lines === 1 ? '1 regel' : `${lines} regels`} plakken? Deze shell voert elke regel meteen uit.`,
  paste: 'Plakken',
  pasteCancel: 'Annuleren',
  noFolder: 'Dit paneel toont geen lokale map.',
  announceOpen: 'Terminal getoond',
  announceHidden: 'Terminal verborgen',
};
