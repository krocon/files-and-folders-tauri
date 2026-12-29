import type { DISK_ACCESS_EN } from '../../features/diskaccess/disk-access-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diskAccess: PartialTranslation<typeof DISK_ACCESS_EN> = {
  title: 'Accesso completo al disco',
  checking: 'Verifica in corso…',
  granted:
    'L’accesso completo al disco è attivo. macOS non chiede più conferma per le singole cartelle.',
  denied:
    'macOS chiede conferma separatamente per ogni posizione protetta – Documenti, Scrivania, Download, unità esterne e di rete. Queste richieste non si possono riunire in una sola. Con l’accesso completo al disco cessano.',
  unknown: 'Non è stato possibile stabilire se l’accesso completo al disco è attivo.',
  notNeeded: 'Solo macOS ha questa autorizzazione. Su questo sistema non c’è nulla da fare.',
  howTo: 'Come attivarlo',
  step1: 'Apri Impostazioni di Sistema → Privacy e sicurezza → Accesso completo al disco.',
  step2:
    'Attiva «Files and Folders». Se non è nell’elenco, aggiungilo con «+» da Applicazioni (o dalla cartella da cui l’hai avviato).',
  step3: 'Riavvia Files and Folders – macOS propone «Esci e riapri».',
  unsigned:
    'macOS lega l’autorizzazione alla firma dell’app. Se l’interruttore si disattiva dopo un aggiornamento (per esempio da una vecchia versione non firmata), rimuovi la vecchia voce con «−», aggiungi di nuovo l’app attuale con «+» e assicurati che in Applicazioni non resti una copia obsoleta.',
  openFailed: 'Impossibile aprire Impostazioni di Sistema.',
  openSettings: 'Apri Impostazioni di Sistema',
  recheck: 'Verifica di nuovo',
  close: 'Chiudi',
  hint: 'macOS chiede conferma separatamente per ogni cartella. Con l’accesso completo al disco queste richieste cessano.',
  details: 'Dettagli…',
  dismiss: 'Non mostrare più',
};
