import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Inportatu Files and Folders aplikaziotik (bertsio zaharra)',
  intro:
    'Bertsio zaharrean (files-and-folders-mr) aldatu zenuena hartzen du: laster-teklak, botoiak, fitxategi motak, bilaketa-ereduak, tresnak, kolore-eskemak eta bi ezarpen.',
  folder: 'Instalazio zaharraren karpeta',
  folderHelp: 'Biltegiaren karpeta, apps/fnf-api/src/assets edo haren assets karpeta.',
  search: 'Bilatu',
  searching: 'Bilatzen…',
  found: (root: string) => `Aurkituta: ${root}`,
  notFound: (path: string) => `Ez da bertsio zaharraren konfiguraziorik aurkitu hemen: ${path}.`,
  areasLegend: 'Zer inportatu',
  areaNames: {
    shortcuts: 'Laster-teklak',
    buttons: 'Botoiak',
    fileTypes: 'Fitxategi motak',
    search: 'Bilaketa-ereduak',
    tools: 'Tresnak',
    colors: 'Kolore-eskemak',
    setup: 'Ezarpenak',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Laster-teklak (${os})`,
  toImport: (n: number) => `${n} inportatzeko`,
  conflicts: (n: number) => (n === 1 ? 'gatazka 1' : `${n} gatazka`),
  skipped: (n: number) => `${n} transferitu gabe`,
  unchanged: (n: number) => `${n} aldatu gabe`,
  nothingNew: 'ezer berririk ez',
  notFoundArea: 'ez da aurkitu',
  details: 'Xehetasunak',
  conflictsHeading: 'Gatazkak',
  skippedHeading: 'Transferitu gabe',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – zure sarrera ordeztu egiten da`,
  copied: (name: string) => `${name} – badago lehendik, kopia gisa gehitzen da`,
  changedSetting: (name: string) => `${name} – zure balioa ordeztu egiten da`,
  reasons: {
    table_navigation: 'nabigazio-teklak fitxategi-zerrendarenak dira orain',
    no_equivalent: 'funtzio hau ez da jada existitzen',
    unknown_action: 'ekintza ezezaguna',
    never_fired: 'ez zuen inoiz funtzionatu bertsio zaharrean',
    meta_key: 'Windows tekla erabiltzen du',
    unknown_key: 'tekla ezezaguna',
    removed: 'bertsio zaharrean kenduta – dagoen bezala geratzen da',
    too_many: 'sarrera gehiegi',
    old_script: 'bertsio zaharreko script bat erabiltzen du',
    invalid: 'sarrera baliogabea',
    not_applicable: 'ez da behar – elkarrizketa-koadroak leiho nagusian irekitzen dira',
    too_big: 'fitxategia handiegia da',
    broken: 'fitxategia baliogabea da',
    unreadable: 'ezin izan da fitxategia irakurri',
    invalid_shortcut: 'laster-tekla baliogabea',
    reserved: 'laster-tekla erreserbatua',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Tresnek programak abiarazten dituzte – egiaztatu inportatu ondoren.',
  modeLegend: 'Gatazkak daudenean',
  merge: 'Batu – inportazioak irabazten du',
  replace: 'Ordeztu nire sarrerak aukeratutako arloetan',
  modeHelp:
    'Kolore-eskemak beti gehitu egiten dira. Tresnak: ordezteak terminalaren ezarpena mantentzen du.',
  backupsNote: 'Aldatzen den fitxategi bakoitzaren ondoan babeskopia bat (.bak) gordetzen da.',
  importButton: 'Inportatu',
  close: 'Itxi',
  confirmTitle: 'Konfigurazio zaharra inportatu?',
  confirmConflicts: (n: number) =>
    `${n === 1 ? 'Lehendik dagoen sarrera 1 aldatzen da' : `Lehendik dauden ${n} sarrera aldatzen dira`} (ikus “Xehetasunak”). Babeskopiak fitxategien ondoan gordetzen dira.`,
  confirmReplace:
    'Ordeztu: aukeratutako arloetako zure sarrerak ezabatu egiten dira. Babeskopiak fitxategien ondoan gordetzen dira.',
  importing: 'Inportatzen…',
  done: (areas: string) => `Inportatuta: ${areas}.`,
  doneNothing: 'Ez da ezer inportatu.',
  backups: (n: number) => (n === 1 ? 'Babeskopia 1 egin da.' : `${n} babeskopia egin dira.`),
  partFailed: (part: string, path: string) => `Ezin izan da idatzi: ${part} (${path}).`,
  partSkipped: (part: string) =>
    `${part}: saltatu egin da, lehendik dagoen fitxategia ezin izan delako irakurri edo bertsio berriago batekoa delako.`,
  sourceChanged:
    'Tresnak ez dira inportatu: bertsio zaharreko fitxategia aurrebistaren ondoren aldatu da – bilatu berriro.',
  tooManyTools: 'Tresnak ez dira inportatu: tresna gehiegi egongo lirateke (gehienez 200).',
  valueRefused: (key: string) =>
    `${key} ez da aldatu: inportatutako balioa handiegia edo baliogabea da.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} hartuta dago (${owner}) – tresnak ez du laster-teklarik jasotzen`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Inportazioak huts egin du: ${reason}`,
};
