import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Stasjoner',
  readingDrives: 'Leser stasjoner…',
  noDrives: '(ingen funnet)',
  notReachable: 'kan ikke nås',
  nothingSelected: 'Ingenting er valgt – merk elementer eller sett markøren på ett.',
  noFolder: 'Dette panelet viser ingen mappe.',
  noEditTool: 'Ikke noe verktøy «edit» er konfigurert (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? 'navn' : n === 1 ? 'bane' : 'baner'} kopiert${json ? ' som JSON' : ''}.`,
  pasteNoFiles: 'Utklippstavlen inneholder ingen filer – kopier dem i filbehandleren først.',
  pasteGone: 'Filene på utklippstavlen finnes ikke (lenger).',
  pasteSameFolder: 'Filene på utklippstavlen er allerede i denne mappen.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 element på utklippstavlen finnes ikke og ble utelatt.'
      : `${n} elementer på utklippstavlen finnes ikke og ble utelatt.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} er startet.` : `${label} er startet ${n} ganger.`,
  toolsHeading: 'Verktøy',
  toolsPalette: 'Åpne med verktøy',
  configTitle: 'Konfigurer verktøy',
  configIntro:
    'Verktøy konfigureres i en JSON-fil (program + argumentliste, plassholderne {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} per argument; ingenting går gjennom et skall). Oppføringer i det gamle files-and-folders-formatet (cmd, para, $file, $dir) konverteres ved innlasting.',
  configFile: 'Fil',
  configNoFile: '(appens konfigurasjonsmappe er ikke tilgjengelig)',
  openFile: 'Åpne tools.json',
  reload: 'Last inn på nytt',
  close: 'Lukk',
  warnings: 'Problemer',
  perFile: (limit: number) => `én start per element, maks. ${limit}`,
  allFiles: (limit: number) => `alle elementer i én start, maks. ${limit}`,
  noFiles: 'trenger ingen elementer',
  reloaded: (n: number) => `${n} verktøy lastet inn.`,
  freeOf: (free: string, total: string) => `${free} ledig av ${total}`,
};
