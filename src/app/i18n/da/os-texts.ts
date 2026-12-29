import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Drev',
  readingDrives: 'Læser drev…',
  noDrives: '(ingen fundet)',
  notReachable: 'kan ikke nås',
  nothingSelected: 'Intet er valgt – markér elementer, eller sæt markøren på et.',
  noFolder: 'Dette panel viser ingen mappe.',
  noEditTool: 'Der er ikke konfigureret noget værktøj ”edit” (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? (n === 1 ? 'navn' : 'navne') : n === 1 ? 'sti' : 'stier'} kopieret${json ? ' som JSON' : ''}.`,
  pasteNoFiles: 'Der er ingen filer i udklipsholderen – kopiér dem først i filhåndteringen.',
  pasteGone: 'Filerne i udklipsholderen findes ikke (længere).',
  pasteSameFolder: 'Filerne i udklipsholderen ligger allerede i denne mappe.',
  pasteMissing: (n: number) =>
    `${n} ${n === 1 ? 'element' : 'elementer'} i udklipsholderen findes ikke og blev udeladt.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} startet.` : `${label} startet ${n} gange.`,
  toolsHeading: 'Værktøjer',
  toolsPalette: 'Åbn med værktøj',
  configTitle: 'Konfiguration af værktøjer',
  configIntro:
    'Værktøjer konfigureres i en JSON-fil (program + argumentliste, pladsholderne {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} pr. argument; intet går gennem en shell). Poster i det gamle files-and-folders-format (cmd, para, $file, $dir) konverteres ved indlæsning.',
  configFile: 'Fil',
  configNoFile: '(appens konfigurationsmappe er ikke tilgængelig)',
  openFile: 'Åbn tools.json',
  reload: 'Genindlæs',
  close: 'Luk',
  warnings: 'Problemer',
  perFile: (limit: number) => `én start pr. element, højst ${limit}`,
  allFiles: (limit: number) => `alle elementer i én start, højst ${limit}`,
  noFiles: 'kræver ingen elementer',
  reloaded: (n: number) => `${n} ${n === 1 ? 'værktøj' : 'værktøjer'} indlæst.`,
  freeOf: (free: string, total: string) => `${free} ledig af ${total}`,
};
