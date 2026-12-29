import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importo nga Files and Folders (versioni i vjetër)',
  intro:
    'Merr ato që keni ndryshuar në versionin e vjetër (files-and-folders-mr): shkurtoret, butonat, llojet e skedarëve, modelet e kërkimit, mjetet, skemat e ngjyrave dhe dy cilësime.',
  folder: 'Dosja e instalimit të vjetër',
  folderHelp: 'Dosja e depos së kodit, apps/fnf-api/src/assets ose dosja e saj assets.',
  search: 'Kërko',
  searching: 'Po kërkohet…',
  found: (root: string) => `U gjet: ${root}`,
  notFound: (path: string) => `Në ${path} nuk u gjet asnjë konfigurim i versionit të vjetër.`,
  areasLegend: 'Çfarë të importohet',
  areaNames: {
    shortcuts: 'Shkurtoret e tastierës',
    buttons: 'Butonat',
    fileTypes: 'Llojet e skedarëve',
    search: 'Modelet e kërkimit',
    tools: 'Mjetet',
    colors: 'Skemat e ngjyrave',
    setup: 'Cilësimet',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Shkurtoret e tastierës (${os})`,
  toImport: (n: number) => `${n} për import`,
  conflicts: (n: number) => (n === 1 ? '1 konflikt' : `${n} konflikte`),
  skipped: (n: number) => `${n} pa u transferuar`,
  unchanged: (n: number) => `${n} pa ndryshim`,
  nothingNew: 'asgjë e re',
  notFoundArea: 'nuk u gjet',
  details: 'Detajet',
  conflictsHeading: 'Konfliktet',
  skippedHeading: 'Të patransferuara',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – zëri juaj zëvendësohet`,
  copied: (name: string) => `${name} – ekziston tashmë, u shtua si kopje`,
  changedSetting: (name: string) => `${name} – vlera juaj zëvendësohet`,
  reasons: {
    table_navigation: 'tastet e lundrimit tani i përkasin listës së skedarëve',
    no_equivalent: 'ky funksion nuk ekziston më',
    unknown_action: 'veprim i panjohur',
    never_fired: 'nuk ka funksionuar kurrë në versionin e vjetër',
    meta_key: 'përdor tastin Windows',
    unknown_key: 'tast i panjohur',
    removed: 'e hequr në versionin e vjetër – mbetet siç është',
    too_many: 'tepër shumë zëra',
    old_script: 'përdor një skript të versionit të vjetër',
    invalid: 'zë i pavlefshëm',
    not_applicable: 'nuk nevojitet – dialogët hapen në dritaren kryesore',
    too_big: 'skedari është tepër i madh',
    broken: 'skedari është i pavlefshëm',
    unreadable: 'skedari nuk u lexua dot',
    invalid_shortcut: 'shkurtore e pavlefshme',
    reserved: 'shkurtore e rezervuar',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Mjetet nisin programe – kontrollojini pas importimit.',
  modeLegend: 'Në rast konflikti',
  merge: 'Bashko – ka përparësi importi',
  replace: 'Zëvendëso zërat e mi në zonat e zgjedhura',
  modeHelp:
    'Skemat e ngjyrave gjithmonë shtohen. Mjetet: zëvendësimi e ruan cilësimin e terminalit.',
  backupsNote: 'Pranë çdo skedari që ndryshon ruhet një kopje rezervë (.bak).',
  importButton: 'Importo',
  close: 'Mbyll',
  confirmTitle: 'Të importohet konfigurimi i vjetër?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Ndryshon 1 zë ekzistues' : `Ndryshojnë ${n} zëra ekzistues`} (shihni „Detajet“). Kopjet rezervë ruhen pranë skedarëve.`,
  confirmReplace:
    'Zëvendësim: zërat tuaj në zonat e zgjedhura hiqen. Kopjet rezervë ruhen pranë skedarëve.',
  importing: 'Po importohet…',
  done: (areas: string) => `U importua: ${areas}.`,
  doneNothing: 'Nuk u importua asgjë.',
  backups: (n: number) => (n === 1 ? 'U krijua 1 kopje rezervë.' : `U krijuan ${n} kopje rezervë.`),
  partFailed: (part: string, path: string) => `${part}: nuk u shkrua dot (${path}).`,
  partSkipped: (part: string) =>
    `${part}: u kapërcye – skedari ekzistues nuk u lexua dot ose i përket një versioni më të ri.`,
  sourceChanged:
    'Mjetet nuk u importuan: skedari i versionit të vjetër ndryshoi pas pamjes paraprake – kërkoni përsëri.',
  tooManyTools: 'Mjetet nuk u importuan: do të bëheshin tepër shumë (të shumtën 200).',
  valueRefused: (key: string) =>
    `${key} nuk u ndryshua: vlera e importuar është tepër e madhe ose e pavlefshme.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} i përket ${owner} – mjeti nuk merr shkurtore`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importimi dështoi: ${reason}`,
};
