import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Piekļuve ar MCP',
  pairQuestion: (client: string) => `„${client}” vēlas strādāt ar Files and Folders.`,
  pairWhat:
    'Tas var redzēt atvērtās mapes, cilnes un atzīmētos failus, meklēt un salīdzināt atļautajās mapēs, vadīt skatu un ierosināt darbības ar failiem. Nekas netiek kopēts, pārvietots, pārdēvēts vai dzēsts bez jūsu apstiprinājuma šajā logā.',
  pairName:
    'Nosaukumu norāda pati programma, un to nevar pārbaudīt. Noraidiet, ja to nepalaidāt jūs.',
  pairContentOn: 'Failu saturu drīkst lasīt (Iestatījumi → MCP).',
  pairContentOff: 'Failu saturu nevar lasīt (Iestatījumi → MCP).',
  deny: 'Noraidīt',
  once: 'Atļaut vienreiz',
  always: 'Vienmēr atļaut',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { zero: 'klientu', one: 'klients', other: 'klienti' })}`,
  indicatorTitle: (clients: string) =>
    `Savienots ar MCP: ${clients} – noklikšķiniet, lai atvērtu žurnālu`,
  logTitle: 'MCP',
  off: 'MCP ir izslēgts. Nekas netiek klausīts. Ieslēdziet to sadaļā Iestatījumi → MCP.',
  listening:
    'MCP ir ieslēgts. Savienojumu var izveidot tikai jūsu lietotāja konta programmas šajā datorā.',
  notListening: (reason: string) => `MCP ir ieslēgts, bet neklausās: ${reason}`,
  reasons: {
    unsupported: 'šajā platformā vēl nav pieejams.',
    in_use: 'MCP jau apkalpo cita palaista Files and Folders.',
    socket_path_too_long: 'ligzdas ceļš šai sistēmai ir pārāk garš.',
    io: 'ligzdu nevarēja izveidot.',
    not_available: 'mājas mape nav zināma.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'nezināms iemesls.',
  clients: 'Savienotie',
  noClients: 'Nav savienots neviens klients.',
  since: (time: string) => `kopš ${time}`,
  calls: (n: number) =>
    `${n} ${form(n, { zero: 'izsaukumu', one: 'izsaukums', other: 'izsaukumi' })}`,
  notPaired: 'vēl nav atļauts',
  disconnect: 'Atvienot',
  disconnectAll: 'Atvienot visus',
  log: 'Šīs sesijas izsaukumi',
  logNote: 'Glabājas tikai atmiņā – bez ceļiem, nosaukumiem un satura.',
  noCalls: 'Vēl nav izsaukumu.',
  colTime: 'Laiks',
  colClient: 'Klients',
  colTool: 'Rīks',
  colCount: 'Vienumi',
  colOutcome: 'Rezultāts',
  close: 'Aizvērt',
  // proposals
  proposalFrom: (client: string) => `Priekšlikums no „${client}”.`,
  proposalCheck: 'Pārbaudiet to pirms apstiprināšanas – līdz tam nekas nenotiek.',
  proposalKeys: 'Apstipriniet ar klikšķi vai Ctrl/⌘+Enter; Enter viens pats šeit neko nedara.',
  proposalLocked: 'Vispirms aplūkojiet priekšlikumu.',
  changedBy: (client: string) => `„${client}” ar MCP mainīja atzīmes vai mērķi.`,
  changedCheck: 'Pirms apstiprināšanas pārbaudiet, ko šis dialoglodziņš darītu.',
  viewLocked: 'MCP klients tikko mainīja skatu – mirkli uzgaidiet',
  indicatorChanged: (client: string) => `MCP: ${client} mainīja skatu`,
  indicatorChangedTitle: (client: string) =>
    `„${client}” ar MCP mainīja atzīmes, kursoru vai mapi. Kamēr jūs tos nemaināt, kopēšana, pārvietošana un dzēšana jautā tāpat kā priekšlikuma gadījumā. Noklikšķiniet, lai atvērtu žurnālu.`,
  pairKeys: 'Lai atļautu, jānoklikšķina. Esc noraida.',
  allEntries: (n: number) => (n === 1 ? '1 vienums:' : `Visi vienumi (${n}):`),
  renameList: 'Nosaukumus nosaka priekšlikums; kārtulas netiek lietotas.',
  mkdirList: 'Nosaukumus nosaka priekšlikums.',
};
