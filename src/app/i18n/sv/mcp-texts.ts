import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Åtkomst via MCP',
  pairQuestion: (client: string) => `”${client}” vill arbeta med Files and Folders.`,
  pairWhat:
    'Klienten får se de öppna mapparna, flikarna och markerade filerna, söka och jämföra i de tillåtna mapparna, styra vyn och föreslå filåtgärder. Inget kopieras, flyttas, byter namn eller tas bort utan att du bekräftar det i det här fönstret.',
  pairName:
    'Namnet kommer från programmet självt och kan inte verifieras. Neka om du inte har startat det.',
  pairContentOn: 'Filinnehåll får läsas (Inställningar → MCP).',
  pairContentOff: 'Filinnehåll kan inte läsas (Inställningar → MCP).',
  deny: 'Neka',
  once: 'Tillåt en gång',
  always: 'Tillåt alltid',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} klienter`,
  indicatorTitle: (clients: string) => `Anslutna via MCP: ${clients} – klicka för loggen`,
  logTitle: 'MCP',
  off: 'MCP är avstängt. Inget lyssnar. Slå på det under Inställningar → MCP.',
  listening: 'MCP är på. Bara program i ditt användarkonto på den här datorn kan ansluta.',
  notListening: (reason: string) => `MCP är på men lyssnar inte: ${reason}`,
  reasons: {
    unsupported: 'inte tillgängligt på den här plattformen än.',
    in_use: 'en annan instans av Files and Folders som är igång hanterar redan MCP.',
    socket_path_too_long: 'socketens sökväg är för lång för det här systemet.',
    io: 'socketen kunde inte skapas.',
    not_available: 'hemmappen är okänd.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'okänd orsak.',
  clients: 'Anslutna',
  noClients: 'Ingen klient är ansluten.',
  since: (time: string) => `sedan ${time}`,
  calls: (n: number) => `${n} anrop`,
  notPaired: 'inte tillåten än',
  disconnect: 'Koppla från',
  disconnectAll: 'Koppla från alla',
  log: 'Anrop under den här sessionen',
  logNote: 'Finns bara i minnet – utan sökvägar, namn eller innehåll.',
  noCalls: 'Inga anrop än.',
  colTime: 'Tid',
  colClient: 'Klient',
  colTool: 'Verktyg',
  colCount: 'Objekt',
  colOutcome: 'Resultat',
  close: 'Stäng',
  // proposals
  proposalFrom: (client: string) => `Förslag från ”${client}”.`,
  proposalCheck: 'Granska det innan du bekräftar – inget händer förrän du gör det.',
  proposalKeys: 'Bekräfta med ett klick eller Ctrl/⌘+Enter; enbart Enter gör inget här.',
  proposalLocked: 'Titta på förslaget först.',
  changedBy: (client: string) => `”${client}” har ändrat urvalet eller målet via MCP.`,
  changedCheck: 'Kontrollera vad den här dialogrutan skulle göra innan du bekräftar.',
  viewLocked: 'en MCP-klient har precis ändrat vyn – vänta ett ögonblick',
  indicatorChanged: (client: string) => `MCP: ${client} har ändrat vyn`,
  indicatorChangedTitle: (client: string) =>
    `”${client}” har ändrat markeringar, markör eller mapp via MCP. Tills du själv ändrar dem frågar Kopiera, Flytta och Ta bort på samma sätt som vid ett förslag. Klicka för loggen.`,
  pairKeys: 'Du måste klicka för att tillåta. Esc nekar.',
  allEntries: (n: number) => (n === 1 ? '1 objekt:' : `Alla ${n} objekt:`),
  renameList: 'Namnen kommer från förslaget; reglerna gäller inte.',
  mkdirList: 'Namnen kommer från förslaget.',
};
