import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of design 011 (central for prompt 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Pogoni',
  readingDrives: 'Čitanje pogona…',
  noDrives: '(nijedan nije pronađen)',
  notReachable: 'nedostupno',
  nothingSelected: 'Ništa nije odabrano – označite stavke ili postavite kursor na neku stavku.',
  noFolder: 'Ovaj panel ne prikazuje mapu.',
  noEditTool: 'Alat „edit” nije konfiguriran (tools.json).',
  copied: (n, what, json) =>
    `${n} ${
      what === 'names'
        ? form(n, { one: 'naziv kopiran', few: 'naziva kopirana', other: 'naziva kopirano' })
        : form(n, { one: 'putanja kopirana', few: 'putanje kopirane', other: 'putanja kopirano' })
    }${json ? ' kao JSON' : ''}.`,
  pasteNoFiles: 'U međuspremniku nema datoteka – najprije ih kopirajte u upravitelju datoteka.',
  pasteGone: 'Datoteke iz međuspremnika (više) ne postoje.',
  pasteSameFolder: 'Datoteke iz međuspremnika već su u ovoj mapi.',
  pasteMissing: (n) =>
    `${n} ${form(n, { one: 'stavka iz međuspremnika ne postoji i izostavljena je', few: 'stavke iz međuspremnika ne postoje i izostavljene su', other: 'stavki iz međuspremnika ne postoji i izostavljeno je' })}.`,
  toolStarted: (label, n) =>
    n === 1
      ? `${label}: pokrenuto.`
      : `${label}: pokrenuto ${n} ${form(n, { one: 'put', other: 'puta' })}.`,
  toolsHeading: 'Alati',
  toolsPalette: 'Otvori alatom',
  configTitle: 'Konfiguracija alata',
  configIntro:
    'Alati se konfiguriraju u JSON datoteci (program + popis argumenata, rezervirana mjesta {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} po argumentu; ništa ne prolazi kroz ljusku). Stavke u starom formatu files-and-folders (cmd, para, $file, $dir) pretvaraju se pri učitavanju.',
  configFile: 'Datoteka',
  configNoFile: '(mapa konfiguracije aplikacije nije dostupna)',
  openFile: 'Otvori tools.json',
  reload: 'Ponovno učitaj',
  close: 'Zatvori',
  warnings: 'Problemi',
  perFile: (limit) => `jedno pokretanje po stavci, najviše ${limit}`,
  allFiles: (limit) => `sve stavke u jednom pokretanju, najviše ${limit}`,
  noFiles: 'stavke nisu potrebne',
  reloaded: (n) =>
    `${n} ${form(n, { one: 'alat učitan', few: 'alata učitana', other: 'alata učitano' })}.`,
  freeOf: (free, total) => `slobodno ${free} od ${total}`,
};
