import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Roghchlár tosaithe',
  title: 'Athraigh an roghchlár tosaithe',
  intro:
    'Do roghchlár mearthosaithe féin (roghchlár “Tosaigh”, Alt+S): cláir agus scripteanna le paraiméadair, fillteáin le léim chucu, fo-roghchláir. Ní théann aon rud trí bhlaosc – is argóint amháin é gach focal paraiméadair.',
  entries: 'Iontrálacha',
  noEntries: 'Níl aon iontráil ann fós – cuir ceann leis leis na cnaipí thíos.',
  listHelp:
    'Alt+↑/↓: bog, Alt+→/←: isteach san fho-roghchlár os a chionn / amach as, Delete: bain.',
  kinds: {
    program: 'Clár',
    folder: 'Fillteán',
    submenu: 'Fo-roghchlár',
    separator: 'Deighilteoir',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Fillteán',
  addSubmenu: 'Fo-roghchlár',
  addSeparator: 'Deighilteoir',
  addCurrentFolder: 'An fillteán reatha',
  addCursorFile: 'An comhad faoin gcúrsóir',
  addGroup: 'Cuir leis',
  arrangeGroup: 'Cóirigh',
  moveUp: 'Suas',
  moveDown: 'Síos',
  indent: 'Isteach i bhfo-roghchlár',
  outdent: 'Amach as an bhfo-roghchlár',
  remove: 'Bain',
  details: 'Iontráil',
  noSelection: 'Roghnaigh iontráil ar chlé nó cuir ceann leis.',
  label: 'Teideal',
  program: 'Ordú (clár nó script)',
  programHelp:
    'Ainm cláir atá le fáil sa PATH (code, notepad.exe) nó conair absalóideach; is é ~ d’fhillteán baile. Ar macOS, .app freisin.',
  params: 'Paraiméadair',
  paramsHelp:
    '%P%N an comhad faoin gcúrsóir (conair iomlán) · %N a ainm · %O ainm gan iarmhír · %E iarmhír · %P / %T fillteán an phainéil ghníomhaigh / an phainéil eile · %S gach iontráil mharcáilte · %% comhartha céatadáin. Grúpálann comharthaí athfhriotail focail.',
  workingDir: 'Fillteán tosaigh',
  workingDirHelp: 'Folamh = fillteán an phainéil ghníomhaigh. Ceadaítear %P, %T agus ~.',
  terminal: 'Rith i bhfuinneog teirminéil',
  terminalHelp: 'Taispeánann sé an t-aschur; fanann an fhuinneog oscailte ina dhiaidh sin.',
  folder: 'Fillteán',
  folderHelp: 'Conair absalóideach nó ~/… – téann an painéal gníomhach ansin.',
  shortcut: 'Aicearra',
  shortcutHelp:
    'Roghnach, sa nodaireacht chéanna le mapa na n-eochracha, ar nós Alt+Shift+1 nó Mod+Shift+E.',
  shortcutInvalid: 'Ní aicearra bailí é seo.',
  shortcutTaken: (owner: string) => `In úsáid cheana ag “${owner}”.`,
  separatorInfo: 'Líne roinnte idir iontrálacha.',
  submenuInfo:
    'Baineann na hiontrálacha thíos faoi a bhfuil níos mó eangaithe orthu leis an bhfo-roghchlár seo.',
  newProgram: 'Clár nua',
  newFolder: 'Fillteán nua',
  newSubmenu: 'Fo-roghchlár nua',
  problems: {
    label: 'Tá an teideal folamh.',
    program:
      'Caithfidh an t-ordú a bheith ina ainm cláir nó ina chonair absalóideach, gan ionadchoinneálaithe.',
    folder: 'Caithfidh an fillteán a bheith ina chonair absalóideach (nó tosú le ~).',
    params_quote: 'Tá comhartha athfhriotail sna paraiméadair gan dúnadh.',
    params_files: 'Caithfidh %S a bheith ina fhocal paraiméadair leis féin.',
    working_dir: 'Caithfidh an fillteán tosaigh a bheith absalóideach (nó tosú le %P, %T nó ~).',
    too_deep: 'An iomarca fo-roghchlár neadaithe.',
    too_long: 'An iomarca paraiméadar.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) => `Ní mór ${entries(n)} a cheartú roimh shábháil.`,
  file: (path: string) => `Sábháilte in ${path}`,
  cancel: 'Cealaigh',
  save: 'Sábháil',
  saveFailed: (reason: string) => `Níorbh fhéidir sábháil: ${reason}`,
  loadFailed: (reason: string) => `Níorbh fhéidir an roghchlár tosaithe a lódáil: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `Tosaíodh ${label}` : `Tosaíodh ${label} (×${n})`,
  noFolder: 'Níl fillteán sa phainéal gníomhach.',
  tooMany: (max: number) => `${entries(max)} ar a mhéad.`,
};
