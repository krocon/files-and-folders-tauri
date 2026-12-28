import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Neteja el Mac (Mole)',
  checking: 'S’està cercant Mole…',
  unsupported: 'Mole només està disponible per al macOS.',
  missing: 'Mole no està instal·lat.',
  installInfo:
    'Mole és un netejador lliure per al Mac (GPL-3.0, de tw93). Files and Folders el pot instal·lar amb Homebrew des de homebrew-core. No inclou Mole ni l’actualitza: les actualitzacions són cosa de Homebrew.',
  noBrew:
    'No s’ha trobat Homebrew i per això Mole no es pot instal·lar des d’aquí. Instal·leu primer Homebrew o executeu això en un terminal:',
  install: 'Instal·la amb Homebrew',
  homepage: 'Obre la pàgina del projecte',
  copyCommand: 'Copia l’ordre',
  installing: 'S’està instal·lant Mole amb Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} és massa antic: Files and Folders necessita la versió 1.53.0 o posterior. Actualitzeu-lo en un terminal:`
      : 'Aquest Mole no indica la seva versió: Files and Folders necessita la 1.53.0 o posterior. Actualitzeu-lo en un terminal:',
  scanning:
    'Pas 1 de 2 – previsualització. Mole mira què es podria netejar; encara no se suprimeix res.',
  stepsLabel: 'Àrees que Mole ja ha recorregut',
  stepDone: 'fet',
  stepRunning: 'en curs',
  starting: 'S’està iniciant…',
  idle: 'Encara no hi ha cap previsualització.',
  makePreview: 'Crea la previsualització',
  refresh: 'Actualitza la previsualització',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Àrea',
  colPath: 'Camí',
  colSize: 'Mida',
  tableLabel: 'Què suprimiria Mole',
  trashEntries: (n: number) => (n === 1 ? '(1 element)' : `(${n} elements)`),
  notesTitle: 'A més, sense camí',
  systemSkipped: 'Les memòries cau del sistema no es toquen (necessiten sudo).',
  summary: (space: string, items: number) =>
    `Possible: ${space} · ${items === 1 ? '1 element' : `${items} elements`}`,
  protectedCount: (n: number) => (n === 1 ? '1 patró protegit' : `${n} patrons protegits`),
  showWhitelist: 'Mostra la llista de protecció',
  notRecognised:
    'Files and Folders no ha reconegut el format d’aquesta previsualització. Aquest és el text original de Mole:',
  adminSession:
    'És possible que Mole tingui accés d’administrador en aquest Mac (sudo sense contrasenya). Llavors també netejaria les memòries cau del sistema, i Files and Folders no fa això. En lloc d’això, executeu en un terminal:',
  reveal: 'Mostra al panell',
  protect: 'Protegeix',
  protectHint:
    '«Protegeix» afegeix el camí a la llista de protecció de Mole. Llavors Mole pot conservar més que aquest únic element (les carpetes de més amunt).',
  clean: 'Neteja…',
  close: 'Tanca',
  cancel: 'Cancel·la',
  cleaning: 'Pas 2 de 2 – Mole està fent la neteja…',
  done: 'Mole ha acabat.',
  cancelledClean: 'S’ha cancel·lat. El que Mole havia suprimit fins llavors continua suprimit.',
  newPreview: 'Previsualització nova',
  retry: 'Torna-ho a provar',
  failed: 'No ha funcionat.',
  confirmTitle: 'Voleu fer la neteja ara?',
  confirmPermanent: 'Mole suprimeix definitivament, no a la paperera.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole buida la paperera (1 element).' : `Mole buida la paperera (${n} elements).`,
  confirmTrashMaybe: 'Mole buida la paperera, si llavors no és buida.',
  confirmDecides:
    'Mole torna a decidir quan s’executa. Pot ser més o menys que a la previsualització.',
  confirmTools: 'Per a fer-ho, Mole també executa altres programes (per exemple, Homebrew o npm).',
  confirmSpace: (space: string) => `La previsualització ha trobat uns ${space}.`,
  confirmClean: 'Neteja',
};
