// Made from ../sr/mr-import-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Uvoz iz stare verzije programa Files and Folders',
  intro:
    'Preuzima ono što ste izmenili u staroj verziji (files-and-folders-mr): prečice, dugmad, tipove datoteka, obrasce za pretragu, alatke, šeme boja i dva podešavanja.',
  folder: 'Fascikla stare instalacije',
  folderHelp: 'Fascikla repozitorijuma, apps/fnf-api/src/assets ili njena fascikla assets.',
  search: 'Traži',
  searching: 'Traženje…',
  found: (root: string) => `Pronađeno: ${root}`,
  notFound: (path: string) => `U ${path} nije pronađena konfiguracija stare verzije.`,
  areasLegend: 'Šta uvesti',
  areaNames: {
    shortcuts: 'Tasterske prečice',
    buttons: 'Dugmad',
    fileTypes: 'Tipovi datoteka',
    search: 'Obrasci za pretragu',
    tools: 'Alatke',
    colors: 'Šeme boja',
    setup: 'Podešavanja',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Tasterske prečice (${os})`,
  toImport: (n: number) => `za uvoz: ${n}`,
  conflicts: (n: number) => `${n} ${form(n, { one: 'sukob', few: 'sukoba', other: 'sukoba' })}`,
  skipped: (n: number) => `nije preneto: ${n}`,
  unchanged: (n: number) => `neizmenjeno: ${n}`,
  nothingNew: 'ništa novo',
  notFoundArea: 'nije pronađeno',
  details: 'Detalji',
  conflictsHeading: 'Sukobi',
  skippedHeading: 'Nije preneto',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – vaša stavka se zamenjuje`,
  copied: (name: string) => `${name} – već postoji, dodaje se kao kopija`,
  changedSetting: (name: string) => `${name} – vaša vrednost se zamenjuje`,
  reasons: {
    table_navigation: 'navigacioni tasteri sada pripadaju spisku datoteka',
    no_equivalent: 'ova funkcija više ne postoji',
    unknown_action: 'nepoznata radnja',
    never_fired: 'nikada nije radilo u staroj verziji',
    meta_key: 'koristi Windows taster',
    unknown_key: 'nepoznat taster',
    removed: 'uklonjeno u staroj verziji – ostaje kako jeste',
    too_many: 'previše stavki',
    old_script: 'koristi skriptu stare verzije',
    invalid: 'neispravna stavka',
    not_applicable: 'nije potrebno – dijalozi se otvaraju u glavnom prozoru',
    too_big: 'datoteka je prevelika',
    broken: 'datoteka nije ispravna',
    unreadable: 'datoteku nije bilo moguće pročitati',
    invalid_shortcut: 'neispravna prečica',
    reserved: 'rezervisana prečica',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Alatke pokreću programe – proverite ih posle uvoza.',
  modeLegend: 'Pri sukobu',
  merge: 'Spoji – uvoz ima prednost',
  replace: 'Zameni moje stavke u izabranim oblastima',
  modeHelp: 'Šeme boja se uvek dodaju. Alatke: zamena zadržava podešavanje terminala.',
  backupsNote: 'Pored svake datoteke koja se menja čuva se rezervna kopija (.bak).',
  importButton: 'Uvezi',
  close: 'Zatvori',
  confirmTitle: 'Uvesti staru konfiguraciju?',
  confirmConflicts: (n: number) =>
    `${form(n, {
      one: `Menja se ${n} postojeća stavka`,
      few: `Menjaju se ${n} postojeće stavke`,
      other: `Menja se ${n} postojećih stavki`,
    })} (pogledajte „Detalji“). Rezervne kopije se čuvaju pored datoteka.`,
  confirmReplace:
    'Zamena: vaše stavke u izabranim oblastima se odbacuju. Rezervne kopije se čuvaju pored datoteka.',
  importing: 'Uvoženje…',
  done: (areas: string) => `Uvezeno: ${areas}.`,
  doneNothing: 'Ništa nije uvezeno.',
  backups: (n: number) =>
    form(n, {
      one: `Napravljena je ${n} rezervna kopija.`,
      few: `Napravljene su ${n} rezervne kopije.`,
      other: `Napravljeno je ${n} rezervnih kopija.`,
    }),
  partFailed: (part: string, path: string) => `${part}: upisivanje nije uspelo (${path}).`,
  partSkipped: (part: string) =>
    `${part}: preskočeno, jer postojeću datoteku nije bilo moguće pročitati ili pripada novijoj verziji.`,
  sourceChanged:
    'Alatke nisu uvezene: datoteka stare verzije je izmenjena posle pregleda – tražite ponovo.',
  tooManyTools: 'Alatke nisu uvezene: bilo bi previše alatki (najviše 200).',
  valueRefused: (key: string) =>
    `${key} nije promenjeno: uvezena vrednost je prevelika ili neispravna.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} pripada radnji ${owner} – alatka ne dobija prečicu`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Uvoz nije uspeo: ${reason}`,
};
