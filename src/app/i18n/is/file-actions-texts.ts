import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the double-click actions (design 072). */
export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Aðgerðir við tvísmell',
  intro:
    'Það sem tvísmellur á skrá sem passar gerir í stað þess að opna hana – með eða án lykla sem er haldið niðri (Shift, ⌘/Ctrl, Alt). Fyrsta reglan ofan frá með sömu lyklum og mynstri sem passar gildir. Ekkert er keyrt í gegnum skel – hvert orð skipunarinnar er eitt viðfang. Keyrt er í bakgrunni nema þú veljir útstöðvarglugga. Reglur sem passa eru líka í samhengisvalmynd skrárinnar (hægrismellur).',
  rules: 'Reglur',
  noRules: 'Engar reglur enn – bættu við með hnappinum hér fyrir neðan.',
  listHelp: 'Alt+↑/↓ færir, Delete fjarlægir.',
  add: 'Bæta við',
  remove: 'Fjarlægja',
  moveUp: 'Upp',
  moveDown: 'Niður',
  newPattern: '(ekkert mynstur)',
  noSelection: 'Veldu reglu vinstra megin eða bættu við nýrri.',
  trigger: 'Kveikja',
  triggers: { doubleClick: 'Tvísmellur' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Lyklum haldið niðri (ekkert hakað = án lykils)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} á ${pattern || '(ekkert mynstur)'}`,
  shadowed: 'Keyrir aldrei: sama regla er fyrir ofan hana.',
  shadowedHint:
    'Regla fyrir ofan hefur sömu kveikju, lykla og mynstur og því keyrir þessi aldrei. Breyttu lyklunum eða mynstrinu, eða fjarlægðu hana.',
  pattern: 'Skráarmynstur',
  patternHelp:
    'Til dæmis *.js – fleiri en eitt aðskilin með ; eða bilum, há- og lágstafir skipta ekki máli.',
  confirm: 'Spyrja áður en keyrt er',
  terminal: 'Keyra í útstöðvarglugga',
  command: 'Skipun',
  commandHelp:
    'Til dæmis node %N – keyrir í möppu skrárinnar. %N eða %name heiti skrárinnar · %P%N full slóð · %O heiti án endingar · %E ending · %T mappa hins spjaldsins · %% prósentumerki. Gæsalappir halda orðum saman.',
  problems: {
    trigger:
      'Þessi útgáfa þekkir ekki kveikjuna eða einn af lyklum hennar – veldu kveikju og lykla aftur.',
    pattern: 'Skráarmynstrið er tómt.',
    program: 'Skipunin verður að byrja á heiti forrits eða algildri slóð, án staðgengla.',
    params_quote: 'Gæsalöpp í skipuninni er ekki lokað.',
    params_files: '%S verður að vera sérstakt orð.',
    too_long: 'Í skipuninni eru of mörg orð.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Lagfærðu merktu reglurnar fyrst.',
  help: 'Hjálp',
  cancel: 'Hætta við',
  save: 'Vista',
  saveFailed: (reason: string) => `Vistun mistókst: ${reason}`,
  loadFailed: (reason: string) => `Ekki tókst að hlaða inn aðgerðum við tvísmell: ${reason}`,
  confirmTitle: 'Keyra skipun?',
  confirmRun: 'Keyra',
  started: (command: string, name: string) => `${command} ræst fyrir ${name}`,
  /** Entry of a rule in the context menu of a matching file and in the command palette. */
  menuRun: (command: string) => `Keyra: ${command}`,
  helpContent: {
    title: 'Hjálp: aðgerðir við tvísmell',
    close: 'Loka',
    howHeading: 'Svona virkar þetta',
    how: 'Við tvísmell á skrá er farið í gegnum reglurnar ofan frá. Sú fyrsta þar sem sömu lyklum er haldið niðri og mynstrið passar keyrir skipunina sína í stað þess að opna skrána. Ef engin passar opnast skráin eins og venjulega – líka þegar lykli er haldið niðri. Þetta hefur aldrei áhrif á möppur, safnskrár, möppur á þjóni eða tvítakasýnina, og Enter opnar skrána alltaf á venjulegan hátt.',
    fieldsHeading: 'Reitir',
    fields: [
      {
        term: 'Kveikja',
        text: 'Það sem setur regluna af stað. Eins og er er það tvísmellur.',
      },
      {
        term: 'Lyklum haldið niðri',
        text: 'Lyklarnir sem þarf að halda niðri við tvísmellinn – nákvæmlega þessir: regla fyrir Shift+tvísmell keyrir ekki við venjulegan tvísmell og regla án lykla keyrir ekki við Shift+tvísmell. ⌘ á macOS er Ctrl á Windows og Linux. Ctrl á macOS opnar samhengisvalmyndina og er því ekki í boði. Sum Linux-skjáborð færa gluggann með Alt+drætti; þar er ekki víst að Alt+tvísmellur berist forritinu.',
      },
      {
        term: 'Skráarmynstur',
        text: 'Borið saman við skráarheitið: * stendur fyrir hvaða texta sem er, ? fyrir einn staf. Fleiri en eitt mynstur: *.js;*.mjs. Há- og lágstafir skipta ekki máli.',
      },
      {
        term: 'Spyrja áður en keyrt er',
        text: 'Sýnir fyrst skipunina og skrána. Þar jafngildir Enter „Hætta við“: aðeins er keyrt með rauða hnappinum.',
      },
      {
        term: 'Keyra í útstöðvarglugga',
        text: 'Opnar Terminal (macOS), cmd (Windows) eða útstöðvarforritið þitt (Linux; $TERMINAL hefur forgang). Þú sérð úttakið og getur svarað spurningum; á eftir er glugginn áfram opinn með kvaðningu í möppu skrárinnar. Án þessa valkosts keyrir forritið ósýnilega og aðeins er tilkynnt ef ekki tekst að ræsa það.',
      },
      {
        term: 'Skipun',
        text: 'Fyrst forritið, síðan viðföng þess. Forritið er heiti sem finnst í PATH eða full slóð; ~ er heimamappan þín. Það keyrir í möppu skrárinnar.',
      },
    ],
    placeholdersHeading: 'Staðgenglar',
    placeholdersIntro: 'Fyrir skrána /home/marc/docs/report final.js með /backup í hinu spjaldinu:',
    placeholders: [
      'Heiti skrárinnar',
      'Full slóð',
      'Heiti án endingar',
      'Ending án punktsins',
      'Mappa skrárinnar',
      'Mappa hins spjaldsins',
      'Prósentumerki',
    ],
    placeholdersNote: 'Heiti með bilum er áfram eitt viðfang og þarf því ekki gæsalappir.',
    examplesHeading: 'Dæmi',
    examples: [
      'Keyrir skriftu; í útstöðvarglugga sérðu hvað hún skrifar út.',
      'Fast viðfang á eftir skránni.',
      'Býr til report final.mp3 við hlið skrárinnar.',
      'Afritar skrána í hitt spjaldið.',
    ],
    limitsHeading: 'Takmarkanir',
    keysHeading: 'Lyklum haldið niðri',
    keysExample:
      'Dæmi: tvær reglur fyrir *.js – Shift+tvísmellur keyrir node %N í útstöðvarglugga, ⌘/Ctrl+tvísmellur keyrir code %N. Tvísmellur án lykils hefur enga reglu og opnar skrána eins og venjulega.',
    keysNote:
      'Smellur með ⌘/Ctrl eða Shift merkir skrár. Þegar regla tekur við tvísmellinum fara merkingarnar aftur í sama horf og fyrir fyrsta smellinn – þær gætu sést í augnablik.',
    limits:
      'Skipanir keyra ekki í gegnum skel og því eru |, && og > send áfram sem venjulegur texti. Fyrir slíkt skaltu skrifa litla skriftu og keyra hana. Tvöfaldar gæsalappir halda nokkrum orðum saman í einu viðfangi. Á Windows er ekki hægt að senda tvöfalda gæsalöpp áfram í útstöðvarglugga.',
  },
};
