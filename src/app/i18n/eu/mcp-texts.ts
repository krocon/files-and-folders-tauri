import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'MCP bidezko sarbidea',
  pairQuestion: (client: string) =>
    `“${client}” programak Files and Folders aplikazioarekin lan egin nahi du.`,
  pairWhat:
    'Irekitako karpetak, fitxak eta markatutako fitxategiak ikus ditzake, baimendutako karpeten barruan bilatu eta konparatu, ikuspegia gidatu eta fitxategi-eragiketak proposatu. Leiho honetan zuk berretsi gabe ez da ezer kopiatzen, eramaten, berrizendatzen edo ezabatzen.',
  pairName: 'Izena programatik bertatik dator eta ezin da egiaztatu. Ukatu zuk abiarazi ez baduzu.',
  pairContentOn: 'Fitxategien edukiak irakur daitezke (Ezarpenak → MCP).',
  pairContentOff: 'Fitxategien edukiak ezin dira irakurri (Ezarpenak → MCP).',
  deny: 'Ukatu',
  once: 'Baimendu behin',
  always: 'Baimendu beti',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} bezero`,
  indicatorTitle: (clients: string) =>
    `MCP bidez konektatuta: ${clients} – egin klik erregistroa ikusteko`,
  logTitle: 'MCP',
  off: 'MCP desaktibatuta dago. Ez dago ezer entzuten. Aktibatu hemen: Ezarpenak → MCP.',
  listening:
    'MCP aktibatuta dago. Ordenagailu honetako zure erabiltzaile-kontuko programak bakarrik konekta daitezke.',
  notListening: (reason: string) => `MCP aktibatuta dago, baina ez du entzuten: ${reason}`,
  reasons: {
    unsupported: 'oraindik ez dago erabilgarri plataforma honetan.',
    in_use: 'martxan dagoen beste Files and Folders aplikazio batek MCP eskaintzen du dagoeneko.',
    socket_path_too_long: 'socketaren bide-izena luzeegia da sistema honentzat.',
    io: 'ezin izan da socketa sortu.',
    not_available: 'karpeta nagusia ezezaguna da.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'arrazoi ezezaguna.',
  clients: 'Konektatuta',
  noClients: 'Ez dago bezerorik konektatuta.',
  since: (time: string) => `noiztik: ${time}`,
  calls: (n: number) => (n === 1 ? 'dei 1' : `${n} dei`),
  notPaired: 'oraindik baimendu gabe',
  disconnect: 'Deskonektatu',
  disconnectAll: 'Deskonektatu guztiak',
  log: 'Saio honetako deiak',
  logNote: 'Memorian bakarrik mantentzen dira – bide-izenik, izenik edo edukirik gabe.',
  noCalls: 'Oraindik ez dago deirik.',
  colTime: 'Ordua',
  colClient: 'Bezeroa',
  colTool: 'Tresna',
  colCount: 'Elementuak',
  colOutcome: 'Emaitza',
  close: 'Itxi',
  // proposals
  proposalFrom: (client: string) => `“${client}” bezeroaren proposamena.`,
  proposalCheck: 'Egiaztatu berretsi aurretik – ez da ezer gertatzen berretsi arte.',
  proposalKeys:
    'Berretsi klik batekin edo Ctrl/⌘+Enter teklekin; Enter teklak bakarrik ez du ezer egiten hemen.',
  proposalLocked: 'Begiratu proposamena lehenik.',
  changedBy: (client: string) => `“${client}” bezeroak hautapena edo helburua aldatu du MCP bidez.`,
  changedCheck: 'Egiaztatu zer egingo lukeen elkarrizketa-koadro honek berretsi aurretik.',
  viewLocked: 'MCP bezero batek ikuspegia aldatu berri du – itxaron une bat',
  indicatorChanged: (client: string) => `MCP: ${client} bezeroak ikuspegia aldatu du`,
  indicatorChangedTitle: (client: string) =>
    `“${client}” bezeroak markak, kurtsorea edo karpeta aldatu ditu MCP bidez. Zuk zeuk aldatu arte, Kopiatu, Eraman eta Ezabatu eragiketek proposamenetan bezala galdetzen dute. Egin klik erregistroa ikusteko.`,
  pairKeys: 'Baimentzeko klik bat behar da. Esc teklak ukatu egiten du.',
  allEntries: (n: number) => (n === 1 ? 'Sarrera 1:' : `Sarrera guztiak (${n}):`),
  renameList: 'Izenak proposamenak ematen ditu; arauak ez dira aplikatzen.',
  mkdirList: 'Izenak proposamenak ematen ditu.',
};
