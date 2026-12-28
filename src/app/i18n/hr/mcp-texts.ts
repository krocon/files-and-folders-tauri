import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Pristup putem MCP-a',
  pairQuestion: (client) => `„${client}” želi raditi s aplikacijom Files and Folders.`,
  pairWhat:
    'Smije vidjeti otvorene mape, kartice i označene datoteke, tražiti i uspoređivati unutar dopuštenih mapa, upravljati prikazom i predlagati radnje s datotekama. Ništa se ne kopira, ne premješta, ne preimenuje i ne briše bez vaše potvrde u ovom prozoru.',
  pairName:
    'Naziv dolazi od samog programa i ne može se provjeriti. Odbijte ako ga niste vi pokrenuli.',
  pairContentOn: 'Sadržaj datoteka smije se čitati (Postavke → MCP).',
  pairContentOff: 'Sadržaj datoteka ne može se čitati (Postavke → MCP).',
  deny: 'Odbij',
  once: 'Dopusti jednom',
  always: 'Uvijek dopusti',
  // indicator and log
  indicator: (client) => `MCP: ${client}`,
  indicatorMany: (n) =>
    `MCP: ${n} ${form(n, { one: 'klijent', few: 'klijenta', other: 'klijenata' })}`,
  indicatorTitle: (clients) => `Povezano putem MCP-a: ${clients} – kliknite za zapisnik`,
  logTitle: 'MCP',
  off: 'MCP je isključen. Ništa ne osluškuje. Uključite ga u Postavke → MCP.',
  listening:
    'MCP je uključen. Povezati se mogu samo programi vašeg korisničkog računa na ovom računalu.',
  notListening: (reason) => `MCP je uključen, ali ne osluškuje: ${reason}`,
  reasons: {
    unsupported: 'na ovoj platformi još nije dostupno.',
    in_use: 'druga pokrenuta aplikacija Files and Folders već poslužuje MCP.',
    socket_path_too_long: 'putanja priključka (socket) predugačka je za ovaj sustav.',
    io: 'priključak (socket) nije se mogao stvoriti.',
    not_available: 'osobna mapa nije poznata.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'nepoznat razlog.',
  clients: 'Povezano',
  noClients: 'Nijedan klijent nije povezan.',
  since: (time) => `od ${time}`,
  calls: (n) => `${n} ${form(n, { one: 'poziv', few: 'poziva', other: 'poziva' })}`,
  notPaired: 'još nije dopušteno',
  disconnect: 'Prekini vezu',
  disconnectAll: 'Prekini sve veze',
  log: 'Pozivi ove sesije',
  logNote: 'Čuva se samo u memoriji – bez putanja, naziva i sadržaja.',
  noCalls: 'Još nema poziva.',
  colTime: 'Vrijeme',
  colClient: 'Klijent',
  colTool: 'Alat',
  colCount: 'Stavke',
  colOutcome: 'Rezultat',
  close: 'Zatvori',
  // proposals
  proposalFrom: (client) => `Prijedlog klijenta „${client}”.`,
  proposalCheck: 'Provjerite ga prije potvrde – dok ne potvrdite, ništa se ne događa.',
  proposalKeys: 'Potvrdite klikom ili s Ctrl/⌘+Enter; sam Enter ovdje ne radi ništa.',
  proposalLocked: 'Najprije pogledajte prijedlog.',
  changedBy: (client) => `„${client}” je putem MCP-a promijenio označene stavke ili odredište.`,
  changedCheck: 'Prije potvrde provjerite što bi ovaj dijalog učinio.',
  viewLocked: 'MCP klijent upravo je promijenio prikaz – pričekajte trenutak',
  indicatorChanged: (client) => `MCP: ${client} je promijenio prikaz`,
  indicatorChangedTitle: (client) =>
    `„${client}” je putem MCP-a promijenio oznake, kursor ili mapu. Dok ih sami ne promijenite, Kopiraj, Premjesti i Izbriši traže potvrdu kao za prijedlog. Kliknite za zapisnik.`,
  pairKeys: 'Za dopuštenje je potreban klik. Esc odbija.',
  allEntries: (n) => (n === 1 ? '1 stavka:' : `Sve stavke (${n}):`),
  renameList: 'Nazive određuje prijedlog; pravila se ne primjenjuju.',
  mkdirList: 'Nazive određuje prijedlog.',
};
