import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entryCount } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Komentorivi',
  input: 'Komento',
  placeholder: 'Kirjoita komento',
  placeholderArchive: 'Ei käytettävissä arkiston sisällä',
  placeholderNoFolder: 'Tässä paneelissa ei ole kansiota',
  placeholderDisabled: 'Komentorivi on poistettu käytöstä asetuksissa',
  suggestions: 'Komennot historiasta',
  output: 'Komentorivin tuloste',
  stop: 'Pysäytä',
  stopTitle: 'Pysäytä komento (Esc)',
  copy: 'Kopioi',
  copyTitle: 'Kopioi tuloste',
  clear: 'Tyhjennä',
  clearTitle: 'Tyhjennä tuloste',
  collapse: 'Piilota tuloste',
  expand: 'Näytä tuloste',
  resize: 'Komentorivin tulosteen korkeus',
  running: 'käynnissä…',
  interactiveHint:
    'Vuorovaikutteiset ohjelmat (vim, ssh, top) tarvitsevat päätteen: Avaa pääte tässä.',
  trimmed: '… vanhempia rivejä poistettiin',
  dropped: (kb: number) => `… ${kb} KB tulostetta jätettiin pois`,
  exitCode: (code: number) => `Paluukoodi ${code}`,
  signal: (sig: number) => `Päättyi signaaliin ${sig}`,
  cancelled: 'Peruutettu',
  stillRunning: 'Komento on vielä käynnissä – Esc peruuttaa sen.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Komento valmis.' : `Komento päättyi, paluukoodi ${code}.`,
  copied: 'Tuloste kopioitu.',
  loginEnvUnavailable: (reason: string) =>
    `Kirjautumistulkin PATH-muuttujaa ei voitu lukea (${reason}); käytetään sovelluksen PATHia ja vakiosijainteja. Asetukset → Komentorivi.`,
  loginEnvReasons: {
    timeout: 'ei vastausta 10 sekunnissa',
    noEof: 'komentotulkki päättyi, mutta sen käynnistämä ohjelma pitää tulosteen auki',
    exitStatus: 'komentotulkki päättyi virheeseen ennen kuin se tulosti ympäristönsä',
    incomplete: 'komentotulkki päättyi ennen kuin se tulosti ympäristönsä',
    noPath: 'sen ympäristössä ei ole PATHia',
    spawn: 'komentotulkkia ei voitu käynnistää',
    tooLarge: 'liikaa tulostetta',
    notPosix: 'ei POSIX-komentotulkki',
    unknown: 'tuntematon syy',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'kirjautumistulkki',
    loginInteractive: 'kirjautumistulkki, jossa .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Kirjautumis-PATH: pois käytöstä (Asetukset → Komentorivi).',
  loginStatusNotPosix: 'Kirjautumis-PATH: ei käytössä tässä järjestelmässä.',
  loginStatusRunning: (sh: string) => `Kirjautumis-PATH: ${sh} vastaa vielä kyselyyn …`,
  loginStatusOk: (sh: string, mode: string, ms: number, entries: number) =>
    `Kirjautumis-PATH: luettu, ${sh} (${mode}), ${ms} ms, ${entryCount(entries)}.`,
  loginStatusFailed: (sh: string, mode: string, reason: string, ms: number) =>
    `Kirjautumis-PATH: ei luettu, ${sh} (${mode}): ${reason}, kesto ${ms} ms. Komennot käyttävät sovelluksen PATHia ja vakiosijainteja.`,
};
