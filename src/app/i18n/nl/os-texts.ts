import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Schijven',
  readingDrives: 'Schijven lezen…',
  noDrives: '(geen gevonden)',
  notReachable: 'niet bereikbaar',
  nothingSelected: 'Niets geselecteerd – markeer items of plaats de cursor op een item.',
  noFolder: 'Dit paneel toont geen map.',
  noEditTool: 'Er is geen hulpprogramma “edit” geconfigureerd (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? (n === 1 ? 'naam' : 'namen') : n === 1 ? 'pad' : 'paden'}${json ? ' als JSON' : ''} gekopieerd.`,
  pasteNoFiles: 'Het klembord bevat geen bestanden – kopieer ze eerst in de bestandsbeheerder.',
  pasteGone: 'De bestanden op het klembord bestaan niet (meer).',
  pasteSameFolder: 'De bestanden op het klembord staan al in deze map.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 item op het klembord bestaat niet en is weggelaten.'
      : `${n} items op het klembord bestaan niet en zijn weggelaten.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} gestart.` : `${label} ${n} keer gestart.`,
  toolsHeading: 'Hulpprogramma’s',
  toolsPalette: 'Openen met hulpprogramma',
  configTitle: 'Hulpprogramma’s configureren',
  configIntro:
    'Hulpprogramma’s worden geconfigureerd in een JSON-bestand (programma + lijst met argumenten, plaatsaanduidingen {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} per argument; niets loopt via een shell). Vermeldingen in de oude indeling van files-and-folders (cmd, para, $file, $dir) worden bij het laden omgezet.',
  configFile: 'Bestand',
  configNoFile: '(configuratiemap van de app niet beschikbaar)',
  openFile: 'tools.json openen',
  reload: 'Opnieuw laden',
  close: 'Sluiten',
  warnings: 'Problemen',
  perFile: (limit: number) => `één start per item, max. ${limit}`,
  allFiles: (limit: number) => `alle items in één start, max. ${limit}`,
  noFiles: 'geen items nodig',
  reloaded: (n: number) => `${n} ${n === 1 ? 'hulpprogramma' : 'hulpprogramma’s'} geladen.`,
  freeOf: (free: string, total: string) => `${free} vrij van ${total}`,
};
