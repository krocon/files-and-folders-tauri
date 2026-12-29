import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Lupina',
  input: 'Ukaz lupine',
  placeholder: 'Vnesite ukaz lupine',
  placeholderArchive: 'V arhivu ni na voljo',
  placeholderNoFolder: 'To podokno ne prikazuje mape',
  placeholderDisabled: 'Vrstica lupine je izklopljena v nastavitvah',
  suggestions: 'Ukazi iz zgodovine',
  output: 'Izpis lupine',
  stop: 'Ustavi',
  stopTitle: 'Ustavi ukaz (Esc)',
  copy: 'Kopiraj',
  copyTitle: 'Kopiraj izpis',
  clear: 'Počisti',
  clearTitle: 'Počisti izpis',
  collapse: 'Skrij izpis',
  expand: 'Pokaži izpis',
  resize: 'Višina izpisa lupine',
  running: 'se izvaja…',
  interactiveHint:
    'Interaktivni programi (vim, ssh, top) potrebujejo terminal: Odpri terminal tukaj.',
  trimmed: '… starejše vrstice so bile odstranjene',
  dropped: (kb) => `… izpuščeno ${kb} KB izpisa`,
  exitCode: (code) => `Izhodna koda ${code}`,
  signal: (sig) => `Končano s signalom ${sig}`,
  cancelled: 'Preklicano',
  stillRunning: 'Ukaz se še izvaja – Esc ga prekliče.',
  finished: (code) =>
    code === 0 || code === null ? 'Ukaz je končan.' : `Ukaz je končan z izhodno kodo ${code}.`,
  copied: 'Izpis je kopiran.',
  loginEnvUnavailable: (reason) =>
    `Spremenljivke PATH prijavne lupine ni bilo mogoče prebrati (${reason}); uporabljajo se PATH aplikacije in običajna mesta. Nastavitve → Lupina.`,
  loginEnvReasons: {
    timeout: 'ni odgovora v 10 s',
    noEof: 'lupina se je končala, vendar program, ki ga je zagnala, drži izpis odprt',
    exitStatus: 'lupina se je končala z napako, preden je izpisala svoje okolje',
    incomplete: 'lupina se je končala, preden je izpisala svoje okolje',
    noPath: 'njeno okolje nima spremenljivke PATH',
    spawn: 'lupine ni bilo mogoče zagnati',
    tooLarge: 'preveč izpisa',
    notPosix: 'ni lupina POSIX',
    unknown: 'neznan razlog',
  },
  loginModes: {
    login: 'prijavna lupina',
    loginInteractive: 'prijavna lupina z .zshrc/.bashrc',
  },
  loginStatusOff: 'Prijavni PATH: izklopljeno (Nastavitve → Lupina).',
  loginStatusNotPosix: 'Prijavni PATH: v tem sistemu se ne uporablja.',
  loginStatusRunning: (shell) => `Prijavni PATH: poizvedba pri ${shell} še poteka …`,
  loginStatusOk: (shell, mode, ms, entries) =>
    `Prijavni PATH: prebran iz ${shell} (${mode}) v ${ms} ms, ${counted({
      one: 'vnos',
      two: 'vnosa',
      few: 'vnosi',
      other: 'vnosov',
    })(entries)}.`,
  loginStatusFailed: (shell, mode, reason, ms) =>
    `Prijavni PATH: ni prebran iz ${shell} (${mode}): ${reason}, po ${ms} ms. Ukazi uporabljajo PATH aplikacije in običajna mesta.`,
};
