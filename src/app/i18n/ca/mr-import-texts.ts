import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Importa des de Files and Folders (versió antiga)',
  intro:
    'Incorpora el que vau canviar a la versió antiga (files-and-folders-mr): dreceres, botons, tipus de fitxer, patrons de cerca, eines, esquemes de colors i dues preferències.',
  folder: 'Carpeta de la instal·lació antiga',
  folderHelp: 'La carpeta del repositori, apps/fnf-api/src/assets o la seva carpeta assets.',
  search: 'Cerca',
  searching: 'S’està cercant…',
  found: (root: string) => `S’ha trobat: ${root}`,
  notFound: (path: string) => `No s’ha trobat cap configuració de la versió antiga a ${path}.`,
  areasLegend: 'Què cal importar',
  areaNames: {
    shortcuts: 'Dreceres de teclat',
    buttons: 'Botons',
    fileTypes: 'Tipus de fitxer',
    search: 'Patrons de cerca',
    tools: 'Eines',
    colors: 'Esquemes de colors',
    setup: 'Preferències',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Dreceres de teclat (${os})`,
  toImport: (n: number) => `${n} per importar`,
  conflicts: (n: number) => (n === 1 ? '1 conflicte' : `${n} conflictes`),
  skipped: (n: number) => (n === 1 ? '1 sense transferir' : `${n} sense transferir`),
  unchanged: (n: number) => (n === 1 ? '1 sense canvis' : `${n} sense canvis`),
  nothingNew: 'res de nou',
  notFoundArea: 'no s’ha trobat',
  details: 'Detalls',
  conflictsHeading: 'Conflictes',
  skippedHeading: 'Sense transferir',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – se substitueix la vostra pròpia entrada`,
  copied: (name: string) => `${name} – ja existeix, s’afegeix com a còpia`,
  changedSetting: (name: string) => `${name} – se substitueix el vostre propi valor`,
  reasons: {
    table_navigation: 'ara les tecles de navegació són de la llista de fitxers',
    no_equivalent: 'aquesta funció ja no existeix',
    unknown_action: 'acció desconeguda',
    never_fired: 'no va funcionar mai a la versió antiga',
    meta_key: 'fa servir la tecla Windows',
    unknown_key: 'tecla desconeguda',
    removed: 'eliminada a la versió antiga – es queda com està',
    too_many: 'hi ha massa entrades',
    old_script: 'fa servir un script de la versió antiga',
    invalid: 'entrada no vàlida',
    not_applicable: 'no cal – els diàlegs s’obren a la finestra principal',
    too_big: 'el fitxer és massa gran',
    broken: 'el fitxer no és vàlid',
    unreadable: 'no s’ha pogut llegir el fitxer',
    invalid_shortcut: 'drecera no vàlida',
    reserved: 'drecera reservada',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Les eines inicien programes: reviseu-les després de la importació.',
  modeLegend: 'En cas de conflicte',
  merge: 'Combina – té prioritat la importació',
  replace: 'Substitueix les meves entrades a les àrees triades',
  modeHelp:
    'Els esquemes de colors sempre s’afegeixen. Eines: «Substitueix» conserva la preferència del terminal.',
  backupsNote: 'Es guarda una còpia de seguretat (.bak) al costat de cada fitxer que canvia.',
  importButton: 'Importa',
  close: 'Tanca',
  confirmTitle: 'Voleu importar la configuració antiga?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Canvia 1 entrada existent' : `Canvien ${n} entrades existents`} (vegeu «Detalls»). Es guarden còpies de seguretat al costat dels fitxers.`,
  confirmReplace:
    'Substitueix: es descarten les vostres entrades a les àrees triades. Es guarden còpies de seguretat al costat dels fitxers.',
  importing: 'S’està important…',
  done: (areas: string) => `S’ha importat: ${areas}.`,
  doneNothing: 'No s’ha importat res.',
  backups: (n: number) =>
    n === 1 ? 'S’ha fet 1 còpia de seguretat.' : `S’han fet ${n} còpies de seguretat.`,
  partFailed: (part: string, path: string) => `${part}: no s’ha pogut escriure (${path}).`,
  partSkipped: (part: string) =>
    `${part}: s’ha omès perquè el fitxer existent no s’ha pogut llegir o és d’una versió més nova.`,
  sourceChanged:
    'Les eines no s’han importat: el fitxer de la versió antiga ha canviat després de la previsualització. Torneu a cercar.',
  tooManyTools: 'Les eines no s’han importat: n’hi hauria massa (com a màxim 200).',
  valueRefused: (key: string) =>
    `${key} no s’ha canviat: el valor importat és massa gran o no és vàlid.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} ja és de ${owner} – l’eina es queda sense drecera`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `La importació ha fallat: ${reason}`,
};
