import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Prístup cez MCP',
  pairQuestion: (client: string) => `„${client}“ chce pracovať s Files and Folders.`,
  pairWhat:
    'Môže vidieť otvorené priečinky, karty a označené súbory, hľadať a porovnávať v povolených priečinkoch, ovládať zobrazenie a navrhovať operácie so súbormi. Nič sa neskopíruje, nepresunie, nepremenuje ani neodstráni bez vášho potvrdenia v tomto okne.',
  pairName:
    'Názov pochádza zo samotného programu a nemožno ho overiť. Ak ste ho nespustili vy, prístup zamietnite.',
  pairContentOn: 'Obsah súborov sa smie čítať (Nastavenia → MCP).',
  pairContentOff: 'Obsah súborov sa čítať nesmie (Nastavenia → MCP).',
  deny: 'Zamietnuť',
  once: 'Povoliť raz',
  always: 'Povoliť vždy',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { one: 'klient', few: 'klienti', other: 'klientov' })}`,
  indicatorTitle: (clients: string) =>
    `Pripojené cez MCP: ${clients} – kliknutím otvoríte protokol`,
  logTitle: 'MCP',
  off: 'MCP je vypnuté. Nič nepočúva. Zapnete ho v časti Nastavenia → MCP.',
  listening:
    'MCP je zapnuté. Pripojiť sa môžu iba programy vášho používateľského účtu na tomto počítači.',
  notListening: (reason: string) => `MCP je zapnuté, ale nepočúva: ${reason}`,
  reasons: {
    unsupported: 'na tejto platforme zatiaľ nie je dostupné.',
    in_use: 'MCP už obsluhuje iná spustená aplikácia Files and Folders.',
    socket_path_too_long: 'cesta k socketu je pre tento systém príliš dlhá.',
    io: 'socket sa nepodarilo vytvoriť.',
    not_available: 'domovský priečinok nie je známy.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'neznámy dôvod.',
  clients: 'Pripojené',
  noClients: 'Nie je pripojený žiadny klient.',
  since: (time: string) => `od ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'volanie', few: 'volania', other: 'volaní' })}`,
  notPaired: 'zatiaľ nepovolené',
  disconnect: 'Odpojiť',
  disconnectAll: 'Odpojiť všetkých',
  log: 'Volania tejto relácie',
  logNote: 'Uchováva sa iba v pamäti – bez ciest, názvov a obsahu.',
  noCalls: 'Zatiaľ žiadne volania.',
  colTime: 'Čas',
  colClient: 'Klient',
  colTool: 'Nástroj',
  colCount: 'Položky',
  colOutcome: 'Výsledok',
  close: 'Zavrieť',
  // proposals
  proposalFrom: (client: string) => `Návrh od klienta „${client}“.`,
  proposalCheck: 'Pred potvrdením ho skontrolujte – dovtedy sa nič nestane.',
  proposalKeys: 'Potvrďte kliknutím alebo Ctrl/⌘+Enter; samotný Enter tu nič neurobí.',
  proposalLocked: 'Najprv si návrh pozrite.',
  changedBy: (client: string) => `Klient „${client}“ zmenil výber alebo cieľ cez MCP.`,
  changedCheck: 'Pred potvrdením skontrolujte, čo by toto okno urobilo.',
  viewLocked: 'klient MCP práve zmenil zobrazenie – chvíľu počkajte',
  indicatorChanged: (client: string) => `MCP: ${client} – zmenené zobrazenie`,
  indicatorChangedTitle: (client: string) =>
    `Klient „${client}“ zmenil cez MCP označenia, kurzor alebo priečinok. Kým ich nezmeníte sami, Kopírovať, Presunúť a Odstrániť sa pýtajú ako pri návrhu. Kliknutím otvoríte protokol.`,
  pairKeys: 'Povolenie vyžaduje kliknutie. Esc zamietne.',
  allEntries: (n: number) =>
    n === 1
      ? '1 položka:'
      : `${form(n, { one: 'Všetky', few: 'Všetky', other: 'Všetkých' })} ${entries(n)}:`,
  renameList: 'Názvy určuje návrh; pravidlá sa nepoužijú.',
  mkdirList: 'Názvy určuje návrh.',
};
