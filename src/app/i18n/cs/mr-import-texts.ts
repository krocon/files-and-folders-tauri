import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty importu staré konfigurace. */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Import z Files and Folders (stará verze)',
  intro:
    'Převezme, co jste změnili ve staré verzi (files-and-folders-mr): zkratky, tlačítka, typy souborů, vzory hledání, nástroje, barevná schémata a dvě nastavení.',
  folder: 'Složka staré instalace',
  folderHelp: 'Složka repozitáře, apps/fnf-api/src/assets nebo její složka assets.',
  search: 'Hledat',
  searching: 'Hledání…',
  found: (root: string) => `Nalezeno: ${root}`,
  notFound: (path: string) => `V ${path} nebyla nalezena žádná konfigurace staré verze.`,
  areasLegend: 'Co importovat',
  areaNames: {
    shortcuts: 'Klávesové zkratky',
    buttons: 'Tlačítka',
    fileTypes: 'Typy souborů',
    search: 'Vzory hledání',
    tools: 'Nástroje',
    colors: 'Barevná schémata',
    setup: 'Nastavení',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Klávesové zkratky (${os})`,
  toImport: (n: number) => `${n} k importu`,
  conflicts: (n: number) =>
    `${n} ${form(n, { one: 'konflikt', few: 'konflikty', other: 'konfliktů' })}`,
  skipped: (n: number) => `${n} nepřevzato`,
  unchanged: (n: number) => `${n} beze změny`,
  nothingNew: 'nic nového',
  notFoundArea: 'nenalezeno',
  details: 'Podrobnosti',
  conflictsHeading: 'Konflikty',
  skippedHeading: 'Nepřevzato',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – vaše vlastní položka se nahradí`,
  copied: (name: string) => `${name} – už existuje, přidá se jako kopie`,
  changedSetting: (name: string) => `${name} – vaše vlastní hodnota se nahradí`,
  reasons: {
    table_navigation: 'navigační klávesy teď patří seznamu souborů',
    no_equivalent: 'tato funkce už neexistuje',
    unknown_action: 'neznámá akce',
    never_fired: 've staré verzi nikdy nefungovalo',
    meta_key: 'používá klávesu Windows',
    unknown_key: 'neznámá klávesa',
    removed: 've staré verzi odebráno – zůstává, jak je',
    too_many: 'příliš mnoho položek',
    old_script: 'používá skript staré verze',
    invalid: 'neplatná položka',
    not_applicable: 'není třeba – dialogy se otevírají v hlavním okně',
    too_big: 'soubor je příliš velký',
    broken: 'soubor je neplatný',
    unreadable: 'soubor se nepodařilo přečíst',
    invalid_shortcut: 'neplatná zkratka',
    reserved: 'vyhrazená zkratka',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Nástroje spouštějí programy – po importu je zkontrolujte.',
  modeLegend: 'Při konfliktech',
  merge: 'Sloučit – přednost má import',
  replace: 'Nahradit mé vlastní položky ve vybraných oblastech',
  modeHelp: 'Barevná schémata se vždy přidávají. Nástroje: nahrazení zachová nastavení terminálu.',
  backupsNote: 'Vedle každého změněného souboru se uloží záloha (.bak).',
  importButton: 'Importovat',
  close: 'Zavřít',
  confirmTitle: 'Importovat starou konfiguraci?',
  confirmConflicts: (n: number) =>
    `Změní se ${n} ${form(n, { one: 'stávající položka', few: 'stávající položky', other: 'stávajících položek' })} (viz „Podrobnosti“). Zálohy se uloží vedle souborů.`,
  confirmReplace:
    'Nahradit: vaše vlastní položky ve vybraných oblastech se zahodí. Zálohy se uloží vedle souborů.',
  importing: 'Importování…',
  done: (areas: string) => `Importováno: ${areas}.`,
  doneNothing: 'Nic nebylo importováno.',
  backups: (n: number) =>
    `${form(n, { one: 'Vytvořena', few: 'Vytvořeny', other: 'Vytvořeno' })} ${n} ${form(n, { one: 'záloha', few: 'zálohy', other: 'záloh' })}.`,
  partFailed: (part: string, path: string) => `${part}: zápis se nezdařil (${path}).`,
  partSkipped: (part: string) =>
    `${part}: vynecháno – stávající soubor se nepodařilo přečíst nebo patří k novější verzi.`,
  sourceChanged:
    'Nástroje nebyly importovány: soubor staré verze se po náhledu změnil – hledejte znovu.',
  tooManyTools: 'Nástroje nebyly importovány: bylo by jich příliš mnoho (nejvýše 200).',
  valueRefused: (key: string) =>
    `${key}: beze změny – importovaná hodnota je příliš velká nebo neplatná.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} patří ${owner} – nástroj zkratku nedostane`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Import se nezdařil: ${reason}`,
};
