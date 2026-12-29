import type { SHELL_EN } from '../../features/shell/shell-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const shell: PartialTranslation<typeof SHELL_EN> = {
  region: 'Shell',
  input: 'Shell-parancs',
  placeholder: 'Írjon be egy shell-parancsot',
  placeholderArchive: 'Archívumon belül nem érhető el',
  placeholderNoFolder: 'Ez a panel nem mutat mappát',
  placeholderDisabled: 'A shell sáv ki van kapcsolva a beállításokban',
  suggestions: 'Parancsok az előzményekből',
  output: 'Shell kimenete',
  stop: 'Leállítás',
  stopTitle: 'A parancs leállítása (Esc)',
  copy: 'Másolás',
  copyTitle: 'A kimenet másolása',
  clear: 'Ürítés',
  clearTitle: 'A kimenet ürítése',
  collapse: 'Kimenet elrejtése',
  expand: 'Kimenet megjelenítése',
  resize: 'A shell kimenetének magassága',
  running: 'fut…',
  interactiveHint:
    'Az interaktív programokhoz (vim, ssh, top) terminál kell: Terminál megnyitása itt.',
  trimmed: '… a régebbi sorok eltávolítva',
  dropped: (kb: number) => `… ${kb} KB kimenet kihagyva`,
  exitCode: (code: number) => `Kilépési kód: ${code}`,
  signal: (sig: number) => `Leállt, jelzés: ${sig}`,
  cancelled: 'Megszakítva',
  stillRunning: 'Még fut egy parancs – az Esc megszakítja.',
  finished: (code: number | null) =>
    code === 0 || code === null
      ? 'A parancs befejeződött.'
      : `A parancs befejeződött, kilépési kód: ${code}.`,
  copied: 'Kimenet másolva.',
  loginEnvUnavailable: (reason: string) =>
    `A bejelentkezési shell PATH változóját nem sikerült beolvasni (${reason}); az alkalmazás PATH változója és a szokásos helyek érvényesek. Beállítások → Shell.`,
  loginEnvReasons: {
    timeout: '10 mp alatt nem érkezett válasz',
    noEof: 'a shell leállt, de egy általa indított program nyitva tartja a kimenetet',
    exitStatus: 'a shell hibával állt le, mielőtt kiírta volna a környezetét',
    incomplete: 'a shell leállt, mielőtt kiírta volna a környezetét',
    noPath: 'a környezetében nincs PATH',
    spawn: 'a shellt nem sikerült elindítani',
    tooLarge: 'túl sok kimenet',
    notPosix: 'nem POSIX shell',
    unknown: 'ismeretlen ok',
  } as Readonly<Record<string, string>>,
  loginModes: {
    login: 'bejelentkezési shell',
    loginInteractive: 'bejelentkezési shell .zshrc/.bashrc fájllal',
  } as Readonly<Record<string, string>>,
  loginStatusOff: 'Bejelentkezési PATH: ki (Beállítások → Shell).',
  loginStatusNotPosix: 'Bejelentkezési PATH: ezen a rendszeren nem használatos.',
  loginStatusRunning: (shell: string) => `Bejelentkezési PATH: lekérdezés folyamatban: ${shell} …`,
  loginStatusOk: (shell: string, mode: string, ms: number, entries: number) =>
    `Bejelentkezési PATH: beolvasva innen: ${shell} (${mode}), ${ms} ms, ${entries} bejegyzés.`,
  loginStatusFailed: (shell: string, mode: string, reason: string, ms: number) =>
    `Bejelentkezési PATH: nem sikerült beolvasni innen: ${shell} (${mode}): ${reason}, ${ms} ms után. A parancsok az alkalmazás PATH változóját és a szokásos helyeket használják.`,
};
