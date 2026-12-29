import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Tilgang via MCP',
  pairQuestion: (client: string) => `«${client}» vil arbeide med Files and Folders.`,
  pairWhat:
    'Den kan se de åpne mappene, fanene og de merkede filene, søke og sammenligne i de tillatte mappene, styre visningen og foreslå filoperasjoner. Ingenting kopieres, flyttes, får nytt navn eller slettes uten at du bekrefter det i dette vinduet.',
  pairName:
    'Navnet kommer fra programmet selv og kan ikke kontrolleres. Avslå hvis det ikke var du som startet det.',
  pairContentOn: 'Filinnhold kan leses (Innstillinger → MCP).',
  pairContentOff: 'Filinnhold kan ikke leses (Innstillinger → MCP).',
  deny: 'Avslå',
  once: 'Tillat én gang',
  always: 'Tillat alltid',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} klienter`,
  indicatorTitle: (clients: string) => `Tilkoblet via MCP: ${clients} – klikk for loggen`,
  logTitle: 'MCP',
  off: 'MCP er slått av. Ingenting lytter. Slå det på under Innstillinger → MCP.',
  listening:
    'MCP er på. Bare programmer som kjører under brukerkontoen din på denne datamaskinen, kan koble seg til.',
  notListening: (reason: string) => `MCP er på, men lytter ikke: ${reason}`,
  reasons: {
    unsupported: 'ikke tilgjengelig på denne plattformen ennå.',
    in_use: 'en annen kjørende Files and Folders betjener allerede MCP.',
    socket_path_too_long: 'banen til socketen er for lang for dette systemet.',
    io: 'socketen kunne ikke opprettes.',
    not_available: 'hjemmemappen er ukjent.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'ukjent årsak.',
  clients: 'Tilkoblet',
  noClients: 'Ingen klient er tilkoblet.',
  since: (time: string) => `siden ${time}`,
  calls: (n: number) => (n === 1 ? '1 kall' : `${n} kall`),
  notPaired: 'ikke tillatt ennå',
  disconnect: 'Koble fra',
  disconnectAll: 'Koble fra alle',
  log: 'Kall i denne økten',
  logNote: 'Beholdes bare i minnet – uten baner, navn eller innhold.',
  noCalls: 'Ingen kall ennå.',
  colTime: 'Tid',
  colClient: 'Klient',
  colTool: 'Verktøy',
  colCount: 'Elementer',
  colOutcome: 'Resultat',
  close: 'Lukk',
  // proposals
  proposalFrom: (client: string) => `Forslag fra «${client}».`,
  proposalCheck: 'Kontroller det før du bekrefter – ingenting skjer før du gjør det.',
  proposalKeys: 'Bekreft med et klikk eller Ctrl/⌘+Enter; Enter alene gjør ingenting her.',
  proposalLocked: 'Se på forslaget først.',
  changedBy: (client: string) => `«${client}» endret utvalget eller målet via MCP.`,
  changedCheck: 'Kontroller hva denne dialogen vil gjøre, før du bekrefter.',
  viewLocked: 'en MCP-klient endret nettopp visningen – vent et øyeblikk',
  indicatorChanged: (client: string) => `MCP: ${client} endret visningen`,
  indicatorChangedTitle: (client: string) =>
    `«${client}» endret merking, markør eller mappe via MCP. Til du endrer dem selv, spør Kopier, Flytt og Slett på samme måte som ved et forslag. Klikk for loggen.`,
  pairKeys: 'Å tillate krever et klikk. Esc avslår.',
  allEntries: (n: number) => (n === 1 ? '1 element:' : `Alle ${n} elementer:`),
  renameList: 'Navnene er gitt av forslaget; reglene gjelder ikke.',
  mkdirList: 'Navnene er gitt av forslaget.',
};
