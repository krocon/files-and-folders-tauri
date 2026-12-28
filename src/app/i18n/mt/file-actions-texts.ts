import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Azzjonijiet tal-klikk doppju',
  intro:
    'X’jagħmel klikk doppju fuq fajl li jaqbel minflok jiftħu – bi jew mingħajr tasti magħfusa (Shift, ⌘/Ctrl, Alt). Tgħodd l-ewwel regola minn fuq bl-istess tasti u b’mudell li jaqbel. Xejn ma jgħaddi minn shell – kull kelma tal-kmand hija argument wieħed. Jaħdem fl-isfond sakemm ma tagħżilx tieqa tat-terminal. Ir-regoli li jaqblu jinsabu wkoll fil-menu tal-kuntest tal-fajl (klikk bil-lemin).',
  rules: 'Regoli',
  noRules: 'Għad m’hemmx regoli – żid waħda bil-buttuna t’hawn taħt.',
  listHelp: 'Alt+↑/↓ imexxu, Delete ineħħi.',
  add: 'Żid',
  remove: 'Neħħi',
  moveUp: '’Il fuq',
  moveDown: '’L isfel',
  newPattern: '(mingħajr mudell)',
  noSelection: 'Agħżel regola fuq ix-xellug jew żid waħda.',
  trigger: 'Attivatur',
  triggers: { doubleClick: 'Klikk doppju' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Tasti magħfusa (xejn immarkat = mingħajr tast)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} fuq ${pattern || '(mingħajr mudell)'}`,
  shadowed: 'Qatt ma taħdem: l-istess regola tinsab fuqha.',
  shadowedHint:
    'Regola aktar ’il fuq għandha l-istess attivatur, tasti u mudell, għalhekk din qatt ma taħdem. Biddel it-tasti jew il-mudell, jew neħħiha.',
  pattern: 'Mudell tal-fajl',
  patternHelp:
    'Pereżempju *.js – diversi separati b’; jew bi spazji, l-ittri kbar/żgħar ma jgħoddux.',
  confirm: 'Staqsi qabel ma tħaddem',
  terminal: 'Ħaddem f’tieqa tat-terminal',
  command: 'Kmand',
  commandHelp:
    'Pereżempju node %N – jaħdem fil-folder tal-fajl. %N jew %name isem il-fajl · %P%N mogħdija sħiħa · %O isem mingħajr estensjoni · %E estensjoni · %T folder tal-pannell l-ieħor · %% sinjal tal-persentaġġ. Il-virgoletti jiġbru l-kliem flimkien.',
  problems: {
    trigger:
      'Dan l-attivatur jew wieħed mit-tasti tiegħu mhux magħruf f’din il-verżjoni – erġa’ agħżel l-attivatur u t-tasti.',
    pattern: 'Il-mudell tal-fajl huwa vojt.',
    program:
      'Il-kmand irid jibda b’isem ta’ programm jew b’mogħdija assoluta, mingħajr placeholders.',
    params_quote: 'Virgoletta fil-kmand mhijiex magħluqa.',
    params_files: '%S trid tkun kelma għaliha.',
    too_long: 'Il-kmand fih wisq kliem.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Jekk jogħġbok l-ewwel irranġa r-regoli mmarkati.',
  help: 'Għajnuna',
  cancel: 'Ikkanċella',
  save: 'Issejvja',
  saveFailed: (reason: string) => `L-issejvjar falla: ${reason}`,
  loadFailed: (reason: string) => `L-azzjonijiet tal-klikk doppju ma setgħux jitgħabbew: ${reason}`,
  confirmTitle: 'Tħaddem il-kmand?',
  confirmRun: 'Ħaddem',
  started: (command: string, name: string) => `${command} beda għal ${name}`,
  menuRun: (command: string) => `Ħaddem: ${command}`,
  helpContent: {
    title: 'Għajnuna: azzjonijiet tal-klikk doppju',
    close: 'Agħlaq',
    howHeading: 'Kif jaħdem',
    how: 'Klikk doppju fuq fajl jgħaddi mir-regoli minn fuq ’l isfel. L-ewwel waħda bl-istess tasti magħfusa u b’mudell li jaqbel tħaddem il-kmand tagħha minflok tiftaħ il-fajl. Jekk ma taqbel l-ebda waħda, il-fajl jinfetaħ bħas-soltu – anke b’tast magħfus. Folders, arkivji, folders fuq server u d-dehra tad-duplikati qatt ma jintlaqtu, u Enter dejjem jiftaħ il-fajl b’mod normali.',
    fieldsHeading: 'Kampijiet',
    fields: [
      {
        term: 'Attivatur',
        text: 'Dak li jqabbad ir-regola. Għalissa dan huwa l-klikk doppju.',
      },
      {
        term: 'Tasti magħfusa',
        text: 'It-tasti li jridu jkunu magħfusa waqt il-klikk doppju – eżattament dawn: regola għal Shift+klikk doppju ma taħdimx bi klikk doppju sempliċi, u regola mingħajr tasti ma taħdimx b’Shift+klikk doppju. ⌘ fuq macOS huwa Ctrl fuq Windows u Linux. Ctrl fuq macOS jiftaħ il-menu tal-kuntest u għalhekk mhuwiex offrut. Xi desktops ta’ Linux imexxu t-tieqa b’Alt+kaxkir; hemmhekk Alt+klikk doppju jista’ ma jasalx sal-app.',
      },
      {
        term: 'Mudell tal-fajl',
        text: 'Jitqabbel mal-isem tal-fajl: * tfisser kwalunkwe test, ? karattru wieħed. Diversi mudelli: *.js;*.mjs. L-ittri kbar u żgħar ma jgħoddux.',
      },
      {
        term: 'Staqsi qabel ma tħaddem',
        text: 'L-ewwel juri l-kmand u l-fajl. Hemmhekk Enter tfisser Ikkanċella: jaħdem biss bil-buttuna l-ħamra.',
      },
      {
        term: 'Ħaddem f’tieqa tat-terminal',
        text: 'Jiftaħ Terminal (macOS), cmd (Windows) jew il-programm tat-terminal tiegħek (Linux; $TERMINAL jiġi l-ewwel). Tara l-output u tista’ twieġeb il-mistoqsijiet; wara, it-tieqa tibqa’ miftuħa bi prompt fil-folder tal-fajl. Mingħajr din l-għażla, il-programm jaħdem mingħajr ma jidher u jiġi rrappurtat biss jekk ma jirnexxilux jibda.',
      },
      {
        term: 'Kmand',
        text: 'L-ewwel il-programm, imbagħad l-argumenti tiegħu. Il-programm huwa isem li jinstab fil-PATH jew mogħdija sħiħa; ~ huwa l-folder personali tiegħek. Jaħdem fil-folder tal-fajl.',
      },
    ],
    placeholdersHeading: 'Placeholders',
    placeholdersIntro: 'Għall-fajl /home/marc/docs/report final.js b’/backup fil-pannell l-ieħor:',
    placeholders: [
      'Isem tal-fajl',
      'Mogħdija sħiħa',
      'Isem mingħajr estensjoni',
      'Estensjoni mingħajr il-punt',
      'Folder tal-fajl',
      'Folder tal-pannell l-ieħor',
      'Sinjal tal-persentaġġ',
    ],
    placeholdersNote: 'Isem bi spazji jibqa’ argument wieħed, għalhekk m’għandux bżonn virgoletti.',
    examplesHeading: 'Eżempji',
    examples: [
      'Iħaddem script; b’tieqa tat-terminal tara x’jistampa.',
      'Argument fiss wara l-fajl.',
      'Joħloq report final.mp3 ħdejn il-fajl.',
      'Jikkopja l-fajl fil-pannell l-ieħor.',
    ],
    limitsHeading: 'Limiti',
    keysHeading: 'Tasti magħfusa',
    keysExample:
      'Eżempju: żewġ regoli għal *.js – Shift+klikk doppju jħaddem node %N f’tieqa tat-terminal, ⌘/Ctrl+klikk doppju jħaddem code %N. Klikk doppju mingħajr tast m’għandux regola u jiftaħ il-fajl bħas-soltu.',
    keysNote:
      'Klikk b’⌘/Ctrl jew b’Shift jimmarka fajls. Meta regola tieħu f’idejha l-klikk doppju, il-marki jerġgħu lura kif kienu qabel l-ewwel klikk – jistgħu jidhru għal mument.',
    limits:
      'Il-kmandi ma jgħaddux minn shell, għalhekk |, && u > jingħaddu bħala test sempliċi. Għal dawn, ikteb script żgħir u ħaddem l-iskript. Il-virgoletti doppji jiġbru diversi kliem f’argument wieħed. Fuq Windows, virgoletta doppja ma tistax tingħadda f’tieqa tat-terminal.',
  },
};
