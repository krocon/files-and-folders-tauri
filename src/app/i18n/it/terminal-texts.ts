import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminale',
  fallbackTab: 'Terminale',
  tabs: 'Terminali',
  newTab: 'Nuovo terminale',
  newTabWith: 'Nuovo terminale con…',
  closeTab: (name: string) => `Chiudi ${name}`,
  split: 'Dividi',
  find: 'Trova nell’output',
  cdHere: 'Vai alla cartella del pannello attivo',
  hide: 'Nascondi terminale',
  resize: 'Altezza del terminale',
  screen: (name: string) => `Terminale ${name}`,
  empty: 'Nessun terminale in esecuzione.',
  start: 'Avvia terminale',
  starting: 'Avvio…',
  exited: (code: number | null) =>
    code === null ? 'La shell è terminata.' : `La shell è terminata (codice di uscita ${code}).`,
  closePane: 'Chiudi',
  restart: 'Avvia di nuovo',
  failed: (reason: string) => `Non è stato possibile avviare il terminale. ${reason}`,
  findLabel: 'Trova',
  findPlaceholder: 'Trova nell’output',
  findNext: 'Corrispondenza successiva',
  findPrev: 'Corrispondenza precedente',
  findClose: 'Chiudi ricerca',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Nessuna corrispondenza' : `${index} di ${count}`,
  tooMany: 'Troppi terminali aperti – chiudine prima uno.',
  cdBusy: 'In questo terminale è in esecuzione un programma a schermo intero.',
  pasteAsk: (lines: number) =>
    `Incollare ${lines === 1 ? '1 riga' : `${lines} righe`}? Questa shell esegue subito ogni riga.`,
  paste: 'Incolla',
  pasteCancel: 'Annulla',
  noFolder: 'Questo pannello non mostra una cartella locale.',
  announceOpen: 'Terminale visibile',
  announceHidden: 'Terminale nascosto',
};
