import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminali',
  fallbackTab: 'Terminal',
  tabs: 'Terminalet',
  newTab: 'Terminal i ri',
  newTabWith: 'Terminal i ri me…',
  closeTab: (name: string) => `Mbyll ${name}`,
  split: 'Ndaj',
  find: 'Gjej në dalje',
  cdHere: 'Shko te dosja e panelit aktiv',
  hide: 'Fshih terminalin',
  resize: 'Lartësia e terminalit',
  screen: (name: string) => `Terminali ${name}`,
  empty: 'Asnjë terminal nuk është në punë.',
  start: 'Nis terminalin',
  starting: 'Po niset…',
  exited: (code: number | null) =>
    code === null ? 'Shell-i ka përfunduar.' : `Shell-i ka përfunduar (kodi i daljes ${code}).`,
  closePane: 'Mbyll',
  restart: 'Nis përsëri',
  failed: (reason: string) => `Terminali nuk u nis dot. ${reason}`,
  findLabel: 'Gjej',
  findPlaceholder: 'Gjej në dalje',
  findNext: 'Përputhja tjetër',
  findPrev: 'Përputhja e mëparshme',
  findClose: 'Mbyll kërkimin',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Asnjë përputhje' : `${index} nga ${count}`,
  tooMany: 'Janë hapur tepër shumë terminale – më parë mbyllni një.',
  cdBusy: 'Në këtë terminal po ekzekutohet një program me ekran të plotë.',
  pasteAsk: (lines: number) =>
    `Të ngjiten ${lines} rreshta? Ky shell e ekzekuton menjëherë çdo rresht.`,
  paste: 'Ngjit',
  pasteCancel: 'Anulo',
  noFolder: 'Ky panel nuk shfaq asnjë dosje lokale.',
  announceOpen: 'Terminali u shfaq',
  announceHidden: 'Terminali u fsheh',
};
