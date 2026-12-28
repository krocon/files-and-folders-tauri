import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

const patterns = counted('mudell protett', 'mudelli protetti');

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Naddaf il-Mac (Mole)',
  checking: 'Qed ifittex Mole…',
  unsupported: 'Mole huwa disponibbli biss fuq macOS.',
  missing: 'Mole mhuwiex installat.',
  installInfo:
    'Mole huwa programm b’xejn li jnaddaf il-Mac (GPL-3.0, minn tw93). Files and Folders jista’ jinstallah b’Homebrew minn homebrew-core. Ma jfornix Mole u ma jaġġornahx – l-aġġornamenti jibqgħu f’idejn Homebrew.',
  noBrew:
    'Homebrew ma nstabx, għalhekk Mole ma jistax jiġi installat minn hawn. L-ewwel installa Homebrew, jew ħaddem dan f’terminal:',
  install: 'Installa b’Homebrew',
  homepage: 'Iftaħ il-paġna tal-proġett',
  copyCommand: 'Ikkopja l-kmand',
  installing: 'Mole qed jiġi installat b’Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} huwa qadim wisq – Files and Folders jeħtieġ 1.53.0 jew aktar ġdid. Aġġornah f’terminal:`
      : 'Dan Mole ma jgħidx il-verżjoni tiegħu – Files and Folders jeħtieġ 1.53.0 jew aktar ġdid. Aġġornah f’terminal:',
  scanning:
    'Pass 1 minn 2 – dehra proviżorja. Mole qed jara x’jista’ jitnaddaf; għadu ma tħassar xejn.',
  stepsLabel: 'Oqsma li għadda minnhom Mole',
  stepDone: 'lest',
  stepRunning: 'għaddej',
  starting: 'Qed jibda…',
  idle: 'Għad m’hemmx dehra proviżorja.',
  makePreview: 'Oħloq dehra proviżorja',
  refresh: 'Aġġorna d-dehra proviżorja',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Qasam',
  colPath: 'Mogħdija',
  colSize: 'Daqs',
  tableLabel: 'X’ineħħi Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Ukoll, mingħajr mogħdija',
  systemSkipped: 'Il-caches tas-sistema ma jintmessux (jeħtieġu sudo).',
  summary: (space: string, items: number) => `Possibbli: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => patterns(n),
  showWhitelist: 'Uri l-whitelist',
  notRecognised:
    'Files and Folders ma għarafx il-format ta’ din id-dehra proviżorja. Dan huwa t-test ta’ Mole stess:',
  adminSession:
    'Mole jista’ jkollu aċċess ta’ amministratur fuq dan il-Mac (sudo mingħajr password). F’dak il-każ inaddaf ukoll il-caches tas-sistema – Files and Folders ma jagħmilx dan. Minflok, ħaddem dan f’terminal:',
  reveal: 'Uri fil-pannell',
  protect: 'Ipproteġi',
  protectHint:
    '“Ipproteġi” iżid il-mogħdija mal-whitelist ta’ Mole. Mole mbagħad jista’ jżomm aktar minn dan l-element biss (il-folders ta’ fuqu).',
  clean: 'Naddaf…',
  close: 'Agħlaq',
  cancel: 'Ikkanċella',
  cleaning: 'Pass 2 minn 2 – Mole qed inaddaf…',
  done: 'Mole spiċċa.',
  cancelledClean: 'Ikkanċellat. Dak li Mole ħassar sa dak il-ħin jibqa’ mħassar.',
  newPreview: 'Dehra proviżorja ġdida',
  retry: 'Erġa’ pprova',
  failed: 'Dan ma ħadimx.',
  confirmTitle: 'Tnaddaf issa?',
  confirmPermanent: 'Mole iħassar b’mod permanenti – mhux fil-landa taż-żibel.',
  confirmTrashCount: (n: number) => `Mole ibattal il-landa taż-żibel (${entries(n)}).`,
  confirmTrashMaybe: 'Mole ibattal il-landa taż-żibel, jekk sa dak il-ħin ma tkunx vojta.',
  confirmDecides:
    'Mole jerġa’ jiddeċiedi meta jaħdem. Jista’ jkun aktar jew inqas milli fid-dehra proviżorja.',
  confirmTools: 'Għal dan, Mole iħaddem ukoll programmi oħra (pereżempju Homebrew, npm).',
  confirmSpace: (space: string) => `Id-dehra proviżorja sabet madwar ${space}.`,
  confirmClean: 'Naddaf',
};
