import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Gníomhartha déchliceála',
  intro:
    'An rud a dhéanann déchliceáil ar chomhad a mheaitseálann in ionad é a oscailt – le heochracha á gcoinneáil síos nó gan iad (Shift, ⌘/Ctrl, Alt). Is í an chéad riail ón mbarr leis na heochracha céanna agus le patrún a mheaitseálann a bhuann. Ní théann aon rud trí bhlaosc – is argóint amháin é gach focal den ordú. Ritheann sé sa chúlra mura roghnaíonn tú fuinneog teirminéil. Tá rialacha a mheaitseálann i roghchlár comhthéacs an chomhaid freisin (deaschliceáil).',
  rules: 'Rialacha',
  noRules: 'Níl aon riail ann fós – cuir ceann leis leis an gcnaipe thíos.',
  listHelp: 'Alt+↑/↓: bog, Delete: bain.',
  add: 'Cuir leis',
  remove: 'Bain',
  moveUp: 'Suas',
  moveDown: 'Síos',
  newPattern: '(gan phatrún)',
  noSelection: 'Roghnaigh riail ar chlé nó cuir ceann leis.',
  trigger: 'Truicear',
  triggers: { doubleClick: 'Déchliceáil' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Eochracha á gcoinneáil síos (gan aon cheann ticeáilte = gan eochair)',
  modifierNames: {
    macos: { mod: 'Command', alt: 'Option', shift: 'Shift' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind} ar ${pattern || '(gan phatrún)'}`,
  shadowed: 'Ní ritheann sí choíche: tá an riail chéanna os a cionn.',
  shadowedHint:
    'Tá an truicear, na heochracha agus an patrún céanna ag riail os a cionn, mar sin ní ritheann an ceann seo choíche. Athraigh na heochracha nó an patrún, nó bain an riail.',
  pattern: 'Patrún comhaid',
  patternHelp:
    'Mar shampla *.js – roinnt patrún scartha le ; nó spásanna, is cuma faoi cheannlitreacha nó litreacha beaga.',
  confirm: 'Fiafraigh díom roimh rith',
  terminal: 'Rith i bhfuinneog teirminéil',
  command: 'Ordú',
  commandHelp:
    'Mar shampla node %N – ritheann sé i bhfillteán an chomhaid. %N nó %name ainm an chomhaid · %P%N conair iomlán · %O ainm gan iarmhír · %E iarmhír · %T fillteán an phainéil eile · %% comhartha céatadáin. Grúpálann comharthaí athfhriotail focail.',
  problems: {
    trigger:
      'Ní aithníonn an leagan seo an truicear seo nó ceann dá eochracha – roghnaigh truicear agus na heochracha arís.',
    pattern: 'Tá an patrún comhaid folamh.',
    program:
      'Caithfidh an t-ordú tosú le hainm cláir nó le conair absalóideach, gan ionadchoinneálaithe.',
    params_quote: 'Tá comhartha athfhriotail san ordú gan dúnadh.',
    params_files: 'Caithfidh %S a bheith ina fhocal leis féin.',
    too_long: 'Tá an iomarca focal san ordú.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Ceartaigh na rialacha marcáilte ar dtús.',
  help: 'Cabhair',
  cancel: 'Cealaigh',
  save: 'Sábháil',
  saveFailed: (reason: string) => `Níorbh fhéidir sábháil: ${reason}`,
  loadFailed: (reason: string) => `Níorbh fhéidir na gníomhartha déchliceála a lódáil: ${reason}`,
  confirmTitle: 'An t-ordú a rith?',
  confirmRun: 'Rith',
  started: (command: string, name: string) => `Tosaíodh ${command} le haghaidh ${name}`,
  menuRun: (command: string) => `Rith: ${command}`,
  helpContent: {
    title: 'Cabhair: gníomhartha déchliceála',
    close: 'Dún',
    howHeading: 'Conas a oibríonn sé',
    how: 'Téann déchliceáil ar chomhad trí na rialacha ón mbarr. Ritheann an chéad cheann leis na heochracha céanna á gcoinneáil síos agus le patrún a mheaitseálann a hordú in ionad an comhad a oscailt. Mura meaitseálann aon cheann, osclaítear an comhad mar is gnách – fiú le heochair á coinneáil síos. Ní bhaineann sé choíche le fillteáin, cartlanna, fillteáin freastalaí ná amharc na ndúblach, agus osclaíonn Enter an comhad mar is gnách i gcónaí.',
    fieldsHeading: 'Réimsí',
    fields: [
      {
        term: 'Truicear',
        text: 'An rud a chuireann an riail ag obair. Faoi láthair is í an déchliceáil í.',
      },
      {
        term: 'Eochracha á gcoinneáil síos',
        text: 'Na heochracha a chaithfear a choinneáil síos le linn na déchliceála – iad seo go beacht: ní ritheann riail do Shift+déchliceáil le déchliceáil lom, agus ní ritheann riail gan eochracha le Shift+déchliceáil. Is ionann ⌘ ar macOS agus Ctrl ar Windows agus Linux. Osclaíonn Ctrl ar macOS an roghchlár comhthéacs agus mar sin ní thairgtear é. Bogann roinnt deasc Linux an fhuinneog le Alt+tarraingt; ansin seans nach sroichfidh Alt+déchliceáil an aip.',
      },
      {
        term: 'Patrún comhaid',
        text: 'Cuirtear i gcomparáid é le hainm an chomhaid: seasann * do théacs ar bith, ? do charachtar amháin. Roinnt patrún: *.js;*.mjs. Is cuma faoi cheannlitreacha nó litreacha beaga.',
      },
      {
        term: 'Fiafraigh díom roimh rith',
        text: 'Taispeánann sé an t-ordú agus an comhad ar dtús. Ciallaíonn Enter “Cealaigh” ansin: ní ritheann sé ach tríd an gcnaipe dearg.',
      },
      {
        term: 'Rith i bhfuinneog teirminéil',
        text: 'Osclaíonn sé Terminal (macOS), cmd (Windows) nó do chlár teirminéil (Linux; bíonn tús áite ag $TERMINAL). Feiceann tú an t-aschur agus is féidir leat ceisteanna a fhreagairt; ina dhiaidh sin fanann an fhuinneog oscailte le leid i bhfillteán an chomhaid. Gan an rogha seo ritheann an clár go dofheicthe agus ní thuairiscítear ach tosú ar theip air.',
      },
      {
        term: 'Ordú',
        text: 'An clár ar dtús, ansin a argóintí. Is ainm atá le fáil sa PATH nó conair iomlán é an clár; is é ~ d’fhillteán baile. Ritheann sé i bhfillteán an chomhaid.',
      },
    ],
    placeholdersHeading: 'Ionadchoinneálaithe',
    placeholdersIntro: 'Don chomhad /home/marc/docs/report final.js le /backup sa phainéal eile:',
    placeholders: [
      'Ainm an chomhaid',
      'Conair iomlán',
      'Ainm gan iarmhír',
      'Iarmhír gan an ponc',
      'Fillteán an chomhaid',
      'Fillteán an phainéil eile',
      'Comhartha céatadáin',
    ],
    placeholdersNote:
      'Fanann ainm le spásanna mar argóint amháin, mar sin níl comharthaí athfhriotail de dhíth air.',
    examplesHeading: 'Samplaí',
    examples: [
      'Ritheann sé script; le fuinneog teirminéil feiceann tú an méid a phriontálann sí.',
      'Argóint sheasta i ndiaidh an chomhaid.',
      'Cruthaíonn sé report final.mp3 in aice leis an gcomhad.',
      'Cóipeálann sé an comhad go dtí an painéal eile.',
    ],
    limitsHeading: 'Teorainneacha',
    keysHeading: 'Eochracha á gcoinneáil síos',
    keysExample:
      'Sampla: dhá riail do *.js – ritheann Shift+déchliceáil node %N i bhfuinneog teirminéil, ritheann ⌘/Ctrl+déchliceáil code %N. Níl aon riail ag déchliceáil gan eochair agus osclaíonn sí an comhad mar is gnách.',
    keysNote:
      'Marcálann cliceáil le ⌘/Ctrl nó Shift comhaid. Nuair a ghlacann riail leis an déchliceáil, cuirtear na marcanna ar ais mar a bhí siad roimh an gcéad chliceáil – seans go bhfeicfear iad ar feadh meandair.',
    limits:
      'Ní ritheann orduithe trí bhlaosc, mar sin cuirtear |, && agus > ar aghaidh mar ghnáth-théacs. Dóibh sin, scríobh script bheag agus rith an script. Grúpálann comharthaí athfhriotail dúbailte roinnt focal in aon argóint amháin. Ar Windows, ní féidir comhartha athfhriotail dúbailte a chur ar aghaidh i bhfuinneog teirminéil.',
  },
};
