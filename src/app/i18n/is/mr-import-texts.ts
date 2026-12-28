import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of design 026 (import of the old configuration). */
export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Flytja inn úr Files and Folders (eldri útgáfu)',
  intro:
    'Tekur yfir það sem þú breyttir í eldri útgáfunni (files-and-folders-mr): flýtilykla, hnappa, skráategundir, leitarmynstur, verkfæri, litastef og tvær stillingar.',
  folder: 'Mappa eldri uppsetningarinnar',
  folderHelp: 'Mappa hugbúnaðarsafnsins, apps/fnf-api/src/assets eða assets-mappa þess.',
  search: 'Leita',
  searching: 'Leita…',
  found: (root: string) => `Fannst: ${root}`,
  notFound: (path: string) => `Engar stillingar eldri útgáfunnar fundust í ${path}.`,
  areasLegend: 'Hvað á að flytja inn',
  areaNames: {
    shortcuts: 'Flýtilyklar',
    buttons: 'Hnappar',
    fileTypes: 'Skráategundir',
    search: 'Leitarmynstur',
    tools: 'Verkfæri',
    colors: 'Litastef',
    setup: 'Stillingar',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Flýtilyklar (${os})`,
  toImport: (n: number) => `${n} til innflutnings`,
  conflicts: (n: number) => `${n} ${form(n, { one: 'árekstur', other: 'árekstrar' })}`,
  skipped: (n: number) => `${n} ekki flutt yfir`,
  unchanged: (n: number) => `${n} óbreytt`,
  nothingNew: 'ekkert nýtt',
  notFoundArea: 'fannst ekki',
  details: 'Nánar',
  conflictsHeading: 'Árekstrar',
  skippedHeading: 'Ekki flutt yfir',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – þínu eigin atriði er skipt út`,
  copied: (name: string) => `${name} – er þegar til, bætt við sem afriti`,
  changedSetting: (name: string) => `${name} – þínu eigin gildi er skipt út`,
  reasons: {
    table_navigation: 'flakklyklar tilheyra nú skráalistanum',
    no_equivalent: 'þessi aðgerð er ekki lengur til',
    unknown_action: 'óþekkt aðgerð',
    never_fired: 'virkaði aldrei í eldri útgáfunni',
    meta_key: 'notar Windows-lykilinn',
    unknown_key: 'óþekktur lykill',
    removed: 'fjarlægt í eldri útgáfunni – helst óbreytt',
    too_many: 'of mörg atriði',
    old_script: 'notar skriftu úr eldri útgáfunni',
    invalid: 'ógilt atriði',
    not_applicable: 'óþarft – samskiptagluggar opnast í aðalglugganum',
    too_big: 'skráin er of stór',
    broken: 'skráin er ógild',
    unreadable: 'ekki var hægt að lesa skrána',
    invalid_shortcut: 'ógildur flýtilykill',
    reserved: 'frátekinn flýtilykill',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Verkfæri ræsa forrit – farðu yfir þau eftir innflutninginn.',
  modeLegend: 'Við árekstra',
  merge: 'Sameina – innflutningurinn hefur forgang',
  replace: 'Skipta út mínum eigin atriðum í völdum flokkum',
  modeHelp: 'Litastefjum er alltaf bætt við. Verkfæri: við útskiptingu helst útstöðvarstillingin.',
  backupsNote: 'Öryggisafrit (.bak) er geymt við hlið hverrar skrár sem breytist.',
  importButton: 'Flytja inn',
  close: 'Loka',
  confirmTitle: 'Flytja inn eldri stillingar?',
  confirmConflicts: (n: number) =>
    `${n} fyrirliggjandi atriði ${form(n, { one: 'breytist', other: 'breytast' })} (sjá „Nánar“). Öryggisafrit eru geymd við hlið skránna.`,
  confirmReplace:
    'Skipta út: þínum eigin atriðum í völdum flokkum er hent. Öryggisafrit eru geymd við hlið skránna.',
  importing: 'Flyt inn…',
  done: (areas: string) => `Flutt inn: ${areas}.`,
  doneNothing: 'Ekkert var flutt inn.',
  backups: (n: number) =>
    `${n} ${form(n, { one: 'öryggisafrit var tekið', other: 'öryggisafrit voru tekin' })}.`,
  partFailed: (part: string, path: string) => `${part}: ekki tókst að skrifa (${path}).`,
  partSkipped: (part: string) =>
    `${part}: sleppt – ekki var hægt að lesa skrána sem er til eða hún tilheyrir nýrri útgáfu.`,
  sourceChanged:
    'Verkfæri voru ekki flutt inn: skrá eldri útgáfunnar breyttist eftir forskoðunina – leitaðu aftur.',
  tooManyTools: 'Verkfæri voru ekki flutt inn: þau yrðu of mörg (að hámarki 200).',
  valueRefused: (key: string) => `${key} var ekki breytt: innflutta gildið er of stórt eða ógilt.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} tilheyrir ${owner} – verkfærið fær engan flýtilykil`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Innflutningurinn mistókst: ${reason}`,
};
