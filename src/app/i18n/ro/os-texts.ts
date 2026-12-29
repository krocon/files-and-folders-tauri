import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unități',
  readingDrives: 'Se citesc unitățile…',
  noDrives: '(nu s-a găsit niciuna)',
  notReachable: 'inaccesibilă',
  nothingSelected: 'Nimic selectat – selectați elemente sau puneți cursorul pe unul.',
  noFolder: 'Acest panou nu afișează niciun dosar.',
  noEditTool: 'Nu este configurat niciun instrument „edit” (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${what === 'names' ? counted('nume copiat', 'nume copiate')(n) : counted('cale copiată', 'căi copiate')(n)}${json ? ' ca JSON' : ''}.`,
  pasteNoFiles: 'Clipboardul nu conține fișiere – copiați-le mai întâi în managerul de fișiere.',
  pasteGone: 'Fișierele din clipboard nu (mai) există.',
  pasteSameFolder: 'Fișierele din clipboard sunt deja în acest dosar.',
  pasteMissing: (n: number) =>
    `${counted('element din clipboard nu există și a fost omis', 'elemente din clipboard nu există și au fost omise')(n)}.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} a pornit.` : `${label} a pornit de ${counted('ori', 'ori')(n)}.`,
  toolsHeading: 'Instrumente',
  toolsPalette: 'Deschide cu un instrument',
  configTitle: 'Configurarea instrumentelor',
  configIntro:
    'Instrumentele se configurează într-un fișier JSON (program + listă de argumente, cu substituenții {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} pentru fiecare argument; nimic nu trece printr-un shell). Intrările în formatul vechi files-and-folders (cmd, para, $file, $dir) sunt convertite la încărcare.',
  configFile: 'Fișier',
  configNoFile: '(dosarul de configurare al aplicației nu este disponibil)',
  openFile: 'Deschide tools.json',
  reload: 'Reîncarcă',
  close: 'Închide',
  warnings: 'Probleme',
  perFile: (limit: number) => `câte o pornire pentru fiecare element, max. ${limit}`,
  allFiles: (limit: number) => `toate elementele la o singură pornire, max. ${limit}`,
  noFiles: 'nu are nevoie de elemente',
  reloaded: (n: number) => `${counted('instrument încărcat', 'instrumente încărcate')(n)}.`,
  freeOf: (free: string, total: string) => `${free} liberi din ${total}`,
};
