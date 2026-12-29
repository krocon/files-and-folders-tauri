import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty propojení se systémem. */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Disky',
  readingDrives: 'Načítání disků…',
  noDrives: '(žádné nenalezeny)',
  notReachable: 'nedostupný',
  nothingSelected: 'Nic není vybráno – označte položky nebo na některou umístěte kurzor.',
  noFolder: 'Tento panel nezobrazuje žádnou složku.',
  noEditTool: 'Není nakonfigurován nástroj „edit“ (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? `${form(n, { one: 'Zkopírován', few: 'Zkopírovány', other: 'Zkopírováno' })} ${n} ${form(n, { one: 'název', few: 'názvy', other: 'názvů' })}`
        : `${form(n, { one: 'Zkopírována', few: 'Zkopírovány', other: 'Zkopírováno' })} ${n} ${form(n, { one: 'cesta', few: 'cesty', other: 'cest' })}`
    }${json ? ' jako JSON' : ''}.`,
  pasteNoFiles: 'Schránka neobsahuje žádné soubory – nejprve je zkopírujte ve správci souborů.',
  pasteGone: 'Soubory ve schránce (už) neexistují.',
  pasteSameFolder: 'Soubory ve schránce už v této složce jsou.',
  pasteMissing: (n: number) =>
    `${n} ${form(n, { one: 'položka ve schránce neexistuje a byla vynechána', few: 'položky ve schránce neexistují a byly vynechány', other: 'položek ve schránce neexistuje a bylo vynecháno' })}.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} – spuštěno.` : `${label} – spuštěno ${n}krát.`,
  toolsHeading: 'Nástroje',
  toolsPalette: 'Otevřít nástrojem',
  configTitle: 'Konfigurace nástrojů',
  configIntro:
    'Nástroje se konfigurují v souboru JSON (program + seznam argumentů, zástupné symboly {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} v každém argumentu; nic neběží přes shell). Položky ve starém formátu files-and-folders (cmd, para, $file, $dir) se při načtení převedou.',
  configFile: 'Soubor',
  configNoFile: '(složka konfigurace aplikace není dostupná)',
  openFile: 'Otevřít tools.json',
  reload: 'Načíst znovu',
  close: 'Zavřít',
  warnings: 'Problémy',
  perFile: (limit: number) => `jedno spuštění na položku, max. ${limit}`,
  allFiles: (limit: number) => `všechny položky v jednom spuštění, max. ${limit}`,
  noFiles: 'nevyžaduje žádné položky',
  reloaded: (n: number) =>
    `${form(n, { one: 'Načten', few: 'Načteny', other: 'Načteno' })} ${n} ${form(n, { one: 'nástroj', few: 'nástroje', other: 'nástrojů' })}.`,
  freeOf: (free: string, total: string) => `${free} volných z ${total}`,
};
