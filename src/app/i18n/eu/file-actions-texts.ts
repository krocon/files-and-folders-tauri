import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Klik bikoitzaren ekintzak',
  intro:
    'Zer egiten duen klik bikoitz batek bat datorren fitxategi batean, hura ireki beharrean – teklak sakatuta edo gabe (Shift, ⌘/Ctrl, Alt). Goitik hasita, tekla berak eta bat datorren eredua dituen lehen arauak irabazten du. Ezer ez da shell baten bidez exekutatzen – komandoaren hitz bakoitza argumentu bat da. Atzeko planoan exekutatzen da, terminal-leiho bat aukeratu ezean. Bat datozen arauak fitxategiaren testuinguru-menuan ere badaude (eskuineko klika).',
  rules: 'Arauak',
  noRules: 'Oraindik ez dago araurik – gehitu bat beheko botoiarekin.',
  listHelp: 'Alt+↑/↓ mugitu, Delete teklak kentzen du.',
  add: 'Gehitu',
  remove: 'Kendu',
  moveUp: 'Gora',
  moveDown: 'Behera',
  newPattern: '(eredurik gabe)',
  noSelection: 'Aukeratu arau bat ezkerrean edo gehitu bat.',
  trigger: 'Eragilea',
  triggers: { doubleClick: 'Klik bikoitza' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Sakatutako teklak (bat ere ez markatuta = teklarik gabe)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind}: ${pattern || '(eredurik gabe)'}`,
  shadowed: 'Ez da inoiz exekutatzen: arau bera dago gorago.',
  shadowedHint:
    'Gorago dagoen arau batek eragile, tekla eta eredu berak ditu, eta beraz hau ez da inoiz exekutatzen. Aldatu teklak edo eredua, edo kendu araua.',
  pattern: 'Fitxategi-eredua',
  patternHelp:
    'Adibidez *.js – hainbat, ; edo zuriunez bereizita; maiuskulak eta minuskulak ez dira bereizten.',
  confirm: 'Galdetu exekutatu aurretik',
  terminal: 'Exekutatu terminal-leiho batean',
  command: 'Komandoa',
  commandHelp:
    'Adibidez node %N – fitxategiaren karpetan exekutatzen da. %N edo %name fitxategiaren izena · %P%N bide-izen osoa · %O izena luzapenik gabe · %E luzapena · %T beste paneleko karpeta · %% ehuneko ikurra. Komatxoek hitzak elkartzen dituzte.',
  problems: {
    trigger:
      'Bertsio honek ez du eragile hau edo haren tekletako bat ezagutzen – aukeratu berriro eragilea eta teklak.',
    pattern: 'Fitxategi-eredua hutsik dago.',
    program:
      'Komandoak programa baten izenarekin edo bide-izen absolutu batekin hasi behar du, leku-markarik gabe.',
    params_quote: 'Komandoko komatxo bat ez dago itxita.',
    params_files: '%S hitz bereizi bat izan behar da.',
    too_long: 'Komandoak hitz gehiegi ditu.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Zuzendu markatutako arauak lehenik.',
  help: 'Laguntza',
  cancel: 'Utzi',
  save: 'Gorde',
  saveFailed: (reason: string) => `Gordetzeak huts egin du: ${reason}`,
  loadFailed: (reason: string) => `Ezin izan dira klik bikoitzaren ekintzak kargatu: ${reason}`,
  confirmTitle: 'Komandoa exekutatu?',
  confirmRun: 'Exekutatu',
  started: (command: string, name: string) => `Abiarazi da: ${command} (${name})`,
  menuRun: (command: string) => `Exekutatu: ${command}`,
  helpContent: {
    title: 'Laguntza: klik bikoitzaren ekintzak',
    close: 'Itxi',
    howHeading: 'Nola dabilen',
    how: 'Fitxategi batean klik bikoitza egitean, arauak goitik behera aztertzen dira. Tekla berak sakatuta eta bat datorren eredua dituen lehenak bere komandoa exekutatzen du, fitxategia ireki beharrean. Bat ere ez badator bat, fitxategia ohi bezala irekitzen da – baita tekla bat sakatuta ere. Karpetei, artxiboei, zerbitzariko karpetei eta bikoiztuen ikuspegiari ez die inoiz eragiten, eta Enter teklak beti irekitzen du fitxategia modu normalean.',
    fieldsHeading: 'Eremuak',
    fields: [
      {
        term: 'Eragilea',
        text: 'Zerk abiarazten duen araua. Oraingoz klik bikoitza da.',
      },
      {
        term: 'Sakatutako teklak',
        text: 'Klik bikoitzean sakatuta egon behar duten teklak – hauek zehazki: Shift+klik bikoitzerako arau bat ez da klik bikoitz soil batekin exekutatzen, eta teklarik gabeko arau bat ez da Shift+klik bikoitzarekin exekutatzen. macOS sistemako ⌘ tekla Ctrl da Windows eta Linux sistemetan. macOS sisteman Ctrl teklak testuinguru-menua irekitzen du, eta horregatik ez da eskaintzen. Linux mahaigain batzuek leihoa mugitzen dute Alt+arrastatu eginez; horietan Alt+klik bikoitza agian ez da aplikaziora iristen.',
      },
      {
        term: 'Fitxategi-eredua',
        text: 'Fitxategi-izenarekin konparatzen da: * ikurrak edozein testu ordezkatzen du, ? ikurrak karaktere bat. Hainbat eredu: *.js;*.mjs. Maiuskulak eta minuskulak ez dira bereizten.',
      },
      {
        term: 'Galdetu exekutatu aurretik',
        text: 'Komandoa eta fitxategia erakusten ditu lehenik. Enter teklak Utzi esan nahi du han: botoi gorriarekin bakarrik exekutatzen da.',
      },
      {
        term: 'Exekutatu terminal-leiho batean',
        text: 'Terminal (macOS), cmd (Windows) edo zure terminal-programa (Linux; $TERMINAL da lehena) irekitzen du. Irteera ikusten duzu eta galderei erantzun diezaiekezu; gero, leihoa irekita geratzen da, fitxategiaren karpetako gonbitarekin. Aukera hau gabe, programa ikusi gabe exekutatzen da eta abiarazteak huts egiten badu bakarrik ematen da berri.',
      },
      {
        term: 'Komandoa',
        text: 'Lehenik programa, gero haren argumentuak. Programa PATH aldagaian aurkitutako izen bat edo bide-izen oso bat da; ~ zure karpeta nagusia da. Fitxategiaren karpetan exekutatzen da.',
      },
    ],
    placeholdersHeading: 'Leku-markak',
    placeholdersIntro:
      '/home/marc/docs/report final.js fitxategirako, /backup beste panelean dagoela:',
    placeholders: [
      'Fitxategiaren izena',
      'Bide-izen osoa',
      'Izena luzapenik gabe',
      'Luzapena punturik gabe',
      'Fitxategiaren karpeta',
      'Beste paneleko karpeta',
      'Ehuneko ikurra',
    ],
    placeholdersNote:
      'Zuriuneak dituen izena argumentu bakarra da, eta beraz ez du komatxorik behar.',
    examplesHeading: 'Adibideak',
    examples: [
      'Script bat exekutatzen du; terminal-leiho batekin, inprimatzen duena ikusten duzu.',
      'Argumentu finko bat fitxategiaren ondoren.',
      'report final.mp3 sortzen du fitxategiaren ondoan.',
      'Fitxategia beste panelera kopiatzen du.',
    ],
    limitsHeading: 'Mugak',
    keysHeading: 'Sakatutako teklak',
    keysExample:
      'Adibidea: bi arau *.js eredurako – Shift+klik bikoitzak node %N exekutatzen du terminal-leiho batean, ⌘/Ctrl+klik bikoitzak code %N. Teklarik gabeko klik bikoitzak ez du araurik eta fitxategia ohi bezala irekitzen du.',
    keysNote:
      '⌘/Ctrl edo Shift teklarekin egindako klikak fitxategiak markatzen ditu. Arau batek klik bikoitza hartzen duenean, markak lehen klikaren aurretik zeuden bezala jartzen dira – une batez ikus daitezke.',
    limits:
      'Komandoak ez dira shell baten bidez exekutatzen, eta beraz |, && eta > testu soil gisa pasatzen dira. Horietarako, idatzi script txiki bat eta exekutatu scripta. Komatxo bikoitzek hainbat hitz argumentu bakarrean elkartzen dituzte. Windows sisteman, ezin da komatxo bikoitzik pasatu terminal-leiho batean.',
  },
};
