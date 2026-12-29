import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as entryCount } from './words';

/** Texts of the shell bar (design 021). */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Príkaz shellu',
  placeholder: 'Zadajte príkaz shellu',
  placeholderArchive: 'V archíve nie je dostupné',
  placeholderNoFolder: 'Tento panel nezobrazuje žiadny priečinok',
  placeholderDisabled: 'Riadok shellu je v nastaveniach vypnutý',
  suggestions: 'Príkazy z histórie',
  output: 'Výstup shellu',
  stop: 'Zastaviť',
  stopTitle: 'Zastaviť príkaz (Esc)',
  copy: 'Kopírovať',
  copyTitle: 'Kopírovať výstup',
  clear: 'Vymazať',
  clearTitle: 'Vymazať výstup',
  collapse: 'Skryť výstup',
  expand: 'Zobraziť výstup',
  resize: 'Výška výstupu shellu',
  running: 'beží…',
  interactiveHint: 'Interaktívne programy (vim, ssh, top) potrebujú terminál: Otvoriť terminál tu.',
  trimmed: '… staršie riadky boli odstránené',
  dropped: (kb: number) => `… ${kb} KB výstupu vynechaných`,
  exitCode: (code: number) => `Návratový kód ${code}`,
  signal: (sig: number) => `Ukončené signálom ${sig}`,
  cancelled: 'Zrušené',
  stillRunning: 'Príkaz ešte beží – Esc ho zruší.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Príkaz dokončený.'
      : `Príkaz dokončený s návratovým kódom ${code}.`,
  copied: 'Výstup skopírovaný.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Premennú PATH prihlasovacieho shellu sa nepodarilo načítať (${reason}); použije sa PATH aplikácie a štandardné umiestnenia. Nastavenia → Shell.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'žiadna odpoveď do 10 s',
    noEof: 'shell sa skončil, ale program, ktorý spustil, drží výstup otvorený',
    exitStatus: 'shell sa skončil chybou skôr, než vypísal svoje prostredie',
    incomplete: 'shell sa skončil skôr, než vypísal svoje prostredie',
    noPath: 'jeho prostredie nemá PATH',
    spawn: 'shell sa nepodarilo spustiť',
    tooLarge: 'príliš veľa výstupu',
    notPosix: 'nie je shell POSIX',
    unknown: 'neznámy dôvod',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'prihlasovací shell',
    loginInteractive: 'prihlasovací shell so súborom .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Prihlasovacia PATH: vypnutá (Nastavenia → Shell).',
  loginStatusNotPosix: 'Prihlasovacia PATH: v tomto systéme sa nepoužíva.',
  loginStatusRunning: (shell: string) =>
    `Prihlasovacia PATH: ešte sa čaká na odpoveď od ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Prihlasovacia PATH: načítaná z ${shell} (${mode}) za ${ms} ms, ${entryCount(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Prihlasovacia PATH: nenačítaná z ${shell} (${mode}): ${reason}, po ${ms} ms. Príkazy používajú PATH aplikácie a štandardné umiestnenia.`,
};
