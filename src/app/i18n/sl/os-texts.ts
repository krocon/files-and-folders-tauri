import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const NAMES = counted({
  one: 'ime kopirano',
  two: 'imeni kopirani',
  few: 'imena kopirana',
  other: 'imen kopiranih',
});
const PATHS = counted({
  one: 'pot kopirana',
  two: 'poti kopirani',
  few: 'poti kopirane',
  other: 'poti kopiranih',
});

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Pogoni',
  readingDrives: 'Branje pogonov…',
  noDrives: '(ni najdenih)',
  notReachable: 'ni dosegljiv',
  nothingSelected: 'Nič ni izbrano – označite elemente ali postavite kazalec na enega.',
  noFolder: 'To podokno ne prikazuje mape.',
  noEditTool: 'Orodje »edit« ni konfigurirano (tools.json).',
  copied: (n, what, json) => `${what === 'names' ? NAMES(n) : PATHS(n)}${json ? ' kot JSON' : ''}.`,
  pasteNoFiles: 'V odložišču ni datotek – najprej jih kopirajte v upravitelju datotek.',
  pasteGone: 'Datoteke v odložišču ne obstajajo (več).',
  pasteSameFolder: 'Datoteke v odložišču so že v tej mapi.',
  pasteMissing: (n) =>
    `${counted({
      one: 'element v odložišču ne obstaja in je bil izpuščen',
      two: 'elementa v odložišču ne obstajata in sta bila izpuščena',
      few: 'elementi v odložišču ne obstajajo in so bili izpuščeni',
      other: 'elementov v odložišču ne obstaja in so bili izpuščeni',
    })(n)}.`,
  toolStarted: (label, n) => (n === 1 ? `Zagnano: ${label}.` : `Zagnano: ${label} (${n}-krat).`),
  toolsHeading: 'Orodja',
  toolsPalette: 'Odpri z orodjem',
  configTitle: 'Konfiguracija orodij',
  configIntro:
    'Orodja se konfigurirajo v datoteki JSON (program + seznam argumentov, ograde {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} v posameznem argumentu; nič ne gre prek lupine). Vnosi v stari obliki files-and-folders (cmd, para, $file, $dir) se ob nalaganju pretvorijo.',
  configFile: 'Datoteka',
  configNoFile: '(mapa s konfiguracijo aplikacije ni na voljo)',
  openFile: 'Odpri tools.json',
  reload: 'Znova naloži',
  close: 'Zapri',
  warnings: 'Težave',
  perFile: (limit) => `en zagon na element, največ ${limit}`,
  allFiles: (limit) => `vsi elementi v enem zagonu, največ ${limit}`,
  noFiles: 'elementi niso potrebni',
  reloaded: (n) =>
    `${counted({
      one: 'orodje naloženo',
      two: 'orodji naloženi',
      few: 'orodja naložena',
      other: 'orodij naloženih',
    })(n)}.`,
  freeOf: (free, total) => `${free} prosto od ${total}`,
};
