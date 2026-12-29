import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Дискови',
  readingDrives: 'Читање дискова…',
  noDrives: '(ниједан није пронађен)',
  notReachable: 'није доступно',
  nothingSelected: 'Ништа није изабрано – означите ставке или поставите курсор на неку.',
  noFolder: 'Овај панел не приказује фасциклу.',
  noEditTool: 'Алатка „edit“ није конфигурисана (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? form(n, {
            one: `Копирано је ${n} име`,
            few: `Копирана су ${n} имена`,
            other: `Копирано је ${n} имена`,
          })
        : form(n, {
            one: `Копирана је ${n} путања`,
            few: `Копиране су ${n} путање`,
            other: `Копирано је ${n} путања`,
          })
    }${json ? ' као JSON' : ''}.`,
  pasteNoFiles: 'У остави нема датотека – најпре их копирајте у менаџеру датотека.',
  pasteGone: 'Датотеке из оставе (више) не постоје.',
  pasteSameFolder: 'Датотеке из оставе су већ у овој фасцикли.',
  pasteMissing: (n: number) =>
    form(n, {
      one: `${n} ставка из оставе не постоји и изостављена је.`,
      few: `${n} ставке из оставе не постоје и изостављене су.`,
      other: `${n} ставки из оставе не постоји и изостављено је.`,
    }),
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Покренуто: ${label}.` : `Покренуто: ${label}, ${n} пута.`,
  toolsHeading: 'Алатке',
  toolsPalette: 'Отвори помоћу алатке',
  configTitle: 'Конфигурација алатки',
  configIntro:
    'Алатке се конфигуришу у JSON датотеци (програм + листа аргумената, чувари места {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} по аргументу; ништа не иде кроз љуску). Ставке у старом формату програма files-and-folders (cmd, para, $file, $dir) претварају се при учитавању.',
  configFile: 'Датотека',
  configNoFile: '(фасцикла са конфигурацијом апликације није доступна)',
  openFile: 'Отвори tools.json',
  reload: 'Учитај поново',
  close: 'Затвори',
  warnings: 'Проблеми',
  perFile: (limit: number) => `једно покретање по ставци, највише ${limit}`,
  allFiles: (limit: number) => `све ставке у једном покретању, највише ${limit}`,
  noFiles: 'ставке нису потребне',
  reloaded: (n: number) =>
    form(n, {
      one: `Учитана је ${n} алатка.`,
      few: `Учитане су ${n} алатке.`,
      other: `Учитано је ${n} алатки.`,
    }),
  freeOf: (free: string, total: string) => `${free} слободно од ${total}`,
};
