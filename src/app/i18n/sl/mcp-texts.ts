import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Dostop prek MCP',
  pairQuestion: (client) => `»${client}« želi delati z aplikacijo Files and Folders.`,
  pairWhat:
    'Vidi lahko odprte mape, zavihke in označene datoteke, išče in primerja v dovoljenih mapah, krmili pogled in predlaga operacije z datotekami. Brez vaše potrditve v tem oknu se nič ne kopira, premakne, preimenuje ali izbriše.',
  pairName:
    'Ime sporoči program sam in ga ni mogoče preveriti. Če ga niste zagnali vi, dostop zavrnite.',
  pairContentOn: 'Vsebino datotek je dovoljeno brati (Nastavitve → MCP).',
  pairContentOff: 'Vsebine datotek ni mogoče brati (Nastavitve → MCP).',
  deny: 'Zavrni',
  once: 'Dovoli enkrat',
  always: 'Vedno dovoli',
  indicator: (client) => `MCP: ${client}`,
  indicatorMany: (n) =>
    `MCP: ${counted({
      one: 'odjemalec',
      two: 'odjemalca',
      few: 'odjemalci',
      other: 'odjemalcev',
    })(n)}`,
  indicatorTitle: (clients) => `Povezano prek MCP: ${clients} – kliknite za dnevnik`,
  logTitle: 'MCP',
  off: 'MCP je izklopljen. Nič ne posluša. Vklopite ga v razdelku Nastavitve → MCP.',
  listening:
    'MCP je vklopljen. Povežejo se lahko samo programi vašega uporabniškega računa v tem računalniku.',
  notListening: (reason) => `MCP je vklopljen, vendar ne posluša: ${reason}`,
  reasons: {
    unsupported: 'na tej platformi še ni na voljo.',
    in_use: 'MCP že streže druga zagnana aplikacija Files and Folders.',
    socket_path_too_long: 'pot vtičnice je za ta sistem predolga.',
    io: 'vtičnice ni bilo mogoče ustvariti.',
    not_available: 'domača mapa ni znana.',
  },
  unknownReason: 'neznan razlog.',
  clients: 'Povezani',
  noClients: 'Noben odjemalec ni povezan.',
  since: (time) => `od ${time}`,
  calls: (n) => counted({ one: 'klic', two: 'klica', few: 'klici', other: 'klicev' })(n),
  notPaired: 'še ni dovoljeno',
  disconnect: 'Prekini povezavo',
  disconnectAll: 'Prekini vse povezave',
  log: 'Klici v tej seji',
  logNote: 'Samo v pomnilniku – brez poti, imen in vsebine.',
  noCalls: 'Klicev še ni.',
  colTime: 'Čas',
  colClient: 'Odjemalec',
  colTool: 'Orodje',
  colCount: 'Elementi',
  colOutcome: 'Rezultat',
  close: 'Zapri',
  proposalFrom: (client) => `Predlog odjemalca »${client}«.`,
  proposalCheck: 'Preden potrdite, ga preverite – do takrat se ne zgodi nič.',
  proposalKeys: 'Potrdite s klikom ali Ctrl/⌘+Enter; sama tipka Enter tukaj ne naredi ničesar.',
  proposalLocked: 'Najprej si oglejte predlog.',
  changedBy: (client) => `»${client}« je prek MCP spremenil izbor ali cilj.`,
  changedCheck: 'Preden potrdite, preverite, kaj bi to pogovorno okno naredilo.',
  viewLocked: 'odjemalec MCP je pravkar spremenil pogled – počakajte trenutek',
  indicatorChanged: (client) => `MCP: ${client} je spremenil pogled`,
  indicatorChangedTitle: (client) =>
    `»${client}« je prek MCP spremenil označitve, kazalec ali mapo. Dokler jih ne spremenite sami, kopiranje, premikanje in brisanje sprašujejo kot pri predlogu. Kliknite za dnevnik.`,
  pairKeys: 'Za dovoljenje je potreben klik. Esc zavrne.',
  allEntries: (n) => (n === 1 ? '1 element:' : `Vsi elementi (${n}):`),
  renameList: 'Imena določa predlog; pravila ne veljajo.',
  mkdirList: 'Imena določa predlog.',
};
