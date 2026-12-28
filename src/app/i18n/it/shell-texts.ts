import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Comando della shell',
  placeholder: 'Inserisci un comando della shell',
  placeholderArchive: 'Non disponibile all’interno di un archivio',
  placeholderNoFolder: 'Questo pannello non mostra una cartella',
  placeholderDisabled: 'La barra della shell è disattivata nelle impostazioni',
  suggestions: 'Comandi dalla cronologia',
  output: 'Output della shell',
  stop: 'Interrompi',
  stopTitle: 'Interrompi il comando (Esc)',
  copy: 'Copia',
  copyTitle: 'Copia l’output',
  clear: 'Svuota',
  clearTitle: 'Svuota l’output',
  collapse: 'Nascondi output',
  expand: 'Mostra output',
  resize: 'Altezza dell’output della shell',
  running: 'in esecuzione…',
  interactiveHint:
    'I programmi interattivi (vim, ssh, top) richiedono un terminale: Apri terminale qui.',
  trimmed: '… le righe più vecchie sono state rimosse',
  dropped: (kb: number) => `… ${kb} KB di output tralasciati`,
  exitCode: (code: number) => `Codice di uscita ${code}`,
  signal: (sig: number) => `Terminato dal segnale ${sig}`,
  cancelled: 'Annullato',
  stillRunning: 'Un comando è ancora in esecuzione – Esc lo annulla.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Comando terminato.'
      : `Comando terminato con codice di uscita ${code}.`,
  copied: 'Output copiato.',
  /** Design 061 E6b: once per run, with the reason (a text of `loginEnvReasons`). */
  loginEnvUnavailable: (reason: string) =>
    `Non è stato possibile leggere il PATH della shell di login (${reason}); vengono usati il PATH dell’app e le posizioni standard. Impostazioni → Shell.`,
  /** Reasons by `LoginEnvReason`; the 10 s are `LOGIN_TIMEOUT` in `shell/env.rs`. */
  loginEnvReasons: {
    timeout: 'nessuna risposta entro 10 s',
    noEof: 'la shell è terminata, ma un programma avviato da essa tiene aperto l’output',
    exitStatus: 'la shell è terminata con un errore prima di stampare il suo ambiente',
    incomplete: 'la shell è terminata prima di stampare il suo ambiente',
    noPath: 'il suo ambiente non contiene un PATH',
    spawn: 'non è stato possibile avviare la shell',
    tooLarge: 'troppo output',
    notPosix: 'non è una shell POSIX',
    unknown: 'motivo sconosciuto',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'shell di login',
    loginInteractive: 'shell di login con .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH di login: disattivato (Impostazioni → Shell).',
  loginStatusNotPosix: 'PATH di login: non usato su questo sistema.',
  loginStatusRunning: (shell: string) =>
    `PATH di login: interrogazione di ${shell} ancora in corso …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `PATH di login: letto da ${shell} (${mode}) in ${ms} ms, ${entries} ${entries === 1 ? 'voce' : 'voci'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `PATH di login: non letto da ${shell} (${mode}): ${reason}, dopo ${ms} ms. I comandi usano il PATH dell’app e le posizioni standard.`,
};
