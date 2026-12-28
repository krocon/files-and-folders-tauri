// Made from ../sr/os-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Diskovi',
  readingDrives: 'Čitanje diskova…',
  noDrives: '(nijedan nije pronađen)',
  notReachable: 'nije dostupno',
  nothingSelected: 'Ništa nije izabrano – označite stavke ili postavite kursor na neku.',
  noFolder: 'Ovaj panel ne prikazuje fasciklu.',
  noEditTool: 'Alatka „edit“ nije konfigurisana (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? form(n, {
            one: `Kopirano je ${n} ime`,
            few: `Kopirana su ${n} imena`,
            other: `Kopirano je ${n} imena`,
          })
        : form(n, {
            one: `Kopirana je ${n} putanja`,
            few: `Kopirane su ${n} putanje`,
            other: `Kopirano je ${n} putanja`,
          })
    }${json ? ' kao JSON' : ''}.`,
  pasteNoFiles: 'U ostavi nema datoteka – najpre ih kopirajte u menadžeru datoteka.',
  pasteGone: 'Datoteke iz ostave (više) ne postoje.',
  pasteSameFolder: 'Datoteke iz ostave su već u ovoj fascikli.',
  pasteMissing: (n: number) =>
    form(n, {
      one: `${n} stavka iz ostave ne postoji i izostavljena je.`,
      few: `${n} stavke iz ostave ne postoje i izostavljene su.`,
      other: `${n} stavki iz ostave ne postoji i izostavljeno je.`,
    }),
  toolStarted: (label: string, n: number) =>
    n === 1 ? `Pokrenuto: ${label}.` : `Pokrenuto: ${label}, ${n} puta.`,
  toolsHeading: 'Alatke',
  toolsPalette: 'Otvori pomoću alatke',
  configTitle: 'Konfiguracija alatki',
  configIntro:
    'Alatke se konfigurišu u JSON datoteci (program + lista argumenata, čuvari mesta {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} po argumentu; ništa ne ide kroz ljusku). Stavke u starom formatu programa files-and-folders (cmd, para, $file, $dir) pretvaraju se pri učitavanju.',
  configFile: 'Datoteka',
  configNoFile: '(fascikla sa konfiguracijom aplikacije nije dostupna)',
  openFile: 'Otvori tools.json',
  reload: 'Učitaj ponovo',
  close: 'Zatvori',
  warnings: 'Problemi',
  perFile: (limit: number) => `jedno pokretanje po stavci, najviše ${limit}`,
  allFiles: (limit: number) => `sve stavke u jednom pokretanju, najviše ${limit}`,
  noFiles: 'stavke nisu potrebne',
  reloaded: (n: number) =>
    form(n, {
      one: `Učitana je ${n} alatka.`,
      few: `Učitane su ${n} alatke.`,
      other: `Učitano je ${n} alatki.`,
    }),
  freeOf: (free: string, total: string) => `${free} slobodno od ${total}`,
};
