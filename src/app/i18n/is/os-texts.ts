import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Drif',
  readingDrives: 'Les drif…',
  noDrives: '(ekkert fannst)',
  notReachable: 'næst ekki samband',
  nothingSelected: 'Ekkert valið – merktu atriði eða settu bendilinn á eitt.',
  noFolder: 'Þetta spjald sýnir enga möppu.',
  noEditTool: 'Ekkert verkfæri „edit“ er uppsett (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${
      what === 'names'
        ? form(n, { one: 'nafn afritað', other: 'nöfn afrituð' })
        : form(n, { one: 'slóð afrituð', other: 'slóðir afritaðar' })
    }${json ? ' sem JSON' : ''}.`,
  pasteNoFiles: 'Engar skrár eru á klippispjaldinu – afritaðu þær fyrst í skráastjóranum.',
  pasteGone: 'Skrárnar á klippispjaldinu eru ekki (lengur) til.',
  pasteSameFolder: 'Skrárnar á klippispjaldinu eru þegar í þessari möppu.',
  pasteMissing: (n: number) =>
    `${n} atriði á klippispjaldinu ${form(n, { one: 'er ekki til og var ekki tekið með', other: 'eru ekki til og voru ekki tekin með' })}.`,
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `${label} ræst.`
      : `${label} ræst ${n} ${form(n, { one: 'sinni', other: 'sinnum' })}.`,
  toolsHeading: 'Verkfæri',
  toolsPalette: 'Opna með verkfæri',
  configTitle: 'Stillingar verkfæra',
  configIntro:
    'Verkfæri eru stillt í JSON-skrá (forrit + listi viðfanga, staðgenglarnir {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} í hverju viðfangi; ekkert fer í gegnum skel). Færslum á gamla files-and-folders-sniðinu (cmd, para, $file, $dir) er breytt þegar þeim er hlaðið inn.',
  configFile: 'Skrá',
  configNoFile: '(stillingamappa forritsins er ekki tiltæk)',
  openFile: 'Opna tools.json',
  reload: 'Endurlesa',
  close: 'Loka',
  warnings: 'Vandamál',
  perFile: (limit: number) => `ein ræsing fyrir hvert atriði, hámark ${limit}`,
  allFiles: (limit: number) => `öll atriði í einni ræsingu, hámark ${limit}`,
  noFiles: 'engin atriði nauðsynleg',
  reloaded: (n: number) => `${n} verkfæri hlaðið inn.`,
  freeOf: (free: string, total: string) => `${free} laust af ${total}`,
};
