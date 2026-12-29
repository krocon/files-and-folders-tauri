import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Käyttö MCP:n kautta',
  pairQuestion: (client: string) => `”${client}” haluaa käyttää Files and Folders -sovellusta.`,
  pairWhat:
    'Se saa nähdä avoimet kansiot, välilehdet ja valitut tiedostot, etsiä ja vertailla sallituissa kansioissa, ohjata näkymää ja ehdottaa tiedostotoimintoja. Mitään ei kopioida, siirretä, nimetä uudelleen tai poisteta ilman vahvistustasi tässä ikkunassa.',
  pairName:
    'Nimi tulee ohjelmalta itseltään, eikä sitä voi varmentaa. Estä käyttö, jos et käynnistänyt sitä.',
  pairContentOn: 'Tiedostojen sisältöä saa lukea (Asetukset → MCP).',
  pairContentOff: 'Tiedostojen sisältöä ei voi lukea (Asetukset → MCP).',
  deny: 'Estä',
  once: 'Salli kerran',
  always: 'Salli aina',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${count(n, 'asiakas', 'asiakasta')}`,
  indicatorTitle: (clients: string) =>
    `Yhdistetty MCP:n kautta: ${clients} – näytä loki napsauttamalla`,
  logTitle: 'MCP',
  off: 'MCP ei ole käytössä. Mikään ei kuuntele. Ota se käyttöön kohdassa Asetukset → MCP.',
  listening:
    'MCP on käytössä. Vain oman käyttäjätilisi ohjelmat tällä tietokoneella voivat yhdistää.',
  notListening: (reason: string) => `MCP on käytössä mutta ei kuuntele: ${reason}`,
  reasons: {
    unsupported: 'ei vielä saatavilla tällä alustalla.',
    in_use: 'toinen käynnissä oleva Files and Folders tarjoaa jo MCP:n.',
    socket_path_too_long: 'pistokkeen polku on liian pitkä tälle järjestelmälle.',
    io: 'pistoketta ei voitu luoda.',
    not_available: 'kotikansio ei ole tiedossa.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'tuntematon syy.',
  clients: 'Yhdistetty',
  noClients: 'Yksikään asiakas ei ole yhdistetty.',
  since: (time: string) => `alkaen ${time}`,
  calls: (n: number) => count(n, 'kutsu', 'kutsua'),
  notPaired: 'ei vielä sallittu',
  disconnect: 'Katkaise yhteys',
  disconnectAll: 'Katkaise kaikki yhteydet',
  log: 'Tämän istunnon kutsut',
  logNote: 'Säilytetään vain muistissa – ilman polkuja, nimiä tai sisältöjä.',
  noCalls: 'Ei vielä kutsuja.',
  colTime: 'Aika',
  colClient: 'Asiakas',
  colTool: 'Työkalu',
  colCount: 'Kohteita',
  colOutcome: 'Tulos',
  close: 'Sulje',
  // proposals
  proposalFrom: (client: string) => `Ehdotuksen tekijä: ”${client}”.`,
  proposalCheck: 'Tarkista se, ennen kuin vahvistat – mitään ei tapahdu ennen sitä.',
  proposalKeys: 'Vahvista napsauttamalla tai Ctrl/⌘+Enterillä; pelkkä Enter ei tee tässä mitään.',
  proposalLocked: 'Katso ensin ehdotusta.',
  changedBy: (client: string) => `”${client}” muutti valintaa tai kohdekansiota MCP:n kautta.`,
  changedCheck: 'Tarkista, mitä tämä valintaikkuna tekisi, ennen kuin vahvistat.',
  viewLocked: 'MCP-asiakas muutti juuri näkymää – odota hetki',
  indicatorChanged: (client: string) => `MCP: ${client} muutti näkymää`,
  indicatorChangedTitle: (client: string) =>
    `”${client}” muutti valintoja, kohdistinta tai kansiota MCP:n kautta. Kunnes muutat niitä itse, Kopioi, Siirrä ja Poista kysyvät kuin ehdotuksesta. Näytä loki napsauttamalla.`,
  pairKeys: 'Salliminen vaatii napsautuksen. Esc estää.',
  allEntries: (n: number) => (n === 1 ? '1 kohde:' : `Kaikki ${n} kohdetta:`),
  renameList: 'Nimet tulevat ehdotuksesta; sääntöjä ei käytetä.',
  mkdirList: 'Nimet tulevat ehdotuksesta.',
};
