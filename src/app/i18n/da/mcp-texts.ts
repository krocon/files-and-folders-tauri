import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Adgang via MCP',
  pairQuestion: (client: string) => `”${client}” vil arbejde med Files and Folders.`,
  pairWhat:
    'Klienten må se de åbne mapper, faner og markerede filer, søge og sammenligne i de tilladte mapper, styre visningen og foreslå filhandlinger. Intet kopieres, flyttes, omdøbes eller slettes uden din bekræftelse i dette vindue.',
  pairName:
    'Navnet kommer fra programmet selv og kan ikke kontrolleres. Afvis, hvis du ikke har startet det.',
  pairContentOn: 'Filers indhold må læses (Indstillinger → MCP).',
  pairContentOff: 'Filers indhold kan ikke læses (Indstillinger → MCP).',
  deny: 'Afvis',
  once: 'Tillad én gang',
  always: 'Tillad altid',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} klienter`,
  indicatorTitle: (clients: string) => `Forbundet via MCP: ${clients} – klik for at se loggen`,
  logTitle: 'MCP',
  off: 'MCP er slået fra. Intet lytter. Slå det til under Indstillinger → MCP.',
  listening:
    'MCP er slået til. Kun programmer fra din brugerkonto på denne computer kan oprette forbindelse.',
  notListening: (reason: string) => `MCP er slået til, men lytter ikke: ${reason}`,
  reasons: {
    unsupported: 'endnu ikke tilgængeligt på denne platform.',
    in_use: 'en anden kørende Files and Folders bruger allerede MCP.',
    socket_path_too_long: 'stien til socketen er for lang til dette system.',
    io: 'socketen kunne ikke oprettes.',
    not_available: 'hjemmemappen er ukendt.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'ukendt årsag.',
  clients: 'Forbundet',
  noClients: 'Ingen klient er forbundet.',
  since: (time: string) => `siden ${time}`,
  calls: (n: number) => (n === 1 ? '1 kald' : `${n} kald`),
  notPaired: 'endnu ikke tilladt',
  disconnect: 'Afbryd',
  disconnectAll: 'Afbryd alle',
  log: 'Kald i denne session',
  logNote: 'Findes kun i hukommelsen – uden stier, navne eller indhold.',
  noCalls: 'Ingen kald endnu.',
  colTime: 'Tid',
  colClient: 'Klient',
  colTool: 'Værktøj',
  colCount: 'Elementer',
  colOutcome: 'Resultat',
  close: 'Luk',
  // proposals
  proposalFrom: (client: string) => `Forslag fra ”${client}”.`,
  proposalCheck: 'Kontrollér det, før du bekræfter – indtil da sker der intet.',
  proposalKeys: 'Bekræft med et klik eller Ctrl/⌘+Enter; Enter alene gør intet her.',
  proposalLocked: 'Se først på forslaget.',
  changedBy: (client: string) => `”${client}” ændrede markeringen eller målet via MCP.`,
  changedCheck: 'Kontrollér, hvad denne dialog vil gøre, før du bekræfter.',
  viewLocked: 'en MCP-klient har netop ændret visningen – vent et øjeblik',
  indicatorChanged: (client: string) => `MCP: ${client} ændrede visningen`,
  indicatorChangedTitle: (client: string) =>
    `”${client}” ændrede markeringer, markør eller mappe via MCP. Indtil du selv ændrer dem, spørger Kopiér, Flyt og Slet som ved et forslag. Klik for at se loggen.`,
  pairKeys: 'Det kræver et klik at tillade. Esc afviser.',
  allEntries: (n: number) => (n === 1 ? '1 element:' : `Alle ${n} elementer:`),
  renameList: 'Navnene er givet af forslaget; reglerne gælder ikke.',
  mkdirList: 'Navnene er givet af forslaget.',
};
