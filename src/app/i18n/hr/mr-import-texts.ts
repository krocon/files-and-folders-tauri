import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts as conflictCount, form } from './words';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Uvoz iz aplikacije Files and Folders (stara verzija)',
  intro:
    'Preuzima ono što ste promijenili u staroj verziji (files-and-folders-mr): prečace, gumbe, vrste datoteka, uzorke pretraživanja, alate, sheme boja i dvije postavke.',
  folder: 'Mapa stare instalacije',
  folderHelp: 'Mapa repozitorija, apps/fnf-api/src/assets ili njezina mapa assets.',
  search: 'Traži',
  searching: 'Traženje…',
  found: (root) => `Pronađeno: ${root}`,
  notFound: (path) => `U ${path} nije pronađena konfiguracija stare verzije.`,
  areasLegend: 'Što uvesti',
  areaNames: {
    shortcuts: 'Tipkovnički prečaci',
    buttons: 'Gumbi',
    fileTypes: 'Vrste datoteka',
    search: 'Uzorci pretraživanja',
    tools: 'Alati',
    colors: 'Sheme boja',
    setup: 'Postavke',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os) => `Tipkovnički prečaci (${os})`,
  toImport: (n) => `za uvoz: ${n}`,
  conflicts: (n) => conflictCount(n),
  skipped: (n) => `nije preneseno: ${n}`,
  unchanged: (n) => `nepromijenjeno: ${n}`,
  nothingNew: 'ništa novo',
  notFoundArea: 'nije pronađeno',
  details: 'Pojedinosti',
  conflictsHeading: 'Sukobi',
  skippedHeading: 'Nije preneseno',
  shortcutConflict: (shortcut, from, to) => `${shortcut}: ${from} → ${to}`,
  replaced: (name) => `${name} – vaša vlastita stavka bit će zamijenjena`,
  copied: (name) => `${name} – već postoji, dodaje se kao kopija`,
  changedSetting: (name) => `${name} – vaša vlastita vrijednost bit će zamijenjena`,
  reasons: {
    table_navigation: 'tipke za navigaciju sada pripadaju popisu datoteka',
    no_equivalent: 'ova funkcija više ne postoji',
    unknown_action: 'nepoznata radnja',
    never_fired: 'u staroj verziji nikad nije radilo',
    meta_key: 'upotrebljava tipku Windows',
    unknown_key: 'nepoznata tipka',
    removed: 'uklonjeno u staroj verziji – ostaje kako jest',
    too_many: 'previše stavki',
    old_script: 'upotrebljava skriptu stare verzije',
    invalid: 'nevaljana stavka',
    not_applicable: 'nije potrebno – dijalozi se otvaraju u glavnom prozoru',
    too_big: 'datoteka je prevelika',
    broken: 'datoteka nije valjana',
    unreadable: 'datoteka se nije mogla pročitati',
    invalid_shortcut: 'nevaljan prečac',
    reserved: 'rezerviran prečac',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Alati pokreću programe – provjerite ih nakon uvoza.',
  modeLegend: 'Pri sukobima',
  merge: 'Spoji – uvoz ima prednost',
  replace: 'Zamijeni moje vlastite stavke u odabranim područjima',
  modeHelp: 'Sheme boja uvijek se dodaju. Alati: zamjena zadržava postavku terminala.',
  backupsNote: 'Uz svaku datoteku koja se mijenja čuva se sigurnosna kopija (.bak).',
  importButton: 'Uvezi',
  close: 'Zatvori',
  confirmTitle: 'Uvesti staru konfiguraciju?',
  confirmConflicts: (n) =>
    `${n} ${form(n, { one: 'postojeća stavka se mijenja', few: 'postojeće stavke se mijenjaju', other: 'postojećih stavki se mijenja' })} (pogledajte „Pojedinosti”). Sigurnosne kopije čuvaju se uz datoteke.`,
  confirmReplace:
    'Zamjena: vaše vlastite stavke u odabranim područjima bit će odbačene. Sigurnosne kopije čuvaju se uz datoteke.',
  importing: 'Uvoz…',
  done: (areas) => `Uvezeno: ${areas}.`,
  doneNothing: 'Ništa nije uvezeno.',
  backups: (n) =>
    `${n} ${form(n, { one: 'sigurnosna kopija izrađena', few: 'sigurnosne kopije izrađene', other: 'sigurnosnih kopija izrađeno' })}.`,
  partFailed: (part, path) => `${part}: nije se moglo zapisati (${path}).`,
  partSkipped: (part) =>
    `${part}: preskočeno jer se postojeća datoteka nije mogla pročitati ili pripada novijoj verziji.`,
  sourceChanged:
    'Alati nisu uvezeni: datoteka stare verzije promijenila se nakon pretpregleda – tražite ponovno.',
  tooManyTools: 'Alati nisu uvezeni: bilo bi previše alata (najviše 200).',
  valueRefused: (key) =>
    `${key} nije promijenjeno: uvezena vrijednost je prevelika ili nije valjana.`,
  toolShortcut: (tool, shortcut, owner) =>
    `${tool}: ${shortcut} pripada radnji ${owner} – alat ne dobiva prečac`,
  colorFailed: (name, reason) => `${name}: ${reason}`,
  failed: (reason) => `Uvoz nije uspio: ${reason}`,
};
