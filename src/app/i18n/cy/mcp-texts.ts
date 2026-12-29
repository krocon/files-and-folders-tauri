import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Mynediad dros MCP',
  pairQuestion: (client: string) => `Mae “${client}” eisiau gweithio gyda Files and Folders.`,
  pairWhat:
    'Caiff weld y ffolderi a’r tabiau agored a’r ffeiliau sydd wedi’u marcio, chwilio a chymharu y tu mewn i’r ffolderi a ganiateir, llywio’r olwg a chynnig gweithrediadau ffeil. Ni chaiff dim ei gopïo, ei symud, ei ailenwi na’i ddileu heb eich cadarnhad yn y ffenestr hon.',
  pairName:
    'Daw’r enw gan y rhaglen ei hun ac nid oes modd ei ddilysu. Gwrthodwch os nad chi a’i cychwynnodd.',
  pairContentOn: 'Caniateir darllen cynnwys ffeiliau (Gosodiadau → MCP).',
  pairContentOff: 'Ni chaniateir darllen cynnwys ffeiliau (Gosodiadau → MCP).',
  deny: 'Gwrthod',
  once: 'Caniatáu unwaith',
  always: 'Caniatáu bob amser',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { two: 'gleient', few: 'chleient', many: 'chleient', other: 'cleient' })}`,
  indicatorTitle: (clients: string) => `Wedi cysylltu dros MCP: ${clients} – cliciwch i weld y log`,
  logTitle: 'MCP',
  off: 'Mae MCP wedi’i ddiffodd. Nid oes dim yn gwrando. Trowch ef ymlaen o dan Gosodiadau → MCP.',
  listening:
    'Mae MCP ymlaen. Dim ond rhaglenni eich cyfrif defnyddiwr chi ar y cyfrifiadur hwn all gysylltu.',
  notListening: (reason: string) => `Mae MCP ymlaen ond nid yw’n gwrando: ${reason}`,
  reasons: {
    unsupported: 'nid yw ar gael ar y platfform hwn eto.',
    in_use: 'mae copi arall o Files and Folders sy’n rhedeg eisoes yn gwasanaethu MCP.',
    socket_path_too_long: 'mae llwybr y soced yn rhy hir i’r system hon.',
    io: 'methwyd creu’r soced.',
    not_available: 'mae’r ffolder gartref yn anhysbys.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'rheswm anhysbys.',
  clients: 'Wedi cysylltu',
  noClients: 'Nid oes cleient wedi’i gysylltu.',
  since: (time: string) => `ers ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'alwad', two: 'alwad', other: 'galwad' })}`,
  notPaired: 'heb ei ganiatáu eto',
  disconnect: 'Datgysylltu',
  disconnectAll: 'Datgysylltu pob un',
  log: 'Galwadau’r sesiwn hon',
  logNote: 'Cedwir yn y cof yn unig – heb lwybrau, enwau na chynnwys.',
  noCalls: 'Dim galwadau eto.',
  colTime: 'Amser',
  colClient: 'Cleient',
  colTool: 'Offeryn',
  colCount: 'Eitemau',
  colOutcome: 'Canlyniad',
  close: 'Cau',
  // proposals
  proposalFrom: (client: string) => `Cynnig gan “${client}”.`,
  proposalCheck: 'Gwiriwch ef cyn cadarnhau – nid oes dim yn digwydd nes i chi wneud hynny.',
  proposalKeys:
    'Cadarnhewch â chlic neu Ctrl/⌘+Enter; nid yw Enter ar ei ben ei hun yn gwneud dim yma.',
  proposalLocked: 'Edrychwch ar y cynnig yn gyntaf.',
  changedBy: (client: string) => `Newidiodd “${client}” y marciau neu’r targed dros MCP.`,
  changedCheck: 'Gwiriwch beth fyddai’r deialog hwn yn ei wneud cyn cadarnhau.',
  viewLocked: 'mae cleient MCP newydd newid yr olwg – arhoswch eiliad',
  indicatorChanged: (client: string) => `MCP: newidiodd ${client} yr olwg`,
  indicatorChangedTitle: (client: string) =>
    `Newidiodd “${client}” y marciau, y cyrchwr neu’r ffolder dros MCP. Nes i chi eu newid eich hun, bydd Copïo, Symud a Dileu yn gofyn fel ar gyfer cynnig. Cliciwch i weld y log.`,
  pairKeys: 'Mae angen clic i ganiatáu. Mae Esc yn gwrthod.',
  allEntries: (n: number) => (n === 1 ? '1 cofnod:' : `Pob un o’r ${entries(n)}:`),
  renameList: 'Y cynnig sy’n rhoi’r enwau; nid yw’r rheolau’n berthnasol.',
  mkdirList: 'Y cynnig sy’n rhoi’r enwau.',
};
