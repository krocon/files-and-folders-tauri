import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Zougrëff iwwer MCP',
  pairQuestion: (client: string) => `„${client}“ wëll mat Files and Folders schaffen.`,
  pairWhat:
    'Hien däerf déi oppen Dossieren, Tabs a markéiert Fichiere gesinn, an den erlaabten Dossiere sichen a vergläichen, d’Usiicht steieren an Operatioune mat Fichiere proposéieren. Näischt gëtt kopéiert, geréckelt, ëmbenannt oder geläscht, ouni datt Dir et an dëser Fënster confirméiert.',
  pairName:
    'Den Numm kënnt vum Programm selwer a kann net iwwerpréift ginn. Refuséiert, wann Dir en net gestart hutt.',
  pairContentOn: 'Inhalter vu Fichieren däerfe gelies ginn (Astellungen → MCP).',
  pairContentOff: 'Inhalter vu Fichieren däerfen net gelies ginn (Astellungen → MCP).',
  deny: 'Refuséieren',
  once: 'Eng Kéier erlaben',
  always: 'Ëmmer erlaben',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} Clienten`,
  indicatorTitle: (clients: string) => `Iwwer MCP verbonnen: ${clients} – klickt fir de Protokoll`,
  logTitle: 'MCP',
  off: 'MCP ass ausgeschalt. Näischt lauschtert. Schalt et ënner Astellungen → MCP un.',
  listening:
    'MCP ass un. Nëmme Programmer vun Ärem Benotzerkont op dësem Computer kënne sech verbannen.',
  notListening: (reason: string) => `MCP ass un, lauschtert awer net: ${reason}`,
  reasons: {
    unsupported: 'op dëser Plattform nach net disponibel.',
    in_use: 'en anere Files and Folders, dee leeft, bitt MCP schonn un.',
    socket_path_too_long: 'de Pad vum Socket ass ze laang fir dëse System.',
    io: 'de Socket konnt net erstallt ginn.',
    not_available: 'den Home-Dossier ass onbekannt.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'onbekannte Grond.',
  clients: 'Verbonnen',
  noClients: 'Kee Client ass verbonnen.',
  since: (time: string) => `zanter ${time}`,
  calls: (n: number) => (n === 1 ? '1 Opruff' : `${n} Opriff`),
  notPaired: 'nach net erlaabt',
  disconnect: 'Trennen',
  disconnectAll: 'All trennen',
  log: 'Opriff vun dëser Sessioun',
  logNote: 'Bleift nëmmen am Aarbechtsspäicher – ouni Pied, Nimm oder Inhalter.',
  noCalls: 'Nach keng Opriff.',
  colTime: 'Zäit',
  colClient: 'Client',
  colTool: 'Tool',
  colCount: 'Elementer',
  colOutcome: 'Resultat',
  close: 'Zoumaachen',
  // proposals
  proposalFrom: (client: string) => `Virschlag vun „${client}“.`,
  proposalCheck: 'Kontrolléiert en, ier Dir confirméiert – virdru geschitt näischt.',
  proposalKeys: 'Confirméiert mat engem Klick oder Ctrl/⌘+Enter; Enter eleng mécht hei näischt.',
  proposalLocked: 'Kuckt Iech de Virschlag fir d’éischt un.',
  changedBy: (client: string) => `„${client}“ huet d’Auswiel oder d’Zil iwwer MCP geännert.`,
  changedCheck: 'Kontrolléiert, wat dësen Dialog maache géif, ier Dir confirméiert.',
  viewLocked: 'en MCP-Client huet grad d’Usiicht geännert – waart ee Moment',
  indicatorChanged: (client: string) => `MCP: ${client} huet d’Usiicht geännert`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ huet iwwer MCP Markéierungen, Cursor oder Dossier geännert. Bis Dir se selwer ännert, froe Kopéieren, Réckelen a Läsche wéi bei engem Virschlag. Klickt fir de Protokoll.`,
  pairKeys: 'Fir z’erlaben, muss ee klicken. Esc refuséiert.',
  allEntries: (n: number) => (n === 1 ? '1 Element:' : `All ${n} Elementer:`),
  renameList: 'D’Nimm gi vum Virschlag virginn; d’Reegele gëllen net.',
  mkdirList: 'D’Nimm gi vum Virschlag virginn.',
};
