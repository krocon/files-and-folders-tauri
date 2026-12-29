import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entryCount } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Школка',
  input: 'Команда за школката',
  placeholder: 'Внесете команда за школката',
  placeholderArchive: 'Не е достапно во архива',
  placeholderNoFolder: 'Овој панел не прикажува папка',
  placeholderDisabled: 'Лентата со школка е исклучена во поставките',
  suggestions: 'Команди од историјата',
  output: 'Излез на школката',
  stop: 'Запри',
  stopTitle: 'Запри ја командата (Esc)',
  copy: 'Копирај',
  copyTitle: 'Копирај го излезот',
  clear: 'Исчисти',
  clearTitle: 'Исчисти го излезот',
  collapse: 'Скриј го излезот',
  expand: 'Прикажи го излезот',
  resize: 'Висина на излезот на школката',
  running: 'се извршува…',
  interactiveHint:
    'На интерактивните програми (vim, ssh, top) им е потребен терминал: „Отвори терминал тука“.',
  trimmed: '… постарите редови се отстранети',
  dropped: (kb: number) => `… изоставени се ${kb} KB од излезот`,
  exitCode: (code: number) => `Излезен код ${code}`,
  signal: (sig: number) => `Прекинато со сигнал ${sig}`,
  cancelled: 'Откажано',
  stillRunning: 'Сѐ уште се извршува команда – Esc ја откажува.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Командата заврши.' : `Командата заврши со излезен код ${code}.`,
  copied: 'Излезот е копиран.',
  loginEnvUnavailable: (reason: string) =>
    `PATH на школката за најава не можеше да се прочита (${reason}); се користи PATH на апликацијата и стандардните локации. Поставки → Школка.`,
  loginEnvReasons: {
    timeout: 'нема одговор во рок од 10 сек.',
    noEof: 'школката заврши, но програма што таа ја стартувала го држи излезот отворен',
    exitStatus: 'школката заврши со грешка пред да ја испише својата околина',
    incomplete: 'школката заврши пред да ја испише својата околина',
    noPath: 'нејзината околина нема PATH',
    spawn: 'школката не можеше да се стартува',
    tooLarge: 'премногу излез',
    notPosix: 'не е POSIX-школка',
    unknown: 'непозната причина',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'школка за најава',
    loginInteractive: 'школка за најава со .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH при најава: исклучено (Поставки → Школка).',
  loginStatusNotPosix: 'PATH при најава: не се користи на овој систем.',
  loginStatusRunning: (shell: string) => `PATH при најава: сѐ уште се чека одговор од ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH при најава: прочитано од ${shell} (${mode}) за ${ms} ms, ${entryCount(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH при најава: не е прочитано од ${shell} (${mode}): ${reason}, по ${ms} ms. Командите го користат PATH на апликацијата и стандардните локации.`,
};
