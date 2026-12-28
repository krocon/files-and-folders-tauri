import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Gweithredoedd clic dwbl',
  intro:
    'Beth mae clic dwbl ar ffeil sy’n cyfateb yn ei wneud yn lle ei hagor – gyda bysellau wedi’u dal i lawr (Shift, ⌘/Ctrl, Alt) neu hebddynt. Y rheol gyntaf o’r brig gyda’r un bysellau a phatrwm sy’n cyfateb sy’n ennill. Nid oes dim yn rhedeg drwy gragen – un argument yw pob gair o’r gorchymyn. Mae’n rhedeg yn y cefndir oni bai eich bod yn dewis ffenestr derfynell. Mae rheolau sy’n cyfateb hefyd yn newislen cyd-destun y ffeil (clic de).',
  rules: 'Rheolau',
  noRules: 'Dim rheolau eto – ychwanegwch un â’r botwm isod.',
  listHelp: 'Mae Alt+↑/↓ yn symud, Delete yn tynnu.',
  add: 'Ychwanegu',
  remove: 'Tynnu',
  moveUp: 'I fyny',
  moveDown: 'I lawr',
  newPattern: '(dim patrwm)',
  noSelection: 'Dewiswch reol ar y chwith neu ychwanegwch un.',
  trigger: 'Sbardun',
  triggers: { doubleClick: 'Clic dwbl' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Bysellau a ddelir (dim un wedi’i thicio = heb fysell)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} ar ${pattern || '(dim patrwm)'}`,
  shadowed: 'Byth yn rhedeg: mae’r un rheol uwch ei phen.',
  shadowedHint:
    'Mae gan reol uwch yr un sbardun, bysellau a phatrwm, felly nid yw hon byth yn rhedeg. Newidiwch y bysellau neu’r patrwm, neu tynnwch hi.',
  pattern: 'Patrwm ffeil',
  patternHelp:
    'Er enghraifft *.js – sawl un wedi’u gwahanu â ; neu fylchau; nid oes gwahaniaeth rhwng priflythrennau a llythrennau bach.',
  confirm: 'Gofyn cyn rhedeg',
  terminal: 'Rhedeg mewn ffenestr derfynell',
  command: 'Gorchymyn',
  commandHelp:
    'Er enghraifft node %N – yn rhedeg yn ffolder y ffeil. %N neu %name enw’r ffeil · %P%N llwybr llawn · %O enw heb estyniad · %E estyniad · %T ffolder y panel arall · %% arwydd canran. Mae dyfynodau’n grwpio geiriau.',
  problems: {
    trigger:
      'Mae’r sbardun hwn neu un o’i fysellau’n anhysbys i’r fersiwn hwn – dewiswch sbardun a’r bysellau eto.',
    pattern: 'Mae’r patrwm ffeil yn wag.',
    program: 'Rhaid i’r gorchymyn ddechrau ag enw rhaglen neu lwybr absoliwt, heb ddalfannau.',
    params_quote: 'Nid yw dyfynnod yn y gorchymyn wedi’i gau.',
    params_files: 'Rhaid i %S fod yn air ar ei ben ei hun.',
    too_long: 'Mae gormod o eiriau yn y gorchymyn.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Cywirwch y rheolau sydd wedi’u marcio yn gyntaf.',
  help: 'Cymorth',
  cancel: 'Canslo',
  save: 'Cadw',
  saveFailed: (reason: string) => `Methwyd cadw: ${reason}`,
  loadFailed: (reason: string) => `Methwyd llwytho’r gweithredoedd clic dwbl: ${reason}`,
  confirmTitle: 'Rhedeg y gorchymyn?',
  confirmRun: 'Rhedeg',
  started: (command: string, name: string) => `Cychwynnwyd ${command} ar gyfer ${name}`,
  menuRun: (command: string) => `Rhedeg: ${command}`,
  helpContent: {
    title: 'Cymorth: gweithredoedd clic dwbl',
    close: 'Cau',
    howHeading: 'Sut mae’n gweithio',
    how: 'Mae clic dwbl ar ffeil yn mynd drwy’r rheolau o’r brig. Mae’r un gyntaf gyda’r un bysellau wedi’u dal a phatrwm sy’n cyfateb yn rhedeg ei gorchymyn yn lle agor y ffeil. Os nad oes yr un yn cyfateb, mae’r ffeil yn agor fel arfer – hefyd gyda bysell wedi’i dal. Nid effeithir byth ar ffolderi, archifau, ffolderi gweinydd na’r olwg dyblygion, ac mae Enter bob amser yn agor y ffeil fel arfer.',
    fieldsHeading: 'Meysydd',
    fields: [
      {
        term: 'Sbardun',
        text: 'Yr hyn sy’n rhoi’r rheol ar waith. Am y tro, y clic dwbl yw hwn.',
      },
      {
        term: 'Bysellau a ddelir',
        text: 'Y bysellau y mae’n rhaid eu dal yn ystod y clic dwbl – y rhain yn union: nid yw rheol ar gyfer Shift+clic dwbl yn rhedeg ar glic dwbl plaen, ac nid yw rheol heb fysellau’n rhedeg ar Shift+clic dwbl. Mae ⌘ ar macOS yn cyfateb i Ctrl ar Windows a Linux. Mae Ctrl ar macOS yn agor y ddewislen cyd-destun ac felly nid yw’n cael ei gynnig. Mae rhai byrddau gwaith Linux yn symud y ffenestr gydag Alt+llusgo; yno, efallai na fydd Alt+clic dwbl yn cyrraedd yr ap.',
      },
      {
        term: 'Patrwm ffeil',
        text: 'Fe’i cymherir ag enw’r ffeil: mae * yn cynrychioli unrhyw destun, a ? un nod. Sawl patrwm: *.js;*.mjs. Nid oes gwahaniaeth rhwng priflythrennau a llythrennau bach.',
      },
      {
        term: 'Gofyn cyn rhedeg',
        text: 'Yn dangos y gorchymyn a’r ffeil yn gyntaf. Ystyr Enter yno yw Canslo: dim ond drwy’r botwm coch y mae’n rhedeg.',
      },
      {
        term: 'Rhedeg mewn ffenestr derfynell',
        text: 'Yn agor Terminal (macOS), cmd (Windows) neu eich rhaglen derfynell (Linux; $TERMINAL sy’n dod gyntaf). Gwelwch yr allbwn a gallwch ateb cwestiynau; wedyn mae’r ffenestr yn aros ar agor gydag anogwr yn ffolder y ffeil. Heb yr opsiwn hwn mae’r rhaglen yn rhedeg o’r golwg, a dim ond methiant i gychwyn a gaiff ei adrodd.',
      },
      {
        term: 'Gorchymyn',
        text: 'Y rhaglen yn gyntaf, yna ei hargumentau. Enw a geir yn PATH neu lwybr llawn yw’r rhaglen; ~ yw eich ffolder gartref. Mae’n rhedeg yn ffolder y ffeil.',
      },
    ],
    placeholdersHeading: 'Dalfannau',
    placeholdersIntro:
      'Ar gyfer y ffeil /home/marc/docs/report final.js gyda /backup yn y panel arall:',
    placeholders: [
      'Enw’r ffeil',
      'Llwybr llawn',
      'Enw heb estyniad',
      'Estyniad heb y dot',
      'Ffolder y ffeil',
      'Ffolder y panel arall',
      'Arwydd canran',
    ],
    placeholdersNote:
      'Mae enw â bylchau’n aros yn un argument, felly nid oes angen dyfynodau arno.',
    examplesHeading: 'Enghreifftiau',
    examples: [
      'Yn rhedeg sgript; gyda ffenestr derfynell gwelwch yr hyn y mae’n ei argraffu.',
      'Argument sefydlog ar ôl y ffeil.',
      'Yn creu report final.mp3 wrth ochr y ffeil.',
      'Yn copïo’r ffeil i’r panel arall.',
    ],
    limitsHeading: 'Cyfyngiadau',
    keysHeading: 'Bysellau a ddelir',
    keysExample:
      'Enghraifft: dwy reol ar gyfer *.js – mae Shift+clic dwbl yn rhedeg node %N mewn ffenestr derfynell, a ⌘/Ctrl+clic dwbl yn rhedeg code %N. Nid oes rheol ar gyfer clic dwbl heb fysell, ac mae’n agor y ffeil fel arfer.',
    keysNote:
      'Mae clic gyda ⌘/Ctrl neu Shift yn marcio ffeiliau. Pan fydd rheol yn cymryd y clic dwbl, rhoddir y marciau yn ôl fel yr oeddent cyn y clic cyntaf – gallant ymddangos am eiliad.',
    limits:
      'Nid yw gorchmynion yn rhedeg drwy gragen, felly caiff |, && a > eu trosglwyddo fel testun plaen. Ar gyfer y rheini, ysgrifennwch sgript fach a rhedwch y sgript. Mae dyfynodau dwbl yn grwpio sawl gair yn un argument. Ar Windows, nid oes modd trosglwyddo dyfynnod dwbl mewn ffenestr derfynell.',
  },
};
