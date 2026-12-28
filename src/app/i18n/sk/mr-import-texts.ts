import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Import z Files and Folders (stará verzia)',
  intro:
    'Prevezme to, čo ste zmenili v starej verzii (files-and-folders-mr): skratky, tlačidlá, typy súborov, vzory hľadania, nástroje, farebné schémy a dve nastavenia.',
  folder: 'Priečinok starej inštalácie',
  folderHelp: 'Priečinok repozitára, apps/fnf-api/src/assets alebo jeho priečinok assets.',
  search: 'Hľadať',
  searching: 'Hľadá sa…',
  found: (root: string) => `Nájdené: ${root}`,
  notFound: (path: string) => `V ${path} sa nenašla žiadna konfigurácia starej verzie.`,
  areasLegend: 'Čo importovať',
  areaNames: {
    shortcuts: 'Klávesové skratky',
    buttons: 'Tlačidlá',
    fileTypes: 'Typy súborov',
    search: 'Vzory hľadania',
    tools: 'Nástroje',
    colors: 'Farebné schémy',
    setup: 'Nastavenia',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Klávesové skratky (${os})`,
  toImport: (n: number) => `${n} na import`,
  conflicts: (n: number) =>
    `${n} ${form(n, { one: 'konflikt', few: 'konflikty', other: 'konfliktov' })}`,
  skipped: (n: number) => `neprenesené: ${n}`,
  unchanged: (n: number) => `nezmenené: ${n}`,
  nothingNew: 'nič nové',
  notFoundArea: 'nenájdené',
  details: 'Podrobnosti',
  conflictsHeading: 'Konflikty',
  skippedHeading: 'Neprenesené',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – vaša vlastná položka sa nahradí`,
  copied: (name: string) => `${name} – už existuje, pridá sa ako kópia`,
  changedSetting: (name: string) => `${name} – vaša vlastná hodnota sa nahradí`,
  reasons: {
    table_navigation: 'navigačné klávesy teraz patria zoznamu súborov',
    no_equivalent: 'táto funkcia už neexistuje',
    unknown_action: 'neznáma akcia',
    never_fired: 'v starej verzii nikdy nefungovala',
    meta_key: 'používa kláves Windows',
    unknown_key: 'neznámy kláves',
    removed: 'v starej verzii odobraná – zostane, ako je',
    too_many: 'príliš veľa položiek',
    old_script: 'používa skript starej verzie',
    invalid: 'neplatná položka',
    not_applicable: 'nepotrebné – dialógové okná sa otvárajú v hlavnom okne',
    too_big: 'súbor je príliš veľký',
    broken: 'súbor je neplatný',
    unreadable: 'súbor sa nepodarilo prečítať',
    invalid_shortcut: 'neplatná skratka',
    reserved: 'vyhradená skratka',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Nástroje spúšťajú programy – po importe ich skontrolujte.',
  modeLegend: 'Pri konfliktoch',
  merge: 'Zlúčiť – prednosť má import',
  replace: 'Nahradiť moje vlastné položky vo vybraných oblastiach',
  modeHelp: 'Farebné schémy sa vždy pridajú. Nástroje: nahradenie zachová nastavenie terminálu.',
  backupsNote: 'Vedľa každého zmeneného súboru zostane záloha (.bak).',
  importButton: 'Importovať',
  close: 'Zavrieť',
  confirmTitle: 'Importovať starú konfiguráciu?',
  confirmConflicts: (n: number) =>
    `${form(n, {
      one: `Zmení sa ${n} existujúca položka`,
      few: `Zmenia sa ${n} existujúce položky`,
      other: `Zmení sa ${n} existujúcich položiek`,
    })} (pozrite „Podrobnosti“). Zálohy zostanú vedľa súborov.`,
  confirmReplace:
    'Nahradiť: vaše vlastné položky vo vybraných oblastiach sa zahodia. Zálohy zostanú vedľa súborov.',
  importing: 'Importuje sa…',
  done: (areas: string) => `Importované: ${areas}.`,
  doneNothing: 'Nič sa neimportovalo.',
  backups: (n: number) =>
    form(n, {
      one: `Vytvorená ${n} záloha.`,
      few: `Vytvorené ${n} zálohy.`,
      other: `Vytvorených ${n} záloh.`,
    }),
  partFailed: (part: string, path: string) => `${part}: nepodarilo sa zapísať (${path}).`,
  partSkipped: (part: string) =>
    `${part}: vynechané – existujúci súbor sa nepodarilo prečítať alebo patrí novšej verzii.`,
  sourceChanged:
    'Nástroje sa neimportovali: súbor starej verzie sa po náhľade zmenil – hľadajte znova.',
  tooManyTools: 'Nástroje sa neimportovali: bolo by ich príliš veľa (najviac 200).',
  valueRefused: (key: string) =>
    `${key}: bez zmeny – importovaná hodnota je príliš veľká alebo neplatná.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} patrí akcii ${owner} – nástroj nedostane skratku`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Import zlyhal: ${reason}`,
};
