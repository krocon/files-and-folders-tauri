import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminals',
  newTab: 'Neien Terminal',
  newTabWith: 'Neien Terminal mat…',
  closeTab: (name: string) => `${name} zoumaachen`,
  split: 'Deelen',
  find: 'An der Ausgab sichen',
  cdHere: 'An den Dossier vun der aktiver Säit goen',
  hide: 'Terminal verstoppen',
  resize: 'Héicht vum Terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Et leeft keen Terminal.',
  start: 'Terminal starten',
  starting: 'Gëtt gestart…',
  exited: (code: number | null) =>
    code === null ? 'D’Shell ass eriwwer.' : `D’Shell ass eriwwer (Exit-Code ${code}).`,
  closePane: 'Zoumaachen',
  restart: 'Nei starten',
  failed: (reason: string) => `Den Terminal konnt net gestart ginn. ${reason}`,
  findLabel: 'Sichen',
  findPlaceholder: 'An der Ausgab sichen',
  findNext: 'Nächsten Treffer',
  findPrev: 'Viregen Treffer',
  findClose: 'Sich zoumaachen',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Keng Treffer' : `${index} vun ${count}`,
  tooMany: 'Et sinn ze vill Terminals op – maacht fir d’éischt een zou.',
  cdBusy: 'An dësem Terminal leeft e Programm, deen de ganzen Ecran benotzt.',
  pasteAsk: (lines: number) =>
    `${lines === 1 ? '1 Zeil' : `${lines} Zeilen`} asetzen? Dës Shell féiert all Zeil direkt aus.`,
  paste: 'Asetzen',
  pasteCancel: 'Ofbriechen',
  noFolder: 'Dës Säit weist kee lokalen Dossier.',
  announceOpen: 'Terminal gewisen',
  announceHidden: 'Terminal verstoppt',
};
