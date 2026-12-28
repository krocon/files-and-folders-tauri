import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { conflicts, form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Uvoz iz programa Files and Folders (stara verzija)',
  intro:
    'Preuzima ono što ste promijenili u staroj verziji (files-and-folders-mr): prečice, dugmad, vrste datoteka, uzorke pretrage, alate, šeme boja i dvije postavke.',
  folder: 'Fascikla stare instalacije',
  folderHelp: 'Fascikla repozitorija, apps/fnf-api/src/assets ili njena fascikla assets.',
  search: 'Traži',
  searching: 'Traženje…',
  found: (root: string) => `Pronađeno: ${root}`,
  notFound: (path: string) => `U ${path} nije pronađena konfiguracija stare verzije.`,
  areasLegend: 'Šta uvesti',
  areaNames: {
    shortcuts: 'Prečice na tastaturi',
    buttons: 'Dugmad',
    fileTypes: 'Vrste datoteka',
    search: 'Uzorci pretrage',
    tools: 'Alati',
    colors: 'Šeme boja',
    setup: 'Postavke',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Prečice na tastaturi (${os})`,
  toImport: (n: number) => `za uvoz: ${n}`,
  conflicts: (n: number) => conflicts(n),
  skipped: (n: number) => `nije preneseno: ${n}`,
  unchanged: (n: number) => `nepromijenjeno: ${n}`,
  nothingNew: 'ništa novo',
  notFoundArea: 'nije pronađeno',
  details: 'Detalji',
  conflictsHeading: 'Sukobi',
  skippedHeading: 'Nije preneseno',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – vaša vlastita stavka se zamjenjuje`,
  copied: (name: string) => `${name} – već postoji, dodaje se kao kopija`,
  changedSetting: (name: string) => `${name} – vaša vlastita vrijednost se zamjenjuje`,
  reasons: {
    table_navigation: 'navigacijske tipke sada pripadaju listi datoteka',
    no_equivalent: 'ova funkcija više ne postoji',
    unknown_action: 'nepoznata akcija',
    never_fired: 'nikada nije radilo u staroj verziji',
    meta_key: 'koristi Windows tipku',
    unknown_key: 'nepoznata tipka',
    removed: 'uklonjeno u staroj verziji – ostaje kako jeste',
    too_many: 'previše stavki',
    old_script: 'koristi skriptu stare verzije',
    invalid: 'neispravna stavka',
    not_applicable: 'nije potrebno – dijalozi se otvaraju u glavnom prozoru',
    too_big: 'datoteka je prevelika',
    broken: 'datoteka nije ispravna',
    unreadable: 'datoteku nije moguće pročitati',
    invalid_shortcut: 'neispravna prečica',
    reserved: 'rezervirana prečica',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Alati pokreću programe – provjerite ih nakon uvoza.',
  modeLegend: 'Kod sukoba',
  merge: 'Spoji – uvoz ima prednost',
  replace: 'Zamijeni moje vlastite stavke u izabranim područjima',
  modeHelp: 'Šeme boja se uvijek dodaju. Alati: zamjena zadržava postavku terminala.',
  backupsNote: 'Uz svaku datoteku koja se mijenja čuva se rezervna kopija (.bak).',
  importButton: 'Uvezi',
  close: 'Zatvori',
  confirmTitle: 'Uvesti staru konfiguraciju?',
  confirmConflicts: (n: number) =>
    `${n} ${form(n, {
      one: 'postojeća stavka se mijenja',
      few: 'postojeće stavke se mijenjaju',
      other: 'postojećih stavki se mijenja',
    })} (pogledajte „Detalji”). Rezervne kopije se čuvaju uz datoteke.`,
  confirmReplace:
    'Zamjena: vaše vlastite stavke u izabranim područjima se odbacuju. Rezervne kopije se čuvaju uz datoteke.',
  importing: 'Uvoz…',
  done: (areas: string) => `Uvezeno: ${areas}.`,
  doneNothing: 'Ništa nije uvezeno.',
  backups: (n: number) => `Napravljeno rezervnih kopija: ${n}.`,
  partFailed: (part: string, path: string) => `${part}: zapisivanje nije uspjelo (${path}).`,
  partSkipped: (part: string) =>
    `${part}: preskočeno, jer postojeću datoteku nije moguće pročitati ili pripada novijoj verziji.`,
  sourceChanged:
    'Alati nisu uvezeni: datoteka stare verzije promijenila se nakon pregleda – tražite ponovo.',
  tooManyTools: 'Alati nisu uvezeni: bilo bi ih previše (najviše 200).',
  valueRefused: (key: string) =>
    `${key} nije promijenjeno: uvezena vrijednost je prevelika ili neispravna.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} već koristi ${owner} – alat ne dobija prečicu`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Uvoz nije uspio: ${reason}`,
};
