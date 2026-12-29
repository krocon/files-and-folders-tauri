import type { MrAreaId } from '../../features/mrimport/mr-import-logic';
import type { MrScan, MrSkipReason } from '../../core/mrimport/mr-import.models';
import type { MR_IMPORT_EN } from '../../features/mrimport/mr-import-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, word } from './words';

export const mrImport: PartialTranslation<typeof MR_IMPORT_EN> = {
  title: 'Tuo vanhasta Files and Folders -versiosta',
  intro:
    'Tuo sen, mitä muutit vanhassa versiossa (files-and-folders-mr): pikanäppäimet, painikkeet, tiedostotyypit, hakukaavat, työkalut, väriteemat ja kaksi asetusta.',
  folder: 'Vanhan asennuksen kansio',
  folderHelp: 'Repositorion kansio, apps/fnf-api/src/assets tai sen assets-kansio.',
  search: 'Etsi',
  searching: 'Etsitään…',
  found: (root: string) => `Löytyi: ${root}`,
  notFound: (path: string) => `Vanhan version määrityksiä ei löytynyt kansiosta ${path}.`,
  areasLegend: 'Mitä tuodaan',
  areaNames: {
    shortcuts: 'Pikanäppäimet',
    buttons: 'Painikkeet',
    fileTypes: 'Tiedostotyypit',
    search: 'Hakukaavat',
    tools: 'Työkalut',
    colors: 'Väriteemat',
    setup: 'Asetukset',
  } as Readonly<Record<MrAreaId, string>>,
  osNames: { osx: 'macOS', windows: 'Windows', linux: 'Linux' } as Readonly<
    Record<MrScan['os'], string>
  >,
  shortcutsOf: (os: string) => `Pikanäppäimet (${os})`,
  toImport: (n: number) => `tuodaan ${n}`,
  conflicts: (n: number) => count(n, 'ristiriita', 'ristiriitaa'),
  skipped: (n: number) => `ei siirretä ${n}`,
  unchanged: (n: number) => `ennallaan ${n}`,
  nothingNew: 'ei mitään uutta',
  notFoundArea: 'ei löytynyt',
  details: 'Tiedot',
  conflictsHeading: 'Ristiriidat',
  skippedHeading: 'Ei siirretä',
  shortcutConflict: (shortcut: string, from: string, to: string) => `${shortcut}: ${from} → ${to}`,
  replaced: (name: string) => `${name} – oma määrityksesi korvataan`,
  copied: (name: string) => `${name} – on jo olemassa, lisätään kopiona`,
  changedSetting: (name: string) => `${name} – oma arvosi korvataan`,
  reasons: {
    table_navigation: 'siirtymisnäppäimet kuuluvat nyt tiedostoluettelolle',
    no_equivalent: 'tätä toimintoa ei enää ole',
    unknown_action: 'tuntematon toiminto',
    never_fired: 'ei koskaan toiminut vanhassa versiossa',
    meta_key: 'käyttää Windows-näppäintä',
    unknown_key: 'tuntematon näppäin',
    removed: 'poistettu vanhassa versiossa – jää ennalleen',
    too_many: 'liian monta määritystä',
    old_script: 'käyttää vanhan version skriptiä',
    invalid: 'virheellinen määritys',
    not_applicable: 'ei tarvita – valintaikkunat avautuvat pääikkunaan',
    too_big: 'tiedosto on liian suuri',
    broken: 'tiedosto on virheellinen',
    unreadable: 'tiedostoa ei voitu lukea',
    invalid_shortcut: 'virheellinen pikanäppäin',
    reserved: 'varattu pikanäppäin',
  } as Readonly<Record<MrSkipReason, string>>,
  toolsWarning: 'Työkalut käynnistävät ohjelmia – tarkista ne tuonnin jälkeen.',
  modeLegend: 'Ristiriitatilanteissa',
  merge: 'Yhdistä – tuotu voittaa',
  replace: 'Korvaa omat määritykseni valituilla alueilla',
  modeHelp: 'Väriteemat lisätään aina. Työkalut: korvaaminen säilyttää pääteasetuksen.',
  backupsNote: 'Jokaisen muuttuvan tiedoston viereen jää varmuuskopio (.bak).',
  importButton: 'Tuo',
  close: 'Sulje',
  confirmTitle: 'Tuodaanko vanhat määritykset?',
  confirmConflicts: (n: number) =>
    `${count(n, 'nykyinen määritys', 'nykyistä määritystä')} muuttuu (katso ”Tiedot”). Varmuuskopiot jäävät tiedostojen viereen.`,
  confirmReplace:
    'Korvaaminen: omat määrityksesi valituilla alueilla hylätään. Varmuuskopiot jäävät tiedostojen viereen.',
  importing: 'Tuodaan…',
  done: (areas: string) => `Tuotu: ${areas}.`,
  doneNothing: 'Mitään ei tuotu.',
  backups: (n: number) => `Tehty ${n} ${word(n, 'varmuuskopio', 'varmuuskopiota')}.`,
  partFailed: (part: string, path: string) => `${part}: kirjoittaminen ei onnistunut (${path}).`,
  partSkipped: (part: string) =>
    `${part}: ohitettiin, koska nykyistä tiedostoa ei voitu lukea tai se kuuluu uudempaan versioon.`,
  sourceChanged:
    'Työkaluja ei tuotu: vanhan version tiedosto muuttui esikatselun jälkeen – etsi uudelleen.',
  tooManyTools: 'Työkaluja ei tuotu: niitä tulisi liikaa (enintään 200).',
  valueRefused: (key: string) =>
    `${key}: ei muutettu, koska tuotu arvo on liian suuri tai virheellinen.`,
  toolShortcut: (tool: string, shortcut: string, owner: string) =>
    `${tool}: ${shortcut} on toiminnon ${owner} käytössä – työkalu ei saa pikanäppäintä`,
  colorFailed: (name: string, reason: string) => `${name}: ${reason}`,
  failed: (reason: string) => `Tuonti epäonnistui: ${reason}`,
};
