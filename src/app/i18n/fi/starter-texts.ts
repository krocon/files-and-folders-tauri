import type { StarterKind, StarterProblemCode } from '../../core/starter/starter.models';
import type { STARTER_EN } from '../../features/starter/starter-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const starter: PartialTranslation<typeof STARTER_EN> = {
  category: 'Käynnistysvalikko',
  title: 'Muuta käynnistysvalikkoa',
  intro:
    'Oma pikakäynnistysvalikkosi (Käynnistä-valikko, Alt+S): ohjelmia ja skriptejä parametreineen, kansioita, joihin siirtyä, alivalikoita. Mitään ei suoriteta komentotulkin kautta – jokainen parametrisana on yksi argumentti.',
  entries: 'Kohdat',
  noEntries: 'Kohtia ei vielä ole – lisää sellainen alla olevilla painikkeilla.',
  listHelp: 'Alt+↑/↓ siirtää, Alt+→/← yläpuoliseen alivalikkoon / siitä ulos, Delete poistaa.',
  kinds: {
    program: 'Ohjelma',
    folder: 'Kansio',
    submenu: 'Alivalikko',
    separator: 'Erotin',
  } as Readonly<Record<StarterKind, string>>,
  addFolder: 'Kansio',
  addSubmenu: 'Alivalikko',
  addSeparator: 'Erotin',
  addCurrentFolder: 'Nykyinen kansio',
  addCursorFile: 'Kohdistimen tiedosto',
  addGroup: 'Lisää',
  arrangeGroup: 'Järjestä',
  moveUp: 'Ylös',
  moveDown: 'Alas',
  indent: 'Alivalikkoon',
  outdent: 'Ulos alivalikosta',
  remove: 'Poista',
  details: 'Kohta',
  noSelection: 'Valitse kohta vasemmalta tai lisää uusi.',
  label: 'Otsikko',
  program: 'Komento (ohjelma tai skripti)',
  programHelp:
    'PATHista löytyvä ohjelman nimi (code, notepad.exe) tai absoluuttinen polku; ~ on kotikansiosi. macOS:ssä myös .app.',
  params: 'Parametrit',
  paramsHelp:
    '%P%N kohdistimen tiedosto (täysi polku) · %N sen nimi · %O nimi ilman tunnistetta · %E tunniste · %P / %T aktiivisen / toisen paneelin kansio · %S kaikki valitut kohteet · %% prosenttimerkki. Lainausmerkit yhdistävät sanoja.',
  workingDir: 'Aloituskansio',
  workingDirHelp: 'Tyhjä = aktiivisen paneelin kansio. %P, %T ja ~ ovat sallittuja.',
  terminal: 'Suorita pääteikkunassa',
  terminalHelp: 'Näyttää tulosteen; ikkuna jää sen jälkeen auki.',
  folder: 'Kansio',
  folderHelp: 'Absoluuttinen polku tai ~/… – aktiivinen paneeli siirtyy sinne.',
  shortcut: 'Pikanäppäin',
  shortcutHelp: 'Valinnainen, merkintätapa kuten Alt+Shift+1 tai Mod+Shift+E.',
  shortcutInvalid: 'Tämä ei ole kelvollinen pikanäppäin.',
  shortcutTaken: (owner: string) => `Jo käytössä: ”${owner}”.`,
  separatorInfo: 'Jakoviiva kohtien välissä.',
  submenuInfo: 'Tämän alla olevat, enemmän sisennetyt kohdat kuuluvat tähän alivalikkoon.',
  newProgram: 'Uusi ohjelma',
  newFolder: 'Uusi kansio',
  newSubmenu: 'Uusi alivalikko',
  problems: {
    label: 'Otsikko on tyhjä.',
    program: 'Komennon täytyy olla ohjelman nimi tai absoluuttinen polku ilman paikkamerkkejä.',
    folder: 'Kansion täytyy olla absoluuttinen polku (tai alkaa merkillä ~).',
    params_quote: 'Parametrien lainausmerkkiä ei ole suljettu.',
    params_files: 'Paikkamerkin %S täytyy olla oma parametrisanansa.',
    working_dir: 'Aloituskansion täytyy olla absoluuttinen (tai alkaa merkeillä %P, %T tai ~).',
    too_deep: 'Liian monta sisäkkäistä alivalikkoa.',
    too_long: 'Liian monta parametria.',
  } as Readonly<Record<StarterProblemCode, string>>,
  problemCount: (n: number) =>
    n === 1
      ? '1 kohta täytyy korjata ennen tallennusta.'
      : `${n} kohtaa täytyy korjata ennen tallennusta.`,
  file: (path: string) => `Tallennettu tiedostoon ${path}`,
  cancel: 'Peruuta',
  save: 'Tallenna',
  saveFailed: (reason: string) => `Tallennus epäonnistui: ${reason}`,
  loadFailed: (reason: string) => `Käynnistysvalikkoa ei voitu ladata: ${reason}`,
  invalidEntry: (label: string, problem: string) => `${label}: ${problem}`,
  started: (label: string, n: number) =>
    n === 1 ? `${label} käynnistetty` : `${label} käynnistetty ${n} kertaa`,
  noFolder: 'Aktiivisessa paneelissa ei ole kansiota.',
  tooMany: (max: number) => `Enintään ${max} kohtaa.`,
};
