import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Topeltklõpsu toimingud',
  intro:
    'Mida teeb topeltklõps sobival failil selle avamise asemel – koos all hoitavate klahvidega (Shift, ⌘/Ctrl, Alt) või ilma. Kehtib ülalt esimene samade klahvide ja sobiva mustriga reegel. Miski ei käivitu kesta kaudu – käsu iga sõna on üks argument. Käsk töötab taustal, kui te ei vali terminaliakent. Sobivad reeglid on ka faili kontekstimenüüs (paremklõps).',
  rules: 'Reeglid',
  noRules: 'Reegleid veel pole – lisage esimene alloleva nupuga.',
  listHelp: 'Alt+↑/↓ liigutab, Delete eemaldab.',
  add: 'Lisa',
  remove: 'Eemalda',
  moveUp: 'Üles',
  moveDown: 'Alla',
  newPattern: '(muster puudub)',
  noSelection: 'Valige vasakult reegel või lisage uus.',
  trigger: 'Käiviti',
  triggers: { doubleClick: 'Topeltklõps' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'All hoitavad klahvid (märkimata = ilma klahvita)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind}: ${pattern || '(muster puudub)'}`,
  shadowed: 'Ei käivitu kunagi: sama reegel on sellest eespool.',
  shadowedHint:
    'Eespool oleval reeglil on sama käiviti, samad klahvid ja sama muster, seega see reegel ei käivitu kunagi. Muutke klahve või mustrit või eemaldage reegel.',
  pattern: 'Failimuster',
  patternHelp:
    'Näiteks *.js – mitme mustri eraldajaks on ; või tühik, suur- ja väiketähti ei eristata.',
  confirm: 'Küsi enne käivitamist',
  terminal: 'Käivita terminaliaknas',
  command: 'Käsk',
  commandHelp:
    'Näiteks node %N – käivitub faili kaustas. %N või %name faili nimi · %P%N täielik tee · %O nimi ilma laiendita · %E laiend · %T teise paneeli kaust · %% protsendimärk. Jutumärgid ühendavad sõnu.',
  problems: {
    trigger:
      'See versioon ei tunne seda käivitit või mõnda selle klahvi – valige käiviti ja klahvid uuesti.',
    pattern: 'Failimuster on tühi.',
    program: 'Käsk peab algama programmi nime või absoluutse teega, ilma kohatäideteta.',
    params_quote: 'Käsus on sulgemata jutumärk.',
    params_files: '%S peab olema eraldi sõna.',
    too_long: 'Käsus on liiga palju sõnu.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Parandage kõigepealt tähistatud reeglid.',
  help: 'Spikker',
  cancel: 'Loobu',
  save: 'Salvesta',
  saveFailed: (reason: string) => `Salvestamine nurjus: ${reason}`,
  loadFailed: (reason: string) => `Topeltklõpsu toiminguid ei saanud laadida: ${reason}`,
  confirmTitle: 'Kas käivitada käsk?',
  confirmRun: 'Käivita',
  started: (command: string, name: string) => `Käivitati ${command} (fail: ${name})`,
  menuRun: (command: string) => `Käivita: ${command}`,
  helpContent: {
    title: 'Spikker: topeltklõpsu toimingud',
    close: 'Sule',
    howHeading: 'Kuidas see töötab',
    how: 'Topeltklõps failil käib reeglid ülalt alla läbi. Esimene reegel, mille klahvid on all ja mille muster sobib, käivitab faili avamise asemel oma käsu. Kui ükski ei sobi, avatakse fail nagu tavaliselt – ka siis, kui mõni klahv on all. Kaustu, arhiive, serverikaustu ja duplikaatide vaadet see ei puuduta ning Enter avab faili alati tavapäraselt.',
    fieldsHeading: 'Väljad',
    fields: [
      {
        term: 'Käiviti',
        text: 'Mis reegli käivitab. Praegu on see topeltklõps.',
      },
      {
        term: 'All hoitavad klahvid',
        text: 'Klahvid, mis peavad topeltklõpsu ajal all olema – täpselt need: Shift+topeltklõpsu reegel ei käivitu tavalise topeltklõpsuga ja ilma klahvideta reegel ei käivitu Shift+topeltklõpsuga. macOS-i ⌘ on Windowsis ja Linuxis Ctrl. macOS-is avab Ctrl kontekstimenüü ja seetõttu seda ei pakuta. Mõni Linuxi töölaud liigutab Alt+lohistamisega akent; seal ei pruugi Alt+topeltklõps rakenduseni jõuda.',
      },
      {
        term: 'Failimuster',
        text: 'Võrreldakse faili nimega: * tähistab mis tahes teksti, ? ühte märki. Mitu mustrit: *.js;*.mjs. Suur- ja väiketähti ei eristata.',
      },
      {
        term: 'Küsi enne käivitamist',
        text: 'Näitab kõigepealt käsku ja faili. Enter tähendab seal loobumist: käsk käivitub ainult punasest nupust.',
      },
      {
        term: 'Käivita terminaliaknas',
        text: 'Avab rakenduse Terminal (macOS), cmd (Windows) või teie terminaliprogrammi (Linux; eelistatakse muutujat $TERMINAL). Näete väljundit ja saate küsimustele vastata; pärast jääb aken avatuks ja viip on faili kaustas. Ilma selle valikuta töötab programm nähtamatult ja teatatakse ainult nurjunud käivitusest.',
      },
      {
        term: 'Käsk',
        text: 'Kõigepealt programm, siis selle argumendid. Programm on PATH-ist leitav nimi või täielik tee; ~ on teie kodukaust. Käsk käivitub faili kaustas.',
      },
    ],
    placeholdersHeading: 'Kohatäited',
    placeholdersIntro:
      'Faili /home/marc/docs/report final.js puhul, kui teisel paneelil on /backup:',
    placeholders: [
      'Faili nimi',
      'Täielik tee',
      'Nimi ilma laiendita',
      'Laiend ilma punktita',
      'Faili kaust',
      'Teise paneeli kaust',
      'Protsendimärk',
    ],
    placeholdersNote: 'Tühikutega nimi jääb üheks argumendiks, seega pole jutumärke vaja.',
    examplesHeading: 'Näited',
    examples: [
      'Käivitab skripti; terminaliaknas näete, mida see väljastab.',
      'Kindel argument faili järel.',
      'Loob faili kõrvale faili report final.mp3.',
      'Kopeerib faili teisele paneelile.',
    ],
    limitsHeading: 'Piirangud',
    keysHeading: 'All hoitavad klahvid',
    keysExample:
      'Näide: kaks reeglit mustrile *.js – Shift+topeltklõps käivitab terminaliaknas node %N, ⌘/Ctrl+topeltklõps käivitab code %N. Ilma klahvita topeltklõpsul reeglit pole ja see avab faili nagu tavaliselt.',
    keysNote:
      '⌘/Ctrl- või Shift-klõps märgib faile. Kui reegel võtab topeltklõpsu üle, taastatakse märgistus sellisena, nagu see oli enne esimest klõpsu – hetkeks võib märgistus näha olla.',
    limits:
      'Käsud ei käivitu kesta kaudu, seega antakse |, && ja > edasi tavalise tekstina. Nende jaoks kirjutage väike skript ja käivitage see. Jutumärgid ühendavad mitu sõna üheks argumendiks. Windowsis ei saa terminaliaknas jutumärki edasi anda.',
  },
};
