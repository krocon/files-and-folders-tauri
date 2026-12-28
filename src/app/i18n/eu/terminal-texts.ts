import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminala',
  fallbackTab: 'Terminala',
  tabs: 'Terminalak',
  newTab: 'Terminal berria',
  newTabWith: 'Terminal berria honekin…',
  closeTab: (name: string) => `Itxi: ${name}`,
  split: 'Zatitu',
  find: 'Bilatu irteeran',
  cdHere: 'Joan panel aktiboaren karpetara',
  hide: 'Ezkutatu terminala',
  resize: 'Terminalaren altuera',
  screen: (name: string) => `Terminala: ${name}`,
  empty: 'Ez dago terminalik martxan.',
  start: 'Abiarazi terminala',
  starting: 'Abiarazten…',
  exited: (code: number | null) =>
    code === null ? 'Shell-a amaitu da.' : `Shell-a amaitu da (irteera-kodea: ${code}).`,
  closePane: 'Itxi',
  restart: 'Abiarazi berriro',
  failed: (reason: string) => `Ezin izan da terminala abiarazi. ${reason}`,
  findLabel: 'Bilatu',
  findPlaceholder: 'Bilatu irteeran',
  findNext: 'Hurrengo emaitza',
  findPrev: 'Aurreko emaitza',
  findClose: 'Itxi bilaketa',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Emaitzarik ez' : `${index} / ${count}`,
  tooMany: 'Terminal gehiegi daude irekita – itxi bat lehenik.',
  cdBusy: 'Pantaila osoko programa bat exekutatzen ari da terminal honetan.',
  pasteAsk: (lines: number) =>
    `${lines} lerro itsatsi? Shell honek lerro bakoitza berehala exekutatzen du.`,
  paste: 'Itsatsi',
  pasteCancel: 'Utzi',
  noFolder: 'Panel honek ez du tokiko karpetarik erakusten.',
  announceOpen: 'Terminala ikusgai',
  announceHidden: 'Terminala ezkutatuta',
};
