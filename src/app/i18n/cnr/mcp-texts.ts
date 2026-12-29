import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Pristup preko protokola MCP',
  pairQuestion: (client: string) => `„${client}“ želi da radi sa programom Files and Folders.`,
  pairWhat:
    'Može vidjeti otvorene fascikle, kartice i označene datoteke, pretraživati i upoređivati u dozvoljenim fasciklama, upravljati prikazom i predlagati radnje sa datotekama. Ništa se ne kopira, ne premješta, ne preimenuje i ne briše bez vaše potvrde u ovom prozoru.',
  pairName:
    'Ime potiče od samog programa i ne može se provjeriti. Odbijte ako ga niste vi pokrenuli.',
  pairContentOn: 'Sadržaj datoteka se smije čitati (Podešavanja → MCP).',
  pairContentOff: 'Sadržaj datoteka se ne može čitati (Podešavanja → MCP).',
  deny: 'Odbij',
  once: 'Dozvoli jednom',
  always: 'Uvijek dozvoli',
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { one: 'klijent', few: 'klijenta', other: 'klijenata' })}`,
  indicatorTitle: (clients: string) =>
    `Povezano preko protokola MCP: ${clients} – kliknite za dnevnik`,
  logTitle: 'MCP',
  off: 'MCP je isključen. Ništa ne osluškuje. Uključite ga pod Podešavanja → MCP.',
  listening:
    'MCP je uključen. Mogu se povezati samo programi vašeg korisničkog naloga na ovom računaru.',
  notListening: (reason: string) => `MCP je uključen, ali ne osluškuje: ${reason}`,
  reasons: {
    unsupported: 'još nije dostupno na ovoj platformi.',
    in_use: 'drugi pokrenuti Files and Folders već opslužuje MCP.',
    socket_path_too_long: 'putanja soketa je predugačka za ovaj sistem.',
    io: 'soket nije bilo moguće napraviti.',
    not_available: 'lična fascikla nije poznata.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'nepoznat razlog.',
  clients: 'Povezano',
  noClients: 'Nijedan klijent nije povezan.',
  since: (time: string) => `od ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'poziv', few: 'poziva', other: 'poziva' })}`,
  notPaired: 'još nije dozvoljeno',
  disconnect: 'Prekini vezu',
  disconnectAll: 'Prekini sve veze',
  log: 'Pozivi u ovoj sesiji',
  logNote: 'Čuva se samo u memoriji – bez putanja, imena i sadržaja.',
  noCalls: 'Još nema poziva.',
  colTime: 'Vrijeme',
  colClient: 'Klijent',
  colTool: 'Alatka',
  colCount: 'Stavke',
  colOutcome: 'Rezultat',
  close: 'Zatvori',
  proposalFrom: (client: string) => `Predlog klijenta „${client}“.`,
  proposalCheck: 'Provjerite ga prije nego što potvrdite – do tada se ništa ne dešava.',
  proposalKeys: 'Potvrdite klikom ili sa Ctrl/⌘+Enter; sam Enter ovdje ne radi ništa.',
  proposalLocked: 'Najprije pogledajte predlog.',
  changedBy: (client: string) =>
    `„${client}“ je preko protokola MCP promijenio izbor ili odredište.`,
  changedCheck: 'Provjerite šta bi ovaj dijalog uradio prije nego što potvrdite.',
  viewLocked: 'MCP klijent je upravo promijenio prikaz – sačekajte trenutak',
  indicatorChanged: (client: string) => `MCP: ${client} je promijenio prikaz`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ je preko protokola MCP promijenio oznake, kursor ili fasciklu. Dok ih sami ne promijenite, „Kopiraj“, „Premjesti“ i „Izbriši“ pitaju kao za predlog. Kliknite za dnevnik.`,
  pairKeys: 'Za dozvolu je potreban klik. Esc odbija.',
  allEntries: (n: number) => (n === 1 ? '1 stavka:' : `Sve stavke, ukupno ${entries(n)}:`),
  renameList: 'Imena zadaje predlog; pravila se ne primjenjuju.',
  mkdirList: 'Imena zadaje predlog.',
};
