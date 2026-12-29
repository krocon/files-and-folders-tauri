import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Hozzáférés MCP-n keresztül',
  pairQuestion: (client: string) =>
    `„${client}” szeretne együttműködni a Files and Folders programmal.`,
  pairWhat:
    'Láthatja a megnyitott mappákat, a lapokat és a kijelölt fájlokat, kereshet és összehasonlíthat az engedélyezett mappákban, vezérelheti a nézetet, és fájlműveleteket javasolhat. Az Ön ebben az ablakban adott megerősítése nélkül semmi sem másolódik, kerül áthelyezésre, neveződik át vagy törlődik.',
  pairName:
    'A név magától a programtól származik, és nem ellenőrizhető. Utasítsa el, ha nem Ön indította el.',
  pairContentOn: 'A fájlok tartalma olvasható (Beállítások → MCP).',
  pairContentOff: 'A fájlok tartalma nem olvasható (Beállítások → MCP).',
  deny: 'Elutasítás',
  once: 'Engedélyezés egyszer',
  always: 'Engedélyezés mindig',
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} kliens`,
  indicatorTitle: (clients: string) =>
    `MCP-n keresztül kapcsolódva: ${clients} – kattintson a naplóért`,
  logTitle: 'MCP',
  off: 'Az MCP ki van kapcsolva. Semmi sem figyel. Itt kapcsolható be: Beállítások → MCP.',
  listening:
    'Az MCP be van kapcsolva. Csak ezen a számítógépen, az Ön felhasználói fiókjában futó programok kapcsolódhatnak.',
  notListening: (reason: string) => `Az MCP be van kapcsolva, de nem figyel: ${reason}`,
  reasons: {
    unsupported: 'ezen a platformon még nem érhető el.',
    in_use: 'egy másik futó Files and Folders már kiszolgálja az MCP-t.',
    socket_path_too_long: 'a socket útvonala túl hosszú ezen a rendszeren.',
    io: 'a socketet nem sikerült létrehozni.',
    not_available: 'a saját mappa ismeretlen.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'ismeretlen ok.',
  clients: 'Kapcsolódva',
  noClients: 'Nincs kapcsolódott kliens.',
  since: (time: string) => `kezdete: ${time}`,
  calls: (n: number) => `${n} hívás`,
  notPaired: 'még nincs engedélyezve',
  disconnect: 'Leválasztás',
  disconnectAll: 'Összes leválasztása',
  log: 'A munkamenet hívásai',
  logNote: 'Csak a memóriában tárolva – útvonalak, nevek és tartalmak nélkül.',
  noCalls: 'Még nem voltak hívások.',
  colTime: 'Idő',
  colClient: 'Kliens',
  colTool: 'Eszköz',
  colCount: 'Elemek',
  colOutcome: 'Eredmény',
  close: 'Bezárás',
  proposalFrom: (client: string) => `Javaslat tőle: „${client}”.`,
  proposalCheck: 'Nézze át, mielőtt megerősíti – addig semmi sem történik.',
  proposalKeys:
    'Megerősítés kattintással vagy a Ctrl/⌘+Enter billentyűkkel; az Enter önmagában itt nem tesz semmit.',
  proposalLocked: 'Előbb nézze meg a javaslatot.',
  changedBy: (client: string) =>
    `„${client}” MCP-n keresztül módosította a kijelölést vagy a célt.`,
  changedCheck: 'Megerősítés előtt ellenőrizze, mit tenne ez a párbeszédablak.',
  viewLocked: 'egy MCP-kliens éppen módosította a nézetet – várjon egy pillanatot',
  indicatorChanged: (client: string) => `MCP: ${client} módosította a nézetet`,
  indicatorChangedTitle: (client: string) =>
    `„${client}” MCP-n keresztül módosította a kijelölést, a kurzort vagy a mappát. Amíg Ön nem változtat rajtuk, a Másolás, az Áthelyezés és a Törlés úgy kérdez rá, mint egy javaslatnál. Kattintson a naplóért.`,
  pairKeys: 'Az engedélyezéshez kattintani kell. Esc: elutasítás.',
  allEntries: (n: number) => (n === 1 ? '1 elem:' : `Az összes elem (${n}):`),
  renameList: 'A neveket a javaslat adja meg; a szabályok nem érvényesek.',
  mkdirList: 'A neveket a javaslat adja meg.',
};
