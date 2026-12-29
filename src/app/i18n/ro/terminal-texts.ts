import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminale',
  newTab: 'Terminal nou',
  newTabWith: 'Terminal nou cu…',
  closeTab: (name: string) => `Închide ${name}`,
  split: 'Împarte',
  find: 'Caută în ieșire',
  cdHere: 'Mergi la dosarul panoului activ',
  hide: 'Ascunde terminalul',
  resize: 'Înălțimea terminalului',
  screen: (name: string) => `Terminalul ${name}`,
  empty: 'Nu este pornit niciun terminal.',
  start: 'Pornește terminalul',
  starting: 'Se pornește…',
  exited: (code: number | null) =>
    code === null ? 'Shell-ul s-a încheiat.' : `Shell-ul s-a încheiat (cod de ieșire ${code}).`,
  closePane: 'Închide',
  restart: 'Pornește din nou',
  failed: (reason: string) => `Terminalul nu a putut fi pornit. ${reason}`,
  findLabel: 'Caută',
  findPlaceholder: 'Caută în ieșire',
  findNext: 'Potrivirea următoare',
  findPrev: 'Potrivirea anterioară',
  findClose: 'Închide căutarea',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Nicio potrivire' : `${index} din ${count}`,
  tooMany: 'Sunt deschise prea multe terminale – închideți mai întâi unul.',
  cdBusy: 'În acest terminal rulează un program pe tot ecranul.',
  pasteAsk: (lines: number) =>
    `Lipiți ${counted('linie', 'linii')(lines)}? Acest shell rulează imediat fiecare linie.`,
  paste: 'Lipește',
  pasteCancel: 'Anulează',
  noFolder: 'Acest panou nu afișează niciun dosar local.',
  announceOpen: 'Terminal afișat',
  announceHidden: 'Terminal ascuns',
};
