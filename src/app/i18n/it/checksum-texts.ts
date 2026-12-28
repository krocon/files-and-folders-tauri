import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Crea checksum – ${n === 1 ? '1 elemento' : `${n} elementi`}`,
  algo: 'Algoritmo',
  output: 'Scrivi',
  outputList: 'Un file di checksum per tutti',
  outputPerFile: 'Un file di checksum accanto a ogni file',
  name: 'Nome del file',
  inFolder: 'In',
  exists: 'Il file esiste – sostituiscilo',
  perFileHelp: 'I file di checksum esistenti vengono conservati.',
  foldersHelp:
    'Le cartelle sono incluse con tutti i file che contengono; i collegamenti vengono saltati.',
  cancel: 'Annulla',
  create: 'Crea',
  close: 'Chiudi',
  noFolder: 'Questo pannello non mostra una cartella',
  nothingSelected: 'Nessun elemento selezionato',
  noFile: 'Il cursore non è su un file',
  noChecksumFile: 'Il cursore non è su un file di checksum (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Checksum di ${n === 1 ? '1 file' : `${n} file`} scritti in ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? '1 file di checksum scritto' : `${n} file di checksum scritti`}` +
    (skipped > 0 ? `, ${skipped} già esistenti conservati` : ''),
  copied: (algo: string, name: string) => `${algo} di ${name} copiato`,
  failed: (reason: string) => `Checksum non riusciti: ${reason}`,
  // verify
  resultTitle: (name: string) => `Checksum di ${name}`,
  resultOk: (n: number) => (n === 1 ? '1 file OK' : `${n} file OK`),
  resultAllOk: (n: number) => (n === 1 ? 'Il file è OK (1 file).' : `Tutti i ${n} file sono OK.`),
  resultProblems: (n: number) => (n === 1 ? '1 problema' : `${n} problemi`),
  moreProblems: (n: number) =>
    n === 1 ? '… e 1 altro (non elencato)' : `… e altri ${n} (non elencati)`,
  colName: 'Nome',
  colStatus: 'Stato',
  status: {
    mismatch: 'modificato',
    missing: 'mancante',
    unreadable: 'non leggibile',
    invalid: 'non è una riga di checksum',
    refused: 'fuori dalla cartella – non letto',
  },
  markChanged: 'Seleziona i file modificati',
  marked: (n: number) => (n === 1 ? '1 file selezionato' : `${n} file selezionati`),
  cancelled: 'La verifica dei checksum è stata annullata',
};
