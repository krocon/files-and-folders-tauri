import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Gyriannau',
  readingDrives: 'Yn darllen y gyriannau…',
  noDrives: '(dim un wedi’i ganfod)',
  notReachable: 'ni ellir ei gyrraedd',
  nothingSelected: 'Dim byd wedi’i ddewis – marciwch gofnodion neu rhowch y cyrchwr ar un.',
  noFolder: 'Nid yw’r panel hwn yn dangos ffolder.',
  noEditTool: 'Nid oes offeryn “edit” wedi’i ffurfweddu (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `Copïwyd ${n} ${what === 'names' ? 'enw' : form(n, { two: 'lwybr', other: 'llwybr' })}${json ? ' fel JSON' : ''}.`,
  pasteNoFiles: 'Nid oes ffeiliau yn y clipfwrdd – copïwch nhw yn y rheolwr ffeiliau yn gyntaf.',
  pasteGone: 'Nid yw’r ffeiliau yn y clipfwrdd yn bodoli (mwyach).',
  pasteSameFolder: 'Mae’r ffeiliau yn y clipfwrdd eisoes yn y ffolder hon.',
  pasteMissing: (n: number) =>
    `Nid yw ${n} eitem yn y clipfwrdd yn bodoli, ac ${n === 1 ? 'fe’i hepgorwyd' : 'fe’u hepgorwyd'}.`,
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `Cychwynnwyd ${label}.`
      : `Cychwynnwyd ${label} ${n} ${form(n, { two: 'waith', other: 'gwaith' })}.`,
  toolsHeading: 'Offer',
  toolsPalette: 'Agor gydag offeryn',
  configTitle: 'Ffurfweddu offer',
  configIntro:
    'Caiff offer eu ffurfweddu mewn ffeil JSON (rhaglen + rhestr argumentau, dalfannau {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} fesul argument; nid oes dim yn mynd drwy gragen). Trosir cofnodion yn hen fformat files-and-folders (cmd, para, $file, $dir) wrth lwytho.',
  configFile: 'Ffeil',
  configNoFile: '(nid yw ffolder ffurfweddu’r ap ar gael)',
  openFile: 'Agor tools.json',
  reload: 'Ail-lwytho',
  close: 'Cau',
  warnings: 'Problemau',
  perFile: (limit: number) => `un cychwyniad i bob cofnod, ${limit} ar y mwyaf`,
  allFiles: (limit: number) => `pob cofnod mewn un cychwyniad, ${limit} ar y mwyaf`,
  noFiles: 'nid oes angen cofnodion',
  reloaded: (n: number) => `Llwythwyd ${n} offeryn.`,
  freeOf: (free: string, total: string) => `${free} yn rhydd o ${total}`,
};
