import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Accesso tramite MCP',
  pairQuestion: (client: string) => `«${client}» vuole lavorare con Files and Folders.`,
  pairWhat:
    'Può vedere le cartelle aperte, le schede e i file selezionati, cercare e confrontare nelle cartelle consentite, controllare la vista e proporre operazioni sui file. Nulla viene copiato, spostato, rinominato o eliminato senza la tua conferma in questa finestra.',
  pairName:
    'Il nome proviene dal programma stesso e non può essere verificato. Rifiuta se non l’hai avviato tu.',
  pairContentOn: 'I contenuti dei file possono essere letti (Impostazioni → MCP).',
  pairContentOff: 'I contenuti dei file non sono leggibili (Impostazioni → MCP).',
  deny: 'Rifiuta',
  once: 'Consenti una volta',
  always: 'Consenti sempre',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} client`,
  indicatorTitle: (clients: string) =>
    `Connessi tramite MCP: ${clients} – fai clic per il registro`,
  logTitle: 'MCP',
  off: 'MCP è disattivato. Nulla è in ascolto. Attivalo in Impostazioni → MCP.',
  listening:
    'MCP è attivo. Possono connettersi solo programmi del tuo account utente su questo computer.',
  notListening: (reason: string) => `MCP è attivo ma non è in ascolto: ${reason}`,
  reasons: {
    unsupported: 'non ancora disponibile su questa piattaforma.',
    in_use: 'un’altra istanza di Files and Folders fornisce già MCP.',
    socket_path_too_long: 'il percorso del socket è troppo lungo per questo sistema.',
    io: 'non è stato possibile creare il socket.',
    not_available: 'la cartella home è sconosciuta.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'motivo sconosciuto.',
  clients: 'Connessi',
  noClients: 'Nessun client connesso.',
  since: (time: string) => `dalle ${time}`,
  calls: (n: number) => (n === 1 ? '1 chiamata' : `${n} chiamate`),
  notPaired: 'non ancora autorizzato',
  disconnect: 'Disconnetti',
  disconnectAll: 'Disconnetti tutti',
  log: 'Chiamate di questa sessione',
  logNote: 'Conservato solo in memoria – senza percorsi, nomi o contenuti.',
  noCalls: 'Ancora nessuna chiamata.',
  colTime: 'Ora',
  colClient: 'Client',
  colTool: 'Strumento',
  colCount: 'Elementi',
  colOutcome: 'Risultato',
  close: 'Chiudi',
  // proposals
  proposalFrom: (client: string) => `Proposta di «${client}».`,
  proposalCheck: 'Controllala prima di confermare – fino ad allora non succede nulla.',
  proposalKeys: 'Conferma con un clic o Ctrl/⌘+Invio; qui Invio da solo non fa nulla.',
  proposalLocked: 'Guarda prima la proposta.',
  changedBy: (client: string) =>
    `«${client}» ha cambiato la selezione o la destinazione tramite MCP.`,
  changedCheck: 'Controlla cosa farebbe questa finestra prima di confermare.',
  viewLocked: 'un client MCP ha appena cambiato la vista – attendi un momento',
  indicatorChanged: (client: string) => `MCP: ${client} ha cambiato la vista`,
  indicatorChangedTitle: (client: string) =>
    `«${client}» ha cambiato selezione, cursore o cartella tramite MCP. Finché non li cambi tu, Copia, Sposta ed Elimina chiedono conferma come per una proposta. Fai clic per il registro.`,
  pairKeys: 'Per consentire serve un clic. Esc rifiuta.',
  allEntries: (n: number) => (n === 1 ? '1 elemento:' : `Tutti i ${n} elementi:`),
  renameList: 'I nomi sono stabiliti dalla proposta; le regole non si applicano.',
  mkdirList: 'I nomi sono stabiliti dalla proposta.',
};
