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
  noEditTool: 'Nije konfiguriran alat „edit” (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `Kopirano: ${n} ${
      what === 'names'
        ? form(n, { one: 'ime', few: 'imena', other: 'imena' })
        : form(n, { one: 'putanja', few: 'putanje', other: 'putanja' })
    }${json ? ' kao JSON' : ''}.`,
  pasteNoFiles: 'U međuspremniku nema datoteka – prvo ih kopirajte u upravitelju datoteka.',
  pasteGone: 'Datoteke iz međuspremnika (više) ne postoje.',
  pasteSameFolder: 'Datoteke iz međuspremnika već su u ovoj fascikli.',
  pasteMissing: (n: number) =>
    `${n} ${form(n, {
      one: 'stavka iz međuspremnika ne postoji i izostavljena je',
      few: 'stavke iz međuspremnika ne postoje i izostavljene su',
      other: 'stavki iz međuspremnika ne postoji i izostavljeno je',
    })}.`,
  toolStarted: (label: string, n: number) =>
    n === 1
      ? `Pokrenuto: ${label}.`
      : `Pokrenuto: ${label}, ${n} ${form(n, { one: 'put', few: 'puta', other: 'puta' })}.`,
  toolsHeading: 'Alati',
  toolsPalette: 'Otvori alatom',
  configTitle: 'Konfiguracija alata',
  configIntro:
    'Alati se konfiguriraju u JSON datoteci (program + lista argumenata, zamjenske oznake {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} po argumentu; ništa ne ide kroz shell). Stavke u starom formatu programa files-and-folders (cmd, para, $file, $dir) pretvaraju se pri učitavanju.',
  configFile: 'Datoteka',
  configNoFile: '(fascikla s konfiguracijom aplikacije nije dostupna)',
  openFile: 'Otvori tools.json',
  reload: 'Učitaj ponovo',
  close: 'Zatvori',
  warnings: 'Problemi',
  perFile: (limit: number) => `jedno pokretanje po stavci, najviše ${limit}`,
  allFiles: (limit: number) => `sve stavke u jednom pokretanju, najviše ${limit}`,
  noFiles: 'stavke nisu potrebne',
  reloaded: (n: number) =>
    `Učitano: ${n} ${form(n, { one: 'alat', few: 'alata', other: 'alata' })}.`,
  freeOf: (free: string, total: string) => `slobodno ${free} od ${total}`,
};
