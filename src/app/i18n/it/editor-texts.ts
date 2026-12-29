import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Testo del file',
  opening: 'Apertura dell’editor …',
  retry: 'Riprova',
  save: 'Salva',
  saving: 'Salvataggio …',
  readOnly: 'Sola lettura',
  lossy: (encoding: string) =>
    `Alcuni byte di questo file non hanno significato in ${encoding}. Salvando andrebbero persi, quindi il file è in sola lettura – scegli la codifica con cui è stato scritto.`,
  changed: 'Un altro programma ha modificato questo file.',
  gone: 'Questo file non esiste più.',
  reload: 'Ricarica',
  keepMine: 'Mantieni il mio testo',
  dismiss: 'Nascondi messaggio',
  saveAsUtf8: 'Salva come UTF-8',
  position: (line: number, column: number) => `Riga ${line}, Col ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 selezionato' : `${chars} selezionati`),
  encoding: (name: string) => `Codifica: ${name}`,
  readAs: 'Rileggi come',
  saveAs: 'Salva come',
  lineEnding: 'Fine riga',
  mixed: (kind: string) => `${kind} (misto)`,
  wrap: 'A capo automatico',
  closeTitle: 'Salvare le modifiche?',
  closeMessage: (name: string) => `«${name}» contiene modifiche non salvate.`,
  dontSave: 'Non salvare',
  keepEditing: 'Continua a modificare',
  conflictTitle: 'Il file è cambiato',
  conflictMessage: (name: string) =>
    `Un altro programma ha modificato o eliminato «${name}» dopo che lo hai aperto. Sovrascrivendo, la sua versione viene sostituita dalla tua; ricaricando, le tue modifiche vanno perse.`,
  overwrite: 'Sovrascrivi',
  reloadTitle: 'Scartare le modifiche?',
  reloadMessage: (name: string) => `Rileggendo «${name}» le modifiche non salvate vanno perse.`,
};
