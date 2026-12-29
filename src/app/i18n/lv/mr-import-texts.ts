import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importēt no Files and Folders (vecā versija)',
  intro:
    'Pārņem to, ko mainījāt vecajā versijā (files-and-folders-mr): īsinājumtaustiņus, pogas, failu tipus, meklēšanas šablonus, rīkus, krāsu shēmas un divus iestatījumus.',
  folder: 'Vecās instalācijas mape',
  folderHelp: 'Repozitorija mape, apps/fnf-api/src/assets vai tās mape assets.',
  search: 'Meklēt',
  searching: 'Meklē…',
  found: (root: string) => `Atrasts: ${root}`,
  notFound: (path: string) => `Vietā ${path} nav atrasta vecās versijas konfigurācija.`,
  areasLegend: 'Ko importēt',
  areaNames: {
    shortcuts: 'Īsinājumtaustiņi',
    buttons: 'Pogas',
    fileTypes: 'Failu tipi',
    search: 'Meklēšanas šabloni',
    tools: 'Rīki',
    colors: 'Krāsu shēmas',
    setup: 'Iestatījumi',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Īsinājumtaustiņi (${os})`,
  toImport: (n: number) => `importēs: ${n}`,
  conflicts: (n: number) =>
    `${n} ${form(n, { zero: 'konfliktu', one: 'konflikts', other: 'konflikti' })}`,
  skipped: (n: number) => `nepārņems: ${n}`,
  unchanged: (n: number) => `bez izmaiņām: ${n}`,
  nothingNew: 'nekā jauna',
  notFoundArea: 'nav atrasts',
  details: 'Detaļas',
  conflictsHeading: 'Konflikti',
  skippedHeading: 'Netiks pārņemts',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – jūsu ieraksts tiks aizstāts`,
  copied: (name: string) => `${name} – jau pastāv, tiks pievienots kā kopija`,
  changedSetting: (name: string) => `${name} – jūsu vērtība tiks aizstāta`,
  reasons: {
    table_navigation: 'navigācijas taustiņi tagad pieder failu sarakstam',
    no_equivalent: 'šīs funkcijas vairs nav',
    unknown_action: 'nezināma darbība',
    never_fired: 'vecajā versijā nekad nedarbojās',
    meta_key: 'izmanto Windows taustiņu',
    unknown_key: 'nezināms taustiņš',
    removed: 'vecajā versijā noņemts – paliek, kā ir',
    too_many: 'pārāk daudz ierakstu',
    old_script: 'izmanto vecās versijas skriptu',
    invalid: 'nederīgs ieraksts',
    not_applicable: 'nav vajadzīgs – dialoglodziņi atveras galvenajā logā',
    too_big: 'fails ir pārāk liels',
    broken: 'fails nav derīgs',
    unreadable: 'failu nevarēja nolasīt',
    invalid_shortcut: 'nederīgs īsinājumtaustiņš',
    reserved: 'rezervēts īsinājumtaustiņš',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Rīki palaiž programmas – pēc importēšanas pārbaudiet tos.',
  modeLegend: 'Konfliktu gadījumā',
  merge: 'Apvienot – priekšroka importētajam',
  replace: 'Aizstāt manus ierakstus izvēlētajās jomās',
  modeHelp:
    'Krāsu shēmas vienmēr tiek pievienotas. Rīki: aizstājot termināļa iestatījums tiek paturēts.',
  backupsNote: 'Blakus katram mainītajam failam tiek saglabāta dublējumkopija (.bak).',
  importButton: 'Importēt',
  close: 'Aizvērt',
  confirmTitle: 'Vai importēt veco konfigurāciju?',
  confirmConflicts: (n: number) =>
    `${form(n, {
      one: `Tiks mainīts ${n} esošs ieraksts`,
      other: `Tiks mainīti ${n} esoši ieraksti`,
    })} (skatiet „Detaļas”). Dublējumkopijas tiek saglabātas blakus failiem.`,
  confirmReplace:
    'Aizstāšana: jūsu ieraksti izvēlētajās jomās tiks izmesti. Dublējumkopijas tiek saglabātas blakus failiem.',
  importing: 'Importē…',
  done: (areas: string) => `Importēts: ${areas}.`,
  doneNothing: 'Nekas netika importēts.',
  backups: (n: number) =>
    form(n, {
      one: `Izveidota ${n} dublējumkopija.`,
      other: `Izveidotas ${n} dublējumkopijas.`,
    }),
  partFailed: (part: string, path: string) => `${part}: nevarēja ierakstīt (${path}).`,
  partSkipped: (part: string) =>
    `${part}: izlaists, jo esošo failu nevarēja nolasīt vai tas pieder jaunākai versijai.`,
  sourceChanged:
    'Rīki netika importēti: vecās versijas fails pēc priekšskatījuma ir mainījies – meklējiet vēlreiz.',
  tooManyTools: 'Rīki netika importēti: rīku būtu pārāk daudz (atļauts ne vairāk kā 200).',
  valueRefused: (key: string) =>
    `${key} netika mainīts: importētā vērtība ir pārāk liela vai nav derīga.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} pieder darbībai ${owner} – rīks paliek bez īsinājumtaustiņa`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Importēšana neizdevās: ${reason}`,
};
