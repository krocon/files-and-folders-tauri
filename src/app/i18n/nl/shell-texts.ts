import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Shellopdracht',
  placeholder: 'Voer een shellopdracht in',
  placeholderArchive: 'Niet beschikbaar in een archief',
  placeholderNoFolder: 'Dit paneel toont geen map',
  placeholderDisabled: 'De shellbalk is uitgeschakeld in de instellingen',
  suggestions: 'Opdrachten uit de geschiedenis',
  output: 'Shelluitvoer',
  stop: 'Stoppen',
  stopTitle: 'De opdracht stoppen (Esc)',
  copy: 'Kopiëren',
  copyTitle: 'De uitvoer kopiëren',
  clear: 'Wissen',
  clearTitle: 'De uitvoer wissen',
  collapse: 'Uitvoer verbergen',
  expand: 'Uitvoer tonen',
  resize: 'Hoogte van de shelluitvoer',
  running: 'bezig…',
  interactiveHint:
    'Interactieve programma’s (vim, ssh, top) hebben een terminal nodig: Terminal hier openen.',
  trimmed: '… oudere regels zijn verwijderd',
  dropped: (kb: number) => `… ${kb} KB uitvoer weggelaten`,
  exitCode: (code: number) => `Exitcode ${code}`,
  signal: (sig: number) => `Beëindigd door signaal ${sig}`,
  cancelled: 'Geannuleerd',
  stillRunning: 'Er wordt nog een opdracht uitgevoerd – Esc annuleert die.',
  finished: (code: number | null) =>
    code === 0 || code === null ? 'Opdracht voltooid.' : `Opdracht voltooid met exitcode ${code}.`,
  copied: 'Uitvoer gekopieerd.',
  loginEnvUnavailable: (reason: string) =>
    `Het PATH van de login-shell kan niet worden gelezen (${reason}); het PATH van de app plus de standaardlocaties worden gebruikt. Instellingen → Shell.`,
  loginEnvReasons: {
    timeout: 'geen antwoord binnen 10 s',
    noEof: 'de shell is beëindigd, maar een programma dat hij heeft gestart houdt de uitvoer open',
    exitStatus: 'de shell eindigde met een fout voordat hij zijn omgeving toonde',
    incomplete: 'de shell eindigde voordat hij zijn omgeving toonde',
    noPath: 'de omgeving heeft geen PATH',
    spawn: 'de shell kan niet worden gestart',
    tooLarge: 'te veel uitvoer',
    notPosix: 'geen POSIX-shell',
    unknown: 'onbekende reden',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'login-shell',
    loginInteractive: 'login-shell met .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Login-PATH: uit (Instellingen → Shell).',
  loginStatusNotPosix: 'Login-PATH: wordt op dit systeem niet gebruikt.',
  loginStatusRunning: (shell: string) => `Login-PATH: ${shell} wordt nog opgevraagd …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Login-PATH: gelezen uit ${shell} (${mode}) in ${ms} ms, ${entries} ${entries === 1 ? 'vermelding' : 'vermeldingen'}.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Login-PATH: niet gelezen uit ${shell} (${mode}): ${reason}, na ${ms} ms. Opdrachten gebruiken het PATH van de app plus de standaardlocaties.`,
};
