import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, noun } from './words';

const clients = noun('chliant', 'chliant', 'gcliant', 'cliant');
const calls = noun('ghlao', 'ghlao', 'nglao', 'glao');

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Rochtain trí MCP',
  pairQuestion: (client: string) => `Ba mhaith le “${client}” oibriú le Files and Folders.`,
  pairWhat:
    'Tá cead aige na fillteáin oscailte, na cluaisíní agus na comhaid mharcáilte a fheiceáil, cuardach agus comparáid a dhéanamh sna fillteáin cheadaithe, an t-amharc a stiúradh agus oibríochtaí comhad a mholadh. Ní chóipeáiltear, ní bhogtar, ní athainmnítear agus ní scriostar aon rud gan do dheimhniú san fhuinneog seo.',
  pairName:
    'Tagann an t-ainm ón gclár féin agus ní féidir é a fhíorú. Diúltaigh mura tusa a thosaigh é.',
  pairContentOn: 'Tá cead ábhar comhad a léamh (Socruithe → MCP).',
  pairContentOff: 'Níl cead ábhar comhad a léamh (Socruithe → MCP).',
  deny: 'Diúltaigh',
  once: 'Ceadaigh uair amháin',
  always: 'Ceadaigh i gcónaí',
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${clients(n)}`,
  indicatorTitle: (clients: string) =>
    `Ceangailte trí MCP: ${clients} – cliceáil chun an loga a fheiceáil`,
  logTitle: 'MCP',
  off: 'Tá MCP casta as. Níl aon rud ag éisteacht. Cas air é faoi Socruithe → MCP.',
  listening:
    'Tá MCP casta air. Ní féidir ach le cláir ó do chuntas úsáideora féin ar an ríomhaire seo ceangal.',
  notListening: (reason: string) => `Tá MCP casta air ach níl sé ag éisteacht: ${reason}`,
  reasons: {
    unsupported: 'níl sé ar fáil ar an ardán seo go fóill.',
    in_use: 'tá Files and Folders eile atá ag rith ag freastal ar MCP cheana.',
    socket_path_too_long: 'tá conair an tsoicéid rófhada don chóras seo.',
    io: 'níorbh fhéidir an soicéad a chruthú.',
    not_available: 'níl an fillteán baile ar eolas.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'cúis anaithnid.',
  clients: 'Ceangailte',
  noClients: 'Níl aon chliant ceangailte.',
  since: (time: string) => `ó ${time}`,
  calls: (n: number) => calls(n),
  notPaired: 'gan cheadú fós',
  disconnect: 'Dícheangail',
  disconnectAll: 'Dícheangail gach ceann',
  log: 'Glaonna an tseisiúin seo',
  logNote: 'Coinnítear sa chuimhne amháin é – gan chonairí, ainmneacha ná ábhar.',
  noCalls: 'Níl aon ghlao ann fós.',
  colTime: 'Am',
  colClient: 'Cliant',
  colTool: 'Uirlis',
  colCount: 'Míreanna',
  colOutcome: 'Toradh',
  close: 'Dún',
  proposalFrom: (client: string) => `Moladh ó “${client}”.`,
  proposalCheck: 'Seiceáil é sula ndeimhníonn tú – ní tharlaíonn aon rud go dtí sin.',
  proposalKeys:
    'Deimhnigh le cliceáil nó le Ctrl/⌘+Enter; ní dhéanann Enter leis féin aon rud anseo.',
  proposalLocked: 'Féach ar an moladh ar dtús.',
  changedBy: (client: string) => `D’athraigh “${client}” an roghnú nó an sprioc trí MCP.`,
  changedCheck: 'Seiceáil cad a dhéanfadh an dialóg seo sula ndeimhníonn tú.',
  viewLocked: 'tá cliant MCP díreach tar éis an t-amharc a athrú – fan meandar',
  indicatorChanged: (client: string) => `MCP: d’athraigh ${client} an t-amharc`,
  indicatorChangedTitle: (client: string) =>
    `D’athraigh “${client}” marcanna, cúrsóir nó fillteán trí MCP. Go dtí go n-athraíonn tú féin iad, iarrann Cóipeáil, Bog agus Scrios deimhniú mar a dhéantar le moladh. Cliceáil chun an loga a fheiceáil.`,
  pairKeys: 'Tá cliceáil de dhíth chun ceadú. Diúltaíonn Esc.',
  allEntries: (n: number) =>
    n === 1 ? `${entries(n)}:` : `Na hiontrálacha go léir (${entries(n)}):`,
  renameList: 'Is é an moladh a thugann na hainmneacha; níl feidhm ag na rialacha.',
  mkdirList: 'Is é an moladh a thugann na hainmneacha.',
};
