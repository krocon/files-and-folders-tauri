import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty rozhraní MCP. */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Přístup přes MCP',
  pairQuestion: (client: string) => `„${client}“ chce pracovat s Files and Folders.`,
  pairWhat:
    'Smí vidět otevřené složky, karty a označené soubory, hledat a porovnávat v povolených složkách, ovládat zobrazení a navrhovat operace se soubory. Bez vašeho potvrzení v tomto okně se nic nezkopíruje, nepřesune, nepřejmenuje ani nesmaže.',
  pairName:
    'Název uvádí sám program a nelze ho ověřit. Pokud jste program nespustili vy, přístup odmítněte.',
  pairContentOn: 'Obsah souborů smí být čten (Nastavení → MCP).',
  pairContentOff: 'Obsah souborů číst nelze (Nastavení → MCP).',
  deny: 'Odmítnout',
  once: 'Povolit jednou',
  always: 'Vždy povolit',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { one: 'klient', few: 'klienti', other: 'klientů' })}`,
  indicatorTitle: (clients: string) =>
    `Připojeno přes MCP: ${clients} – kliknutím zobrazíte protokol`,
  logTitle: 'MCP',
  off: 'MCP je vypnuté. Nic nenaslouchá. Zapněte ho v Nastavení → MCP.',
  listening:
    'MCP je zapnuté. Připojit se mohou jen programy vašeho uživatelského účtu na tomto počítači.',
  notListening: (reason: string) => `MCP je zapnuté, ale nenaslouchá: ${reason}`,
  reasons: {
    unsupported: 'na této platformě zatím není k dispozici.',
    in_use: 'MCP už obsluhuje jiná spuštěná aplikace Files and Folders.',
    socket_path_too_long: 'cesta k socketu je pro tento systém příliš dlouhá.',
    io: 'socket se nepodařilo vytvořit.',
    not_available: 'domovská složka není známa.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'neznámý důvod.',
  clients: 'Připojeno',
  noClients: 'Žádný klient není připojen.',
  since: (time: string) => `od ${time}`,
  calls: (n: number) => `${n} volání`,
  notPaired: 'zatím nepovoleno',
  disconnect: 'Odpojit',
  disconnectAll: 'Odpojit vše',
  log: 'Volání této relace',
  logNote: 'Uchováváno jen v paměti – bez cest, názvů a obsahu.',
  noCalls: 'Zatím žádná volání.',
  colTime: 'Čas',
  colClient: 'Klient',
  colTool: 'Nástroj',
  colCount: 'Položky',
  colOutcome: 'Výsledek',
  close: 'Zavřít',
  // proposals
  proposalFrom: (client: string) => `Návrh od „${client}“.`,
  proposalCheck: 'Než ho potvrdíte, zkontrolujte ho – do té doby se nic nestane.',
  proposalKeys: 'Potvrďte kliknutím nebo Ctrl/⌘+Enter; samotný Enter zde nic neudělá.',
  proposalLocked: 'Nejprve si návrh prohlédněte.',
  changedBy: (client: string) => `„${client}“ přes MCP změnil výběr nebo cíl.`,
  changedCheck: 'Než potvrdíte, zkontrolujte, co by tento dialog provedl.',
  viewLocked: 'klient MCP právě změnil zobrazení – chvíli počkejte',
  indicatorChanged: (client: string) => `MCP: ${client} změnil zobrazení`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ přes MCP změnil označení, kurzor nebo složku. Dokud je sami nezměníte, ptají se Kopírovat, Přesunout a Smazat jako u návrhu. Kliknutím zobrazíte protokol.`,
  pairKeys: 'Povolení vyžaduje kliknutí. Esc odmítne.',
  allEntries: (n: number) => (n === 1 ? '1 položka:' : `Všechny položky (${n}):`),
  renameList: 'Názvy určuje návrh; pravidla se nepoužijí.',
  mkdirList: 'Názvy určuje návrh.',
};
