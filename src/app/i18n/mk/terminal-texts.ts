import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Терминал',
  fallbackTab: 'Терминал',
  tabs: 'Терминали',
  newTab: 'Нов терминал',
  newTabWith: 'Нов терминал со…',
  closeTab: (name: string) => `Затвори ${name}`,
  split: 'Подели',
  find: 'Најди во излезот',
  cdHere: 'Оди во папката на активниот панел',
  hide: 'Скриј терминал',
  resize: 'Висина на терминалот',
  screen: (name: string) => `Терминал ${name}`,
  empty: 'Не работи ниту еден терминал.',
  start: 'Стартувај терминал',
  starting: 'Се стартува…',
  exited: (code: number | null) =>
    code === null ? 'Школката заврши.' : `Школката заврши (излезен код ${code}).`,
  closePane: 'Затвори',
  restart: 'Стартувај повторно',
  failed: (reason: string) => `Терминалот не можеше да се стартува. ${reason}`,
  findLabel: 'Најди',
  findPlaceholder: 'Најди во излезот',
  findNext: 'Следно совпаѓање',
  findPrev: 'Претходно совпаѓање',
  findClose: 'Затвори го пребарувањето',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Нема совпаѓања' : `${index} од ${count}`,
  tooMany: 'Отворени се премногу терминали – прво затворете еден.',
  cdBusy: 'Во овој терминал работи програма на цел екран.',
  pasteAsk: (lines: number) =>
    `Да ${form(lines, { one: 'се залепи', other: 'се залепат' })} ${lines} ${form(lines, { one: 'ред', other: 'редови' })}? Оваа школка го извршува секој ред веднаш.`,
  paste: 'Залепи',
  pasteCancel: 'Откажи',
  noFolder: 'Овој панел не прикажува локална папка.',
  announceOpen: 'Терминалот е прикажан',
  announceHidden: 'Терминалот е скриен',
};
