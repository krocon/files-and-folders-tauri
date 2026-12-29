import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unitats',
  readingDrives: 'S’estan llegint les unitats…',
  noDrives: '(no se n’ha trobat cap)',
  notReachable: 'no accessible',
  nothingSelected: 'No hi ha res seleccionat: marqueu elements o situeu el cursor en un.',
  noFolder: 'Aquest panell no mostra cap carpeta.',
  noEditTool: 'No hi ha cap eina «edit» configurada (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${
      what === 'names'
        ? n === 1
          ? 'S’ha copiat 1 nom'
          : `S’han copiat ${n} noms`
        : n === 1
          ? 'S’ha copiat 1 camí'
          : `S’han copiat ${n} camins`
    }${json ? ' com a JSON' : ''}.`,
  pasteNoFiles: 'El porta-retalls no conté cap fitxer: copieu-los primer al gestor de fitxers.',
  pasteGone: 'Els fitxers del porta-retalls no existeixen (o ja no).',
  pasteSameFolder: 'Els fitxers del porta-retalls ja són en aquesta carpeta.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 element del porta-retalls no existeix i s’ha omès.'
      : `${n} elements del porta-retalls no existeixen i s’han omès.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `S’ha iniciat ${label}.` : `S’ha iniciat ${label} ${n} vegades.`,
  toolsHeading: 'Eines',
  toolsPalette: 'Obre amb una eina',
  configTitle: 'Configuració de les eines',
  configIntro:
    'Les eines es configuren en un fitxer JSON (programa + llista d’arguments, variables {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} per argument; res no passa per un shell). Les entrades en el format antic de files-and-folders (cmd, para, $file, $dir) es converteixen en carregar-les.',
  configFile: 'Fitxer',
  configNoFile: '(la carpeta de configuració de l’aplicació no està disponible)',
  openFile: 'Obre tools.json',
  reload: 'Recarrega',
  close: 'Tanca',
  warnings: 'Problemes',
  perFile: (limit: number) => `un inici per element, màx. ${limit}`,
  allFiles: (limit: number) => `tots els elements en un sol inici, màx. ${limit}`,
  noFiles: 'no cal cap element',
  reloaded: (n: number) => (n === 1 ? 'S’ha carregat 1 eina.' : `S’han carregat ${n} eines.`),
  freeOf: (free: string, total: string) => `${free} lliures de ${total}`,
};
