import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

const clientsOf = counted('klijent', 'klijenti');
const callsOf = counted('sejħa', 'sejħiet');

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Aċċess permezz ta’ MCP',
  pairQuestion: (client: string) => `“${client}” irid jaħdem ma’ Files and Folders.`,
  pairWhat:
    'Jista’ jara l-folders miftuħa, it-tabs u l-fajls immarkati, ifittex u jqabbel ġewwa l-folders permessi, jikkontrolla d-dehra u jipproponi operazzjonijiet tal-fajls. Xejn ma jiġi kkopjat, jitmexxa, jingħata isem ġdid jew jitħassar mingħajr il-konferma tiegħek f’din it-tieqa.',
  pairName:
    'L-isem jiġi mill-programm innifsu u ma jistax jiġi vverifikat. Irrifjuta jekk ma bdejtux int.',
  pairContentOn: 'Il-kontenut tal-fajls jista’ jinqara (Settings → MCP).',
  pairContentOff: 'Il-kontenut tal-fajls ma jistax jinqara (Settings → MCP).',
  deny: 'Irrifjuta',
  once: 'Ippermetti darba',
  always: 'Ippermetti dejjem',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${clientsOf(n)}`,
  indicatorTitle: (clients: string) =>
    `Konnessi permezz ta’ MCP: ${clients} – ikklikkja għar-reġistru`,
  logTitle: 'MCP',
  off: 'MCP huwa mitfi. Xejn mhu qed jisma’. Ixgħelu taħt Settings → MCP.',
  listening:
    'MCP huwa mixgħul. Jistgħu jikkonnettjaw biss programmi tal-kont tal-utent tiegħek fuq dan il-kompjuter.',
  notListening: (reason: string) => `MCP huwa mixgħul iżda mhux qed jisma’: ${reason}`,
  reasons: {
    unsupported: 'għadu mhux disponibbli fuq din il-pjattaforma.',
    in_use: 'istanza oħra ta’ Files and Folders li qed taħdem diġà toffri l-MCP.',
    socket_path_too_long: 'il-mogħdija tas-socket hija twila wisq għal din is-sistema.',
    io: 'is-socket ma setax jinħoloq.',
    not_available: 'il-folder personali mhuwiex magħruf.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'raġuni mhux magħrufa.',
  clients: 'Konnessi',
  noClients: 'L-ebda klijent mhu konness.',
  since: (time: string) => `minn ${time}`,
  calls: (n: number) => callsOf(n),
  notPaired: 'għadu mhux permess',
  disconnect: 'Skonnettja',
  disconnectAll: 'Skonnettja kollox',
  log: 'Sejħiet ta’ din is-sessjoni',
  logNote: 'Jinżamm biss fil-memorja – mingħajr mogħdijiet, ismijiet jew kontenut.',
  noCalls: 'Għad m’hemmx sejħiet.',
  colTime: 'Ħin',
  colClient: 'Klijent',
  colTool: 'Għodda',
  colCount: 'Elementi',
  colOutcome: 'Riżultat',
  close: 'Agħlaq',
  // proposals
  proposalFrom: (client: string) => `Proposta minn “${client}”.`,
  proposalCheck: 'Iċċekkjaha qabel ma tikkonferma – sa dakinhar ma jiġri xejn.',
  proposalKeys: 'Ikkonferma bi klikk jew b’Ctrl/⌘+Enter; Enter waħdu ma jagħmel xejn hawn.',
  proposalLocked: 'L-ewwel ħares lejn il-proposta.',
  changedBy: (client: string) =>
    `“${client}” biddel l-għażla jew id-destinazzjoni permezz ta’ MCP.`,
  changedCheck: 'Iċċekkja x’se jagħmel dan id-djalogu qabel ma tikkonferma.',
  viewLocked: 'klijent MCP għadu kemm biddel id-dehra – stenna mument',
  indicatorChanged: (client: string) => `MCP: ${client} biddel id-dehra`,
  indicatorChangedTitle: (client: string) =>
    `“${client}” biddel il-marki, il-kursur jew il-folder permezz ta’ MCP. Sakemm ma tbiddilhomx int stess, Ikkopja, Mexxi u Ħassar jistaqsu bħal għal proposta. Ikklikkja għar-reġistru.`,
  pairKeys: 'Biex tippermetti trid tikklikkja. Esc jirrifjuta.',
  allEntries: (n: number) => (n === 1 ? '1 element:' : `Kollha: ${entries(n)}:`),
  renameList: 'L-ismijiet huma mogħtija mill-proposta; ir-regoli ma japplikawx.',
  mkdirList: 'L-ismijiet huma mogħtija mill-proposta.',
};
