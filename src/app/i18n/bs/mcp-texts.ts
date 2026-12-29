import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Pristup preko MCP-a',
  pairQuestion: (client: string) => `„${client}” želi raditi s programom Files and Folders.`,
  pairWhat:
    'Može vidjeti otvorene fascikle, kartice i označene datoteke, tražiti i porediti unutar dozvoljenih fascikli, upravljati prikazom i predlagati radnje s datotekama. Ništa se ne kopira, ne premješta, ne preimenuje i ne briše bez vaše potvrde u ovom prozoru.',
  pairName:
    'Ime dolazi od samog programa i ne može se provjeriti. Odbijte ako ga niste vi pokrenuli.',
  pairContentOn: 'Sadržaj datoteka smije se čitati (Postavke → MCP).',
  pairContentOff: 'Sadržaj datoteka nije čitljiv (Postavke → MCP).',
  deny: 'Odbij',
  once: 'Dozvoli jednom',
  always: 'Uvijek dozvoli',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { one: 'klijent', few: 'klijenta', other: 'klijenata' })}`,
  indicatorTitle: (clients: string) => `Povezano preko MCP-a: ${clients} – kliknite za dnevnik`,
  logTitle: 'MCP',
  off: 'MCP je isključen. Ništa ne osluškuje. Uključite ga pod Postavke → MCP.',
  listening:
    'MCP je uključen. Povezati se mogu samo programi vašeg korisničkog računa na ovom računaru.',
  notListening: (reason: string) => `MCP je uključen, ali ne osluškuje: ${reason}`,
  reasons: {
    unsupported: 'na ovoj platformi još nije dostupan.',
    in_use: 'drugi pokrenuti Files and Folders već opslužuje MCP.',
    socket_path_too_long: 'putanja socketa je preduga za ovaj sistem.',
    io: 'socket nije moguće kreirati.',
    not_available: 'lična fascikla nije poznata.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'nepoznat razlog.',
  clients: 'Povezani',
  noClients: 'Nijedan klijent nije povezan.',
  since: (time: string) => `od ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'poziv', few: 'poziva', other: 'poziva' })}`,
  notPaired: 'još nije dozvoljen',
  disconnect: 'Prekini vezu',
  disconnectAll: 'Prekini sve veze',
  log: 'Pozivi u ovoj sesiji',
  logNote: 'Čuva se samo u memoriji – bez putanja, imena i sadržaja.',
  noCalls: 'Još nema poziva.',
  colTime: 'Vrijeme',
  colClient: 'Klijent',
  colTool: 'Alat',
  colCount: 'Stavke',
  colOutcome: 'Rezultat',
  close: 'Zatvori',
  // proposals
  proposalFrom: (client: string) => `Prijedlog od „${client}”.`,
  proposalCheck: 'Provjerite ga prije potvrde – dok ne potvrdite, ništa se ne dešava.',
  proposalKeys: 'Potvrdite klikom ili sa Ctrl/⌘+Enter; sam Enter ovdje ne radi ništa.',
  proposalLocked: 'Prvo pogledajte prijedlog.',
  changedBy: (client: string) =>
    `„${client}” je preko MCP-a promijenio označene stavke ili odredište.`,
  changedCheck: 'Prije potvrde provjerite šta bi ovaj dijalog uradio.',
  viewLocked: 'MCP klijent je upravo promijenio prikaz – sačekajte trenutak',
  indicatorChanged: (client: string) => `MCP: ${client} je promijenio prikaz`,
  indicatorChangedTitle: (client: string) =>
    `„${client}” je preko MCP-a promijenio oznake, kursor ili fasciklu. Dok ih sami ne promijenite, Kopiraj, Premjesti i Izbriši traže potvrdu kao za prijedlog. Kliknite za dnevnik.`,
  pairKeys: 'Za dozvolu je potreban klik. Esc odbija.',
  allEntries: (n: number) => (n === 1 ? `${entries(n)}:` : `Sve stavke (${n}):`),
  renameList: 'Imena određuje prijedlog; pravila se ne primjenjuju.',
  mkdirList: 'Imena određuje prijedlog.',
};
