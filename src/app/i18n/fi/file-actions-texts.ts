import type {
  FileActionTrigger,
  FileActionModifier,
  FileActionProblemCode,
} from '../../core/fileactions/file-actions.models';
import type { FILE_ACTIONS_EN } from '../../features/fileactions/file-actions-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const fileActions: PartialTranslation<typeof FILE_ACTIONS_EN> = {
  title: 'Kaksoisnapsautuksen toiminnot',
  intro:
    'Mitä kaksoisnapsautus tekee kaavaa vastaavalle tiedostolle sen avaamisen sijaan – näppäinten (Shift, ⌘/Ctrl, Alt) kanssa tai ilman. Ylhäältä lukien ensimmäinen sääntö, jossa on samat näppäimet ja sopiva kaava, pätee. Mitään ei suoriteta komentotulkin kautta – komennon jokainen sana on yksi argumentti. Komento suoritetaan taustalla, ellet valitse pääteikkunaa. Sopivat säännöt ovat myös tiedoston pikavalikossa (napsautus hiiren kakkospainikkeella).',
  rules: 'Säännöt',
  noRules: 'Sääntöjä ei vielä ole – lisää sellainen alla olevalla painikkeella.',
  listHelp: 'Alt+↑/↓ siirtää, Delete poistaa.',
  add: 'Lisää',
  remove: 'Poista',
  moveUp: 'Ylös',
  moveDown: 'Alas',
  newPattern: '(ei kaavaa)',
  noSelection: 'Valitse sääntö vasemmalta tai lisää uusi.',
  trigger: 'Laukaisin',
  triggers: { doubleClick: 'Kaksoisnapsautus' } as Readonly<Record<FileActionTrigger, string>>,
  keysHeld: 'Pohjassa pidettävät näppäimet (ei valintaa = ilman näppäintä)',
  modifierNames: {
    macos: { mod: 'Komento', alt: 'Optio', shift: 'Vaihto' },
    other: { mod: '', alt: '', shift: '' },
  } as Readonly<Record<'macos' | 'other', Readonly<Record<FileActionModifier, string>>>>,
  ruleHeading: (keys: string, kind: string, pattern: string) =>
    `${keys ? `${keys} ` : ''}${kind}: ${pattern || '(ei kaavaa)'}`,
  shadowed: 'Ei suoriteta koskaan: sama sääntö on sen yläpuolella.',
  shadowedHint:
    'Ylempänä olevassa säännössä on sama laukaisin, samat näppäimet ja sama kaava, joten tätä ei suoriteta koskaan. Muuta näppäimiä tai kaavaa tai poista sääntö.',
  pattern: 'Tiedostokaava',
  patternHelp:
    'Esimerkiksi *.js – useat kaavat erotetaan merkillä ; tai välilyönnein, kirjainkoolla ei ole merkitystä.',
  confirm: 'Kysy ennen suorittamista',
  terminal: 'Suorita pääteikkunassa',
  command: 'Komento',
  commandHelp:
    'Esimerkiksi node %N – suoritetaan tiedoston kansiossa. %N tai %name tiedoston nimi · %P%N täysi polku · %O nimi ilman tunnistetta · %E tunniste · %T toisen paneelin kansio · %% prosenttimerkki. Lainausmerkit yhdistävät sanoja.',
  problems: {
    trigger:
      'Tämä versio ei tunne tätä laukaisinta tai jotakin sen näppäimistä – valitse laukaisin ja näppäimet uudelleen.',
    pattern: 'Tiedostokaava on tyhjä.',
    program:
      'Komennon täytyy alkaa ohjelman nimellä tai absoluuttisella polulla ilman paikkamerkkejä.',
    params_quote: 'Komennon lainausmerkkiä ei ole suljettu.',
    params_files: 'Paikkamerkin %S täytyy olla oma sanansa.',
    too_long: 'Komennossa on liian monta sanaa.',
  } as Readonly<Record<FileActionProblemCode, string>>,
  fixProblems: 'Korjaa ensin merkityt säännöt.',
  help: 'Ohje',
  cancel: 'Peruuta',
  save: 'Tallenna',
  saveFailed: (reason: string) => `Tallennus epäonnistui: ${reason}`,
  loadFailed: (reason: string) => `Kaksoisnapsautuksen toimintoja ei voitu ladata: ${reason}`,
  confirmTitle: 'Suoritetaanko komento?',
  confirmRun: 'Suorita',
  started: (command: string, name: string) => `${command} käynnistetty tiedostolle ${name}`,
  menuRun: (command: string) => `Suorita: ${command}`,
  helpContent: {
    title: 'Ohje: kaksoisnapsautuksen toiminnot',
    close: 'Sulje',
    howHeading: 'Miten se toimii',
    how: 'Kun kaksoisnapsautat tiedostoa, säännöt käydään läpi ylhäältä alkaen. Ensimmäinen, jossa on samat näppäimet pohjassa ja sopiva kaava, suorittaa komentonsa tiedoston avaamisen sijaan. Jos mikään ei sovi, tiedosto avautuu tavalliseen tapaan – myös näppäin pohjassa. Kansioihin, arkistoihin, palvelinkansioihin ja kaksoiskappalenäkymään tämä ei koskaan vaikuta, ja Enter avaa tiedoston aina normaalisti.',
    fieldsHeading: 'Kentät',
    fields: [
      {
        term: 'Laukaisin',
        text: 'Mikä laukaisee säännön. Toistaiseksi se on kaksoisnapsautus.',
      },
      {
        term: 'Pohjassa pidettävät näppäimet',
        text: 'Näppäimet, joiden täytyy olla pohjassa kaksoisnapsautuksen aikana – täsmälleen nämä: Shift+kaksoisnapsautuksen sääntöä ei suoriteta pelkällä kaksoisnapsautuksella eikä sääntöä ilman näppäimiä Shift+kaksoisnapsautuksella. macOS:n ⌘ on Windowsissa ja Linuxissa Ctrl. macOS:ssä Ctrl avaa pikavalikon, joten sitä ei tarjota. Jotkin Linux-työpöydät siirtävät ikkunaa Alt+vedolla; siellä Alt+kaksoisnapsautus ei ehkä tavoita sovellusta.',
      },
      {
        term: 'Tiedostokaava',
        text: 'Verrataan tiedoston nimeen: * tarkoittaa mitä tahansa tekstiä, ? yhtä merkkiä. Useita kaavoja: *.js;*.mjs. Kirjainkoolla ei ole merkitystä.',
      },
      {
        term: 'Kysy ennen suorittamista',
        text: 'Näyttää ensin komennon ja tiedoston. Enter tarkoittaa siinä peruuttamista: komento suoritetaan vain punaisesta painikkeesta.',
      },
      {
        term: 'Suorita pääteikkunassa',
        text: 'Avaa Päätteen (macOS), cmd-ikkunan (Windows) tai pääteohjelmasi (Linux; $TERMINAL on ensisijainen). Näet tulosteen ja voit vastata kysymyksiin; sen jälkeen ikkuna jää auki ja sen kehote on tiedoston kansiossa. Ilman tätä valintaa ohjelma toimii näkymättömissä ja vain epäonnistuneesta käynnistyksestä ilmoitetaan.',
      },
      {
        term: 'Komento',
        text: 'Ensin ohjelma, sitten sen argumentit. Ohjelma on PATHista löytyvä nimi tai täysi polku; ~ on kotikansiosi. Se suoritetaan tiedoston kansiossa.',
      },
    ],
    placeholdersHeading: 'Paikkamerkit',
    placeholdersIntro:
      'Kun tiedosto on /home/marc/docs/report final.js ja toisessa paneelissa on /backup:',
    placeholders: [
      'Tiedoston nimi',
      'Täysi polku',
      'Nimi ilman tunnistetta',
      'Tunniste ilman pistettä',
      'Tiedoston kansio',
      'Toisen paneelin kansio',
      'Prosenttimerkki',
    ],
    placeholdersNote:
      'Välilyöntejä sisältävä nimi pysyy yhtenä argumenttina, joten se ei tarvitse lainausmerkkejä.',
    examplesHeading: 'Esimerkkejä',
    examples: [
      'Suorittaa skriptin; pääteikkunassa näet, mitä se tulostaa.',
      'Kiinteä argumentti tiedoston jälkeen.',
      'Luo tiedoston report final.mp3 alkuperäisen viereen.',
      'Kopioi tiedoston toiseen paneeliin.',
    ],
    limitsHeading: 'Rajoitukset',
    keysHeading: 'Pohjassa pidettävät näppäimet',
    keysExample:
      'Esimerkki: kaksi sääntöä kaavalle *.js – Shift+kaksoisnapsautus suorittaa komennon node %N pääteikkunassa, ⌘/Ctrl+kaksoisnapsautus komennon code %N. Kaksoisnapsautukselle ilman näppäintä ei ole sääntöä, joten se avaa tiedoston tavalliseen tapaan.',
    keysNote:
      '⌘/Ctrl- tai Shift-napsautus valitsee tiedostoja. Kun sääntö ottaa kaksoisnapsautuksen, valinnat palautetaan sellaisiksi kuin ne olivat ennen ensimmäistä napsautusta – ne voivat näkyä hetken.',
    limits:
      'Komentoja ei suoriteta komentotulkin kautta, joten |, && ja > välitetään pelkkänä tekstinä. Jos tarvitset niitä, kirjoita pieni skripti ja suorita se. Kaksinkertaiset lainausmerkit yhdistävät useita sanoja yhdeksi argumentiksi. Windowsissa kaksinkertaista lainausmerkkiä ei voi välittää pääteikkunaan.',
  },
};
