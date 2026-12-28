import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, filesAcc, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Прављење контролних сума – ${entries(n)}`,
  algo: 'Алгоритам',
  output: 'Упиши',
  outputList: 'Једна датотека са контролним сумама за све',
  outputPerFile: 'Датотека са контролном сумом поред сваке датотеке',
  name: 'Име датотеке',
  inFolder: 'У',
  exists: 'Датотека постоји – замени је',
  perFileHelp: 'Постојеће датотеке са контролним сумама се задржавају.',
  foldersHelp: 'Фасцикле се узимају са свим датотекама у њима; везе се прескачу.',
  cancel: 'Откажи',
  create: 'Направи',
  close: 'Затвори',
  noFolder: 'Ова страна не приказује фасциклу',
  nothingSelected: 'Ништа није изабрано',
  noFile: 'Курсор није на датотеци',
  noChecksumFile:
    'Курсор није на датотеци са контролним сумама (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Контролне суме за ${filesAcc(n)} уписане су у ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    form(n, {
      one: `Уписана је ${n} датотека са контролном сумом`,
      few: `Уписане су ${n} датотеке са контролним сумама`,
      other: `Уписано је ${n} датотека са контролним сумама`,
    }) + (skipped > 0 ? `, задржано: ${skipped}` : ''),
  copied: (algo: string, name: string) => `${algo} за ${name} је копиран`,
  failed: (reason: string) => `Прављење контролних сума није успело: ${reason}`,
  resultTitle: (name: string) => `Контролне суме из ${name}`,
  resultOk: (n: number) => `${files(n)} у реду`,
  resultAllOk: (n: number) => `Све је у реду (${files(n)}).`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { one: 'проблем', few: 'проблема', other: 'проблема' })}`,
  moreProblems: (n: number) => `… и још ${n} (није наведено)`,
  colName: 'Име',
  colStatus: 'Статус',
  status: {
    mismatch: 'измењено',
    missing: 'недостаје',
    unreadable: 'није читљиво',
    invalid: 'није ред са контролном сумом',
    refused: 'изван фасцикле – није прочитано',
  },
  markChanged: 'Означи измењене датотеке',
  marked: (n: number) =>
    form(n, {
      one: `Означена је ${n} датотека`,
      few: `Означене су ${n} датотеке`,
      other: `Означено је ${n} датотека`,
    }),
  cancelled: 'Провера контролних сума је отказана',
};
