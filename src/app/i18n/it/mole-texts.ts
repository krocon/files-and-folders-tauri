import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Ripulisci il Mac (Mole)',
  checking: 'Ricerca di Mole…',
  unsupported: 'Mole è disponibile solo su macOS.',
  missing: 'Mole non è installato.',
  installInfo:
    'Mole è un programma gratuito di pulizia per il Mac (GPL-3.0, di tw93). Files and Folders può installarlo con Homebrew da homebrew-core. Non include Mole e non lo aggiorna – gli aggiornamenti restano compito di Homebrew.',
  noBrew:
    'Homebrew non è stato trovato, quindi Mole non può essere installato da qui. Installa prima Homebrew oppure esegui questo in un terminale:',
  install: 'Installa con Homebrew',
  homepage: 'Apri pagina del progetto',
  copyCommand: 'Copia comando',
  installing: 'Installazione di Mole con Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} è troppo vecchio – Files and Folders richiede la versione 1.53.0 o successiva. Aggiornalo in un terminale:`
      : 'Questo Mole non indica la propria versione – Files and Folders richiede la 1.53.0 o successiva. Aggiornalo in un terminale:',
  scanning:
    'Passo 1 di 2 – anteprima. Mole sta cercando cosa si potrebbe ripulire; non viene ancora eliminato nulla.',
  stepsLabel: 'Aree già esaminate da Mole',
  stepDone: 'completata',
  stepRunning: 'in corso',
  starting: 'Avvio…',
  idle: 'Non c’è ancora un’anteprima.',
  makePreview: 'Crea anteprima',
  refresh: 'Aggiorna anteprima',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Area',
  colPath: 'Percorso',
  colSize: 'Dimensione',
  tableLabel: 'Cosa rimuoverebbe Mole',
  trashEntries: (n: number) => (n === 1 ? '(1 elemento)' : `(${n} elementi)`),
  notesTitle: 'Inoltre, senza percorso',
  systemSkipped: 'Le cache di sistema non vengono toccate (richiedono sudo).',
  summary: (space: string, items: number) =>
    `Possibile: ${space} · ${items === 1 ? '1 elemento' : `${items} elementi`}`,
  protectedCount: (n: number) =>
    n === 1 ? '1 criterio di protezione' : `${n} criteri di protezione`,
  showWhitelist: 'Mostra whitelist',
  notRecognised:
    'Files and Folders non ha riconosciuto il formato di questa anteprima. Questo è il testo originale di Mole:',
  adminSession:
    'Mole potrebbe avere accesso da amministratore su questo Mac (sudo senza password). In tal caso ripulirebbe anche le cache di sistema – Files and Folders non lo fa. Esegui invece questo in un terminale:',
  reveal: 'Mostra nel pannello',
  protect: 'Proteggi',
  protectHint:
    '«Proteggi» aggiunge il percorso alla whitelist di Mole. Mole potrebbe allora conservare più di questa singola voce (le cartelle superiori).',
  clean: 'Ripulisci…',
  close: 'Chiudi',
  cancel: 'Annulla',
  cleaning: 'Passo 2 di 2 – Mole sta ripulendo…',
  done: 'Mole ha terminato.',
  cancelledClean: 'Annullato. Ciò che Mole ha eliminato fino a quel momento resta eliminato.',
  newPreview: 'Nuova anteprima',
  retry: 'Riprova',
  failed: 'Operazione non riuscita.',
  confirmTitle: 'Ripulire ora?',
  confirmPermanent: 'Mole elimina definitivamente – non sposta nel Cestino.',
  confirmTrashCount: (n: number) =>
    n === 1 ? 'Mole vuota il Cestino (1 elemento).' : `Mole vuota il Cestino (${n} elementi).`,
  confirmTrashMaybe: 'Mole vuota il Cestino, se a quel punto non è già vuoto.',
  confirmDecides:
    'Mole decide di nuovo durante l’esecuzione. Può essere di più o di meno rispetto all’anteprima.',
  confirmTools: 'A questo scopo Mole esegue anche altri programmi (per esempio Homebrew, npm).',
  confirmSpace: (space: string) => `L’anteprima ha trovato circa ${space}.`,
  confirmClean: 'Ripulisci',
};
