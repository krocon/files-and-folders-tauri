import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const lines = counted('linja', 'linji');

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminals',
  newTab: 'Terminal ġdid',
  newTabWith: 'Terminal ġdid b’…',
  closeTab: (name: string) => `Agħlaq ${name}`,
  split: 'Aqsam',
  find: 'Fittex fl-output',
  cdHere: 'Mur fil-folder tal-pannell attiv',
  hide: 'Aħbi t-terminal',
  resize: 'Għoli tat-terminal',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'L-ebda terminal mhu għaddej.',
  start: 'Ibda t-terminal',
  starting: 'Qed jibda…',
  exited: (code: number | null) =>
    code === null ? 'Ix-shell intemmet.' : `Ix-shell intemmet (kodiċi tal-ħruġ ${code}).`,
  closePane: 'Agħlaq',
  restart: 'Erġa’ ibda',
  failed: (reason: string) => `It-terminal ma setax jinbeda. ${reason}`,
  findLabel: 'Fittex',
  findPlaceholder: 'Fittex fl-output',
  findNext: 'Riżultat li jmiss',
  findPrev: 'Riżultat preċedenti',
  findClose: 'Agħlaq it-tiftix',
  findCount: (index: number, count: number) =>
    count === 0 ? 'L-ebda riżultat' : `${index} minn ${count}`,
  tooMany: 'Hemm wisq terminals miftuħa – l-ewwel agħlaq wieħed.',
  cdBusy: 'F’dan it-terminal qed jaħdem programm bi skrin sħiħ.',
  pasteAsk: (n: number) => `Twaħħal ${lines(n)}? Din ix-shell tħaddem kull linja mill-ewwel.`,
  paste: 'Waħħal',
  pasteCancel: 'Ikkanċella',
  noFolder: 'Dan il-pannell ma juri l-ebda folder lokali.',
  announceOpen: 'Terminal muri',
  announceHidden: 'Terminal moħbi',
};
