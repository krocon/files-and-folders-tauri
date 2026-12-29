import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Komanda e shell-it',
  placeholder: 'Shkruani komandën e shell-it',
  placeholderArchive: 'Nuk është i disponueshëm brenda një arkivi',
  placeholderNoFolder: 'Ky panel nuk shfaq asnjë dosje',
  placeholderDisabled: 'Shiriti i shell-it është i çaktivizuar te cilësimet',
  suggestions: 'Komanda nga historiku',
  output: 'Dalja e shell-it',
  stop: 'Ndalo',
  stopTitle: 'Ndalo komandën (Esc)',
  copy: 'Kopjo',
  copyTitle: 'Kopjo daljen',
  clear: 'Pastro',
  clearTitle: 'Pastro daljen',
  collapse: 'Fshih daljen',
  expand: 'Shfaq daljen',
  resize: 'Lartësia e daljes së shell-it',
  running: 'po ekzekutohet…',
  interactiveHint:
    'Programet interaktive (vim, ssh, top) kërkojnë një terminal: Hap terminalin këtu.',
  trimmed: '… rreshtat më të vjetër u hoqën',
  dropped: (kb: number) => `… ${kb} KB dalje u lanë jashtë`,
  exitCode: (code: number) => `Kodi i daljes ${code}`,
  signal: (sig: number) => `Përfundoi nga sinjali ${sig}`,
  cancelled: 'Anuluar',
  stillRunning: 'Një komandë është ende në punë – Esc e anulon.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'Komanda përfundoi.'
      : `Komanda përfundoi me kodin e daljes ${code}.`,
  copied: 'Dalja u kopjua.',
  loginEnvUnavailable: (reason: string) =>
    `PATH-i i shell-it të hyrjes nuk u lexua dot (${reason}); përdoret PATH-i i aplikacionit bashkë me vendet standarde. Cilësimet → Shell.`,
  loginEnvReasons: {
    timeout: 'asnjë përgjigje brenda 10 s',
    noEof: 'shell-i përfundoi, por një program i nisur prej tij e mban daljen të hapur',
    exitStatus: 'shell-i përfundoi me gabim para se të shkruante mjedisin e vet',
    incomplete: 'shell-i përfundoi para se të shkruante mjedisin e vet',
    noPath: 'mjedisi i tij nuk ka PATH',
    spawn: 'shell-i nuk u nis dot',
    tooLarge: 'dalje tepër e madhe',
    notPosix: 'nuk është shell POSIX',
    unknown: 'arsye e panjohur',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'shell-i i hyrjes',
    loginInteractive: 'shell-i i hyrjes me .zshrc/.bashrc',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'PATH-i i hyrjes: joaktiv (Cilësimet → Shell).',
  loginStatusNotPosix: 'PATH-i i hyrjes: nuk përdoret në këtë sistem.',
  loginStatusRunning: (sh: string) => `PATH-i i hyrjes: ${sh} po pyetet ende …`,
  loginStatusOk: (sh: string, mode: string, ms: number, entries: number) =>
    `PATH-i i hyrjes: u lexua nga ${sh} (${mode}) për ${ms} ms, ${entries === 1 ? '1 zë' : `${entries} zëra`}.`,
  loginStatusFailed: (sh: string, mode: string, reason: string, ms: number) =>
    `PATH-i i hyrjes: nuk u lexua nga ${sh} (${mode}): ${reason}, pas ${ms} ms. Komandat përdorin PATH-in e aplikacionit bashkë me vendet standarde.`,
};
