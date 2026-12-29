import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MCP_EN } from '../../features/mcp/mcp-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty interfejsu MCP (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Dostęp przez MCP',
  pairQuestion: (client) => `„${client}” chce współpracować z Files and Folders.`,
  pairWhat:
    'Może widzieć otwarte foldery, karty i zaznaczone pliki, wyszukiwać i porównywać w dozwolonych folderach, sterować widokiem oraz proponować operacje na plikach. Nic nie zostanie skopiowane, przeniesione, zmienione ani usunięte bez Twojego potwierdzenia w tym oknie.',
  pairName:
    'Nazwa pochodzi z samego programu i nie można jej zweryfikować. Odmów, jeśli go nie uruchamiałeś.',
  pairContentOn: 'Zawartość plików może być odczytywana (Ustawienia → MCP).',
  pairContentOff: 'Zawartość plików nie może być odczytywana (Ustawienia → MCP).',
  deny: 'Odmów',
  once: 'Zezwól raz',
  always: 'Zawsze zezwalaj',
  indicator: (client) => `MCP: ${client}`,
  indicatorMany: (n) => `MCP: ${n} ${Math.abs(n) === 1 ? 'klient' : 'klientów'}`,
  indicatorTitle: (clients) => `Połączono przez MCP: ${clients} – kliknij, aby otworzyć dziennik`,
  logTitle: 'MCP',
  off: 'MCP jest wyłączony. Nic nie nasłuchuje. Włącz go w Ustawienia → MCP.',
  listening:
    'MCP jest włączony. Łączyć mogą się wyłącznie programy z Twojego konta użytkownika na tym komputerze.',
  notListening: (reason) => `MCP jest włączony, ale nie nasłuchuje: ${reason}`,
  reasons: {
    unsupported: 'nie jest jeszcze dostępny na tej platformie.',
    in_use: 'inna uruchomiona instancja Files and Folders już obsługuje MCP.',
    socket_path_too_long: 'ścieżka gniazda jest zbyt długa dla tego systemu.',
    io: 'nie udało się utworzyć gniazda.',
    not_available: 'folder domowy jest nieznany.',
  },
  unknownReason: 'nieznany powód.',
  clients: 'Połączeni',
  noClients: 'Żaden klient nie jest połączony.',
  since: (time) => `od ${time}`,
  calls: (n) => `${n} ${plForm(n, 'wywołanie', 'wywołania', 'wywołań')}`,
  notPaired: 'jeszcze nie zezwolono',
  disconnect: 'Rozłącz',
  disconnectAll: 'Rozłącz wszystkich',
  log: 'Wywołania w tej sesji',
  logNote: 'Przechowywane wyłącznie w pamięci – bez ścieżek, nazw ani zawartości.',
  noCalls: 'Brak wywołań.',
  colTime: 'Czas',
  colClient: 'Klient',
  colTool: 'Narzędzie',
  colCount: 'Wpisy',
  colOutcome: 'Wynik',
  close: 'Zamknij',
  proposalFrom: (client) => `Propozycja od „${client}”.`,
  proposalCheck: 'Sprawdź ją przed potwierdzeniem – nic się nie stanie, dopóki nie zatwierdzisz.',
  proposalKeys: 'Potwierdź kliknięciem lub Ctrl/⌘+Enter; sam Enter nic tu nie robi.',
  proposalLocked: 'Najpierw przejrzyj propozycję.',
  changedBy: (client) => `„${client}” zmienił zaznaczenie lub cel przez MCP.`,
  changedCheck: 'Sprawdź, co zrobi to okno dialogowe, zanim potwierdzisz.',
  viewLocked: 'klient MCP właśnie zmienił widok – poczekaj chwilę',
  indicatorChanged: (client) => `MCP: ${client} zmienił widok`,
  indicatorChangedTitle: (client) =>
    `„${client}” zmienił zaznaczenie, kursor lub folder przez MCP. Dopóki nie zmienisz ich samodzielnie, Kopiuj, Przenieś i Usuń pytają jak przy propozycji. Kliknij, aby otworzyć dziennik.`,
  pairKeys: 'Zezwolenie wymaga kliknięcia. Esc odmawia.',
  allEntries: (n) => (n === 1 ? '1 wpis:' : `Wszystkie wpisy (${n}):`),
  renameList: 'Nazwy pochodzą z propozycji; reguły nie mają zastosowania.',
  mkdirList: 'Nazwy pochodzą z propozycji.',
};
