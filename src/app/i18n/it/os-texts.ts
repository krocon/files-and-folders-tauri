import type { OS_EN } from '../../features/osintegration/os-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Unità',
  readingDrives: 'Lettura delle unità…',
  noDrives: '(nessuna trovata)',
  notReachable: 'non raggiungibile',
  nothingSelected:
    'Nessun elemento selezionato – seleziona degli elementi o posiziona il cursore su uno.',
  noFolder: 'Questo pannello non mostra una cartella.',
  noEditTool: 'Non è configurato alcuno strumento «edit» (tools.json).',
  copied: (n: number, what: 'names' | 'paths', json: boolean) =>
    `${n} ${
      what === 'names'
        ? n === 1
          ? 'nome copiato'
          : 'nomi copiati'
        : n === 1
          ? 'percorso copiato'
          : 'percorsi copiati'
    }${json ? ' come JSON' : ''}.`,
  pasteNoFiles: 'Gli appunti non contengono file – copiali prima nel gestore file.',
  pasteGone: 'I file negli appunti non esistono (più).',
  pasteSameFolder: 'I file negli appunti sono già in questa cartella.',
  pasteMissing: (n: number) =>
    n === 1
      ? '1 elemento negli appunti non esiste ed è stato tralasciato.'
      : `${n} elementi negli appunti non esistono e sono stati tralasciati.`,
  toolStarted: (label: string, n: number) =>
    n === 1 ? `${label} avviato.` : `${label} avviato ${n} volte.`,
  toolsHeading: 'Strumenti',
  toolsPalette: 'Apri con strumento',
  configTitle: 'Configurazione strumenti',
  configIntro:
    'Gli strumenti si configurano in un file JSON (programma + elenco di argomenti, segnaposto {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} per argomento; nulla passa per una shell). Le voci nel vecchio formato di files-and-folders (cmd, para, $file, $dir) vengono convertite al caricamento.',
  configFile: 'File',
  configNoFile: '(cartella di configurazione dell’app non disponibile)',
  openFile: 'Apri tools.json',
  reload: 'Ricarica',
  close: 'Chiudi',
  warnings: 'Problemi',
  perFile: (limit: number) => `un avvio per elemento, max. ${limit}`,
  allFiles: (limit: number) => `tutti gli elementi in un solo avvio, max. ${limit}`,
  noFiles: 'nessun elemento necessario',
  reloaded: (n: number) => `${n} ${n === 1 ? 'strumento caricato' : 'strumenti caricati'}.`,
  freeOf: (free: string, total: string) => `${free} liberi su ${total}`,
};
