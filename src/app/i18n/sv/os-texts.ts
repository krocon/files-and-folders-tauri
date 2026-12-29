import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Enheter',
  readingDrives: 'Läser enheter…',
  noDrives: '(inga hittades)',
  notReachable: 'kan inte nås',
  nothingSelected: 'Inget är valt – markera objekt eller placera markören på ett.',
  noFolder: 'Den här panelen visar ingen mapp.',
  noEditTool: 'Inget verktyg ”edit” är konfigurerat (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${what === 'names' ? 'namn har kopierats' : n === 1 ? 'sökväg har kopierats' : 'sökvägar har kopierats'}${json ? ' som JSON' : ''}.`,
  pasteNoFiles: 'Urklipp innehåller inga filer – kopiera dem i filhanteraren först.',
  pasteGone: 'Filerna i Urklipp finns inte (längre).',
  pasteSameFolder: 'Filerna i Urklipp finns redan i den här mappen.',
  pasteMissing: (n: number) => `${n} objekt i Urklipp finns inte och har utelämnats.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} har startats.` : `${label} har startats ${n} gånger.`,
  toolsHeading: 'Verktyg',
  toolsPalette: 'Öppna med verktyg',
  configTitle: 'Konfigurera verktyg',
  configIntro:
    'Verktyg konfigureras i en JSON-fil (program + argumentlista, platshållarna {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} per argument; inget går genom ett skal). Poster i det gamla files-and-folders-formatet (cmd, para, $file, $dir) konverteras vid inläsningen.',
  configFile: 'Fil',
  configNoFile: '(appens konfigurationsmapp är inte tillgänglig)',
  openFile: 'Öppna tools.json',
  reload: 'Läs in igen',
  close: 'Stäng',
  warnings: 'Problem',
  perFile: (limit: number) => `en start per objekt, högst ${limit}`,
  allFiles: (limit: number) => `alla objekt i en start, högst ${limit}`,
  noFiles: 'inga objekt behövs',
  reloaded: (n: number) => `${n} verktyg har lästs in.`,
  freeOf: (free: string, total: string) => `${free} ledigt av ${total}`,
};
