import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Mac opraumen (Mole)',
  checking: 'Mole gëtt gesicht…',
  unsupported: 'Mole gëtt et nëmme fir macOS.',
  missing: 'Mole ass net installéiert.',
  installInfo:
    'Mole ass e gratis Programm fir de Mac opzeraumen (GPL-3.0, vun tw93). Files and Folders kann e mat Homebrew aus homebrew-core installéieren. Mole gëtt net matgeliwwert an net aktualiséiert – d’Updates bleiwen Aufgab vun Homebrew.',
  noBrew:
    'Homebrew gouf net fonnt, dofir ka Mole net vun hei aus installéiert ginn. Installéiert fir d’éischt Homebrew oder féiert dat hei an engem Terminal aus:',
  install: 'Mat Homebrew installéieren',
  homepage: 'Projetssäit opmaachen',
  copyCommand: 'Kommando kopéieren',
  installing: 'Mole gëtt mat Homebrew installéiert…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} ass ze al – Files and Folders brauch 1.53.0 oder méi nei. Aktualiséiert en an engem Terminal:`
      : 'Dëse Mole seet seng Versioun net – Files and Folders brauch 1.53.0 oder méi nei. Aktualiséiert en an engem Terminal:',
  scanning:
    'Schrëtt 1 vun 2 – Virschau. Mole kuckt, wat opgeraumt kéint ginn; et gëtt nach näischt geläscht.',
  stepsLabel: 'Beräicher, déi Mole duerchgaangen ass',
  stepDone: 'fäerdeg',
  stepRunning: 'leeft',
  starting: 'Gëtt gestart…',
  idle: 'Et gëtt nach keng Virschau.',
  makePreview: 'Virschau erstellen',
  refresh: 'Virschau aktualiséieren',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Beräich',
  colPath: 'Pad',
  colSize: 'Gréisst',
  tableLabel: 'Wat Mole läsche géif',
  trashEntries: (n: number) => (n === 1 ? '(1 Element)' : `(${n} Elementer)`),
  notesTitle: 'Ausserdeem, ouni Pad',
  systemSkipped: 'System-Cachë ginn net ugeréiert (si brauche sudo).',
  summary: (space: string, items: number) =>
    `Méiglech: ${space} · ${items === 1 ? '1 Element' : `${items} Elementer`}`,
  protectedCount: (n: number) => (n === 1 ? '1 Muster geschützt' : `${n} Mustere geschützt`),
  showWhitelist: 'Whitelist weisen',
  notRecognised:
    'Files and Folders huet de Format vun dëser Virschau net erkannt. Dat hei ass den eegenen Text vu Mole:',
  adminSession:
    'Mole huet op dësem Mac vläicht Administrateursrechter (sudo ouni Passwuert). Da géif en och System-Cachen opraumen – dat mécht Files and Folders net. Féiert amplaz dat hei an engem Terminal aus:',
  reveal: 'Op der Säit weisen',
  protect: 'Schützen',
  protectHint:
    '„Schützen“ setzt de Pad op d’Whitelist vu Mole. Mole behält da vläicht méi wéi just dëst Element (d’Dossieren doriwwer).',
  clean: 'Opraumen…',
  close: 'Zoumaachen',
  cancel: 'Ofbriechen',
  cleaning: 'Schrëtt 2 vun 2 – Mole raumt op…',
  done: 'Mole ass fäerdeg.',
  cancelledClean: 'Ofgebrach. Wat Mole bis dohi geläscht huet, bleift geläscht.',
  newPreview: 'Nei Virschau',
  retry: 'Nach eng Kéier probéieren',
  failed: 'Dat huet net geklappt.',
  confirmTitle: 'Elo opraumen?',
  confirmPermanent: 'Mole läscht definitiv – net an de Pabeierkuerf.',
  confirmTrashCount: (n: number) =>
    n === 1
      ? 'Mole mécht de Pabeierkuerf eidel (1 Element).'
      : `Mole mécht de Pabeierkuerf eidel (${n} Elementer).`,
  confirmTrashMaybe: 'Mole mécht de Pabeierkuerf eidel, wann en dann net scho eidel ass.',
  confirmDecides: 'Mole entscheet nei, wann e leeft. Et ka méi oder manner si wéi an der Virschau.',
  confirmTools: 'Mole féiert dofir och aner Programmer aus (zum Beispill Homebrew, npm).',
  confirmSpace: (space: string) => `D’Virschau huet ongeféier ${space} fonnt.`,
  confirmClean: 'Opraumen',
};
