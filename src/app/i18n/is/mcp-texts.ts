import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Aðgangur í gegnum MCP',
  pairQuestion: (client: string) => `„${client}“ vill vinna með Files and Folders.`,
  pairWhat:
    'Það má sjá opnar möppur, flipa og merktar skrár, leita og bera saman í leyfðum möppum, stýra sýninni og leggja til skráaraðgerðir. Ekkert er afritað, fært, endurnefnt eða því eytt án þess að þú staðfestir það í þessum glugga.',
  pairName:
    'Heitið kemur frá forritinu sjálfu og ekki er hægt að sannreyna það. Hafnaðu ef þú ræstir það ekki.',
  pairContentOn: 'Lesa má innihald skráa (Stillingar → MCP).',
  pairContentOff: 'Ekki er hægt að lesa innihald skráa (Stillingar → MCP).',
  deny: 'Hafna',
  once: 'Leyfa einu sinni',
  always: 'Leyfa alltaf',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} ${form(n, { one: 'biðlari', other: 'biðlarar' })}`,
  indicatorTitle: (clients: string) =>
    `Tengt í gegnum MCP: ${clients} – smelltu til að sjá annálinn`,
  logTitle: 'MCP',
  off: 'Slökkt er á MCP. Ekkert hlustar. Kveiktu á því undir Stillingar → MCP.',
  listening:
    'Kveikt er á MCP. Aðeins forrit á notandareikningnum þínum á þessari tölvu geta tengst.',
  notListening: (reason: string) => `Kveikt er á MCP en það hlustar ekki: ${reason}`,
  reasons: {
    unsupported: 'ekki enn tiltækt á þessu stýrikerfi.',
    in_use: 'annað Files and Folders sem er í gangi sinnir þegar MCP.',
    socket_path_too_long: 'slóð sökkulsins er of löng fyrir þetta kerfi.',
    io: 'ekki tókst að búa til sökkulinn.',
    not_available: 'heimamappan er óþekkt.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'óþekkt ástæða.',
  clients: 'Tengt',
  noClients: 'Enginn biðlari er tengdur.',
  since: (time: string) => `síðan ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'kall', other: 'köll' })}`,
  notPaired: 'ekki leyft enn',
  disconnect: 'Aftengja',
  disconnectAll: 'Aftengja alla',
  log: 'Köll í þessari setu',
  logNote: 'Aðeins geymt í minni – án slóða, nafna eða innihalds.',
  noCalls: 'Engin köll enn.',
  colTime: 'Tími',
  colClient: 'Biðlari',
  colTool: 'Verkfæri',
  colCount: 'Atriði',
  colOutcome: 'Niðurstaða',
  close: 'Loka',
  // proposals
  proposalFrom: (client: string) => `Tillaga frá „${client}“.`,
  proposalCheck: 'Farðu yfir hana áður en þú staðfestir – ekkert gerist fyrr en þú gerir það.',
  proposalKeys: 'Staðfestu með smelli eða Ctrl/⌘+Enter; Enter eitt og sér gerir ekkert hér.',
  proposalLocked: 'Skoðaðu tillöguna fyrst.',
  changedBy: (client: string) => `„${client}“ breytti merkingum eða áfangastað í gegnum MCP.`,
  changedCheck: 'Athugaðu hvað þessi gluggi myndi gera áður en þú staðfestir.',
  viewLocked: 'MCP-biðlari var að breyta sýninni – bíddu augnablik',
  indicatorChanged: (client: string) => `MCP: ${client} breytti sýninni`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ breytti merkingum, bendli eða möppu í gegnum MCP. Þangað til þú gerir þínar eigin breytingar spyrja „Afrita“, „Færa“ og „Eyða“ eins og um tillögu væri að ræða. Smelltu til að sjá annálinn.`,
  pairKeys: 'Smella þarf til að leyfa. Esc hafnar.',
  allEntries: (n: number) => (n === 1 ? '1 atriði:' : `Öll ${n} atriðin:`),
  renameList: 'Nöfnin koma úr tillögunni; reglurnar gilda ekki.',
  mkdirList: 'Nöfnin koma úr tillögunni.',
};
