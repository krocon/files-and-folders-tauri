import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Prieiga per MCP',
  pairQuestion: (client: string) => `„${client}“ nori dirbti su „Files and Folders“.`,
  pairWhat:
    'Klientas gali matyti atidarytus aplankus, korteles ir pažymėtus failus, ieškoti ir lyginti leidžiamuose aplankuose, valdyti rodinį ir siūlyti failų operacijas. Be jūsų patvirtinimo šiame lange niekas nekopijuojama, neperkeliama, nepervadinama ir neištrinama.',
  pairName:
    'Pavadinimą nurodo pati programa ir jo patikrinti neįmanoma. Jei programą paleidote ne jūs, uždrauskite.',
  pairContentOn: 'Failų turinį skaityti leidžiama („Nustatymai“ → MCP).',
  pairContentOff: 'Failų turinio skaityti neleidžiama („Nustatymai“ → MCP).',
  deny: 'Uždrausti',
  once: 'Leisti vieną kartą',
  always: 'Leisti visada',
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { one: 'klientas', few: 'klientai', other: 'klientų' })}`,
  indicatorTitle: (clients: string) =>
    `Prisijungę per MCP: ${clients} – spustelėkite, kad pamatytumėte žurnalą`,
  logTitle: 'MCP',
  off: 'MCP išjungta. Prisijungimų niekas nelaukia. Įjunkite skiltyje „Nustatymai“ → MCP.',
  listening:
    'MCP įjungta. Prisijungti gali tik jūsų naudotojo paskyros programos šiame kompiuteryje.',
  notListening: (reason: string) => `MCP įjungta, bet prisijungimų nelaukia: ${reason}`,
  reasons: {
    unsupported: 'šioje platformoje dar neprieinama.',
    in_use: 'MCP jau aptarnauja kita veikianti „Files and Folders“.',
    socket_path_too_long: 'lizdo (socket) kelias šiai sistemai per ilgas.',
    io: 'lizdo (socket) sukurti nepavyko.',
    not_available: 'namų aplankas nežinomas.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'nežinoma priežastis.',
  clients: 'Prisijungę',
  noClients: 'Neprisijungęs joks klientas.',
  since: (time: string) => `nuo ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'iškvieta', few: 'iškvietos', other: 'iškvietų' })}`,
  notPaired: 'dar neleista',
  disconnect: 'Atjungti',
  disconnectAll: 'Atjungti visus',
  log: 'Šio seanso iškvietos',
  logNote: 'Laikoma tik atmintyje – be kelių, pavadinimų ir turinio.',
  noCalls: 'Iškvietų dar nebuvo.',
  colTime: 'Laikas',
  colClient: 'Klientas',
  colTool: 'Įrankis',
  colCount: 'Elementai',
  colOutcome: 'Rezultatas',
  close: 'Uždaryti',
  proposalFrom: (client: string) => `„${client}“ pasiūlymas.`,
  proposalCheck: 'Prieš patvirtindami patikrinkite – kol nepatvirtinsite, niekas nevyks.',
  proposalKeys: 'Patvirtinkite spustelėdami arba Ctrl/⌘+Enter; vien Enter čia nieko nedaro.',
  proposalLocked: 'Pirma peržiūrėkite pasiūlymą.',
  changedBy: (client: string) => `„${client}“ per MCP pakeitė žymėjimą arba paskirtį.`,
  changedCheck: 'Prieš patvirtindami patikrinkite, ką padarytų šis dialogo langas.',
  viewLocked: 'MCP klientas ką tik pakeitė rodinį – truputį palaukite',
  indicatorChanged: (client: string) => `MCP: ${client} pakeitė rodinį`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ per MCP pakeitė žymėjimą, žymeklį arba aplanką. Kol jų nepakeisite patys, „Kopijuoti“, „Perkelti“ ir „Ištrinti“ klausia taip pat, kaip dėl pasiūlymo. Spustelėkite, kad pamatytumėte žurnalą.`,
  pairKeys: 'Leisti galima tik spustelėjus. Esc – uždrausti.',
  allEntries: (n: number) => (n === 1 ? '1 elementas:' : `Visi elementai (${n}):`),
  renameList: 'Pavadinimai nurodyti pasiūlyme; taisyklės netaikomos.',
  mkdirList: 'Pavadinimai nurodyti pasiūlyme.',
};
