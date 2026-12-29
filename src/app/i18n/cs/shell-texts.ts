import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countedEntries } from './words';

/** Texty lišty shellu. */
export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Příkaz shellu',
  placeholder: 'Zadejte příkaz shellu',
  placeholderArchive: 'V archivu není k dispozici',
  placeholderNoFolder: 'Tento panel nezobrazuje žádnou složku',
  placeholderDisabled: 'Lišta shellu je v nastavení vypnutá',
  suggestions: 'Příkazy z historie',
  output: 'Výstup shellu',
  stop: 'Zastavit',
  stopTitle: 'Zastavit příkaz (Esc)',
  copy: 'Kopírovat',
  copyTitle: 'Kopírovat výstup',
  clear: 'Vymazat',
  clearTitle: 'Vymazat výstup',
  collapse: 'Skrýt výstup',
  expand: 'Zobrazit výstup',
  resize: 'Výška výstupu shellu',
  running: 'běží…',
  interactiveHint:
    'Interaktivní programy (vim, ssh, top) potřebují terminál: Otevřít terminál zde.',
  trimmed: '… starší řádky byly odstraněny',
  dropped: (kb: number) => `… vynecháno ${kb} KB výstupu`,
  exitCode: (code: number) => `Návratový kód ${code}`,
  signal: (sig: number) => `Ukončeno signálem ${sig}`,
  cancelled: 'Zrušeno',
  stillRunning: 'Příkaz ještě běží – Esc ho zruší.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Příkaz dokončen.' : `Příkaz skončil s návratovým kódem ${code}.`,
  copied: 'Výstup zkopírován.',
  loginEnvUnavailable: (reason: string) =>
    `PATH přihlašovacího shellu se nepodařilo přečíst (${reason}); používá se PATH aplikace a standardní umístění. Nastavení → Shell.`,
  loginEnvReasons: {
    timeout: 'žádná odpověď do 10 s',
    noEof: 'shell skončil, ale program, který spustil, drží výstup otevřený',
    exitStatus: 'shell skončil chybou dřív, než vypsal své prostředí',
    incomplete: 'shell skončil dřív, než vypsal své prostředí',
    noPath: 'jeho prostředí nemá PATH',
    spawn: 'shell se nepodařilo spustit',
    tooLarge: 'příliš mnoho výstupu',
    notPosix: 'není to shell POSIX',
    unknown: 'neznámý důvod',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'přihlašovací shell',
    loginInteractive: 'přihlašovací shell s .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Přihlašovací PATH: vypnuto (Nastavení → Shell).',
  loginStatusNotPosix: 'Přihlašovací PATH: v tomto systému se nepoužívá.',
  loginStatusRunning: (shell: string) => `Přihlašovací PATH: čeká se na odpověď ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Přihlašovací PATH: načteno z ${shell} (${mode}) za ${ms} ms, ${countedEntries(entries)}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Přihlašovací PATH: nenačteno z ${shell} (${mode}): ${reason}, po ${ms} ms. Příkazy používají PATH aplikace a standardní umístění.`,
};
