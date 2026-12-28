import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Temi',
  followSystem: 'Segui il sistema',
  lightScheme: 'Sistema chiaro',
  darkScheme: 'Sistema scuro',
  schemes: 'Temi',
  builtIn: 'integrato',
  name: 'Nome',
  dark: 'Tema scuro',
  more: 'Altro (sconosciuto a questa versione)',
  pickColor: (label: string) => `${label}: scegli un colore`,
  valueOf: (label: string) => `${label}: valore`,
  invalidValue: 'Valore non valido – non viene applicato.',
  contrastOk: 'Tutte le verifiche del contrasto sono superate (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 problema di contrasto (WCAG AA):' : `${n} problemi di contrasto (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: colore non determinabile`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Contrasto basso – vedi l’elenco in alto',
  save: 'Salva',
  saveAs: 'Salva come nuovo',
  delete: 'Elimina',
  reset: 'Ripristina',
  import: 'Importa',
  export: 'Esporta',
  exportLegacy: 'Esporta (vecchio formato)',
  close: 'Chiudi',
  importHelp:
    'Importa legge il file sotto il cursore (anche vecchi temi *.json); Esporta scrive nella cartella del pannello attivo.',
  unsavedFirst: 'Prima salva o ripristina le tue modifiche.',
  builtInReadOnly: 'I temi integrati sono in sola lettura – usa «Salva come nuovo».',
  saved: (name: string) => `«${name}» salvato.`,
  deleted: (name: string) => `«${name}» eliminato.`,
  noFile: 'Posiziona il cursore su un file di tema (*.json) per importarlo.',
  noFolder: 'Il pannello attivo non mostra una cartella in cui esportare.',
  imported: (name: string, unknown: number, dropped: number) =>
    `«${name}» importato.` +
    (unknown
      ? unknown === 1
        ? ' 1 variabile è sconosciuta a questa versione ed è stata conservata.'
        : ` ${unknown} variabili sono sconosciute a questa versione e sono state conservate.`
      : '') +
    (dropped
      ? dropped === 1
        ? ' 1 valore è stato rifiutato.'
        : ` ${dropped} valori sono stati rifiutati.`
      : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 colore è stato leggermente adattato' : `${n} colori sono stati leggermente adattati`} per il contrasto (WCAG AA).`,
  notSelected: (n: number) =>
    `Non è stato scelto: ${n === 1 ? '1 problema di contrasto' : `${n} problemi di contrasto`} – correggi i valori e salva (Salva lo sceglie anche).`,
  noPicker: 'Trasparente – digita un colore per sostituirlo',
  exported: (path: string) => `Esportato in ${path}`,
  menuLabel: 'Tema',
  menuEdit: 'Modifica temi…',
  menuEditLive: 'Modifica in tempo reale…',
  menuFollow: 'Segui il sistema',
  paletteEntry: (name: string) => `Tema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Tema',
  pickerOpen: 'Tema…',
  pickerFilter: 'Filtro',
  pickerFilterPlaceholder: 'Nome, chiaro, scuro …',
  pickerList: 'Temi',
  pickerHint: 'I tasti freccia provano un tema, Invio lo mantiene, Esc torna indietro.',
  pickerCountOf: (n: number, total: number) => `${n} di ${total} temi`,
  pickerClear: 'Cancella il filtro',
  pickerNone: 'Nessun tema corrisponde al filtro.',
  groupOwn: 'Temi personali',
  groupBuiltIn: 'Integrati',
  groupClassic: 'Design della vecchia versione',
  wordLight: 'chiaro',
  wordDark: 'scuro',
  ok: 'OK',
  cancel: 'Annulla',
};
