import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MCP_EN } from '../../features/mcp/mcp-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты интерфейса MCP (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Доступ по MCP',
  pairQuestion: (client) => `«${client}» хочет работать с Files and Folders.`,
  pairWhat:
    'Он может видеть открытые папки, вкладки и отмеченные файлы, выполнять поиск и сравнение в разрешённых папках, управлять видом и предлагать операции с файлами. Ничто не будет скопировано, перемещено, переименовано или удалено без вашего подтверждения в этом окне.',
  pairName:
    'Имя передано самой программой и не может быть проверено. Запретите доступ, если вы её не запускали.',
  pairContentOn: 'Чтение содержимого файлов разрешено (Настройки → MCP).',
  pairContentOff: 'Чтение содержимого файлов запрещено (Настройки → MCP).',
  deny: 'Запретить',
  once: 'Разрешить один раз',
  always: 'Всегда разрешать',
  indicator: (client) => `MCP: ${client}`,
  indicatorMany: (n) => `MCP: ${n} ${ruForm(n, 'клиент', 'клиента', 'клиентов')}`,
  indicatorTitle: (clients) => `Подключено по MCP: ${clients} – нажмите, чтобы открыть журнал`,
  logTitle: 'MCP',
  off: 'MCP выключен. Прослушивание не ведётся. Включите его в разделе Настройки → MCP.',
  listening:
    'MCP включён. Подключаться могут только программы вашей учётной записи на этом компьютере.',
  notListening: (reason) => `MCP включён, но не принимает подключения: ${reason}`,
  reasons: {
    unsupported: 'пока недоступно на этой платформе.',
    in_use: 'другой запущенный экземпляр Files and Folders уже обслуживает MCP.',
    socket_path_too_long: 'путь к сокету слишком длинный для этой системы.',
    io: 'не удалось создать сокет.',
    not_available: 'домашняя папка неизвестна.',
  },
  unknownReason: 'неизвестная причина.',
  clients: 'Подключённые',
  noClients: 'Нет подключённых клиентов.',
  since: (time) => `с ${time}`,
  calls: (n) => `${n} ${ruForm(n, 'вызов', 'вызова', 'вызовов')}`,
  notPaired: 'ещё не разрешён',
  disconnect: 'Отключить',
  disconnectAll: 'Отключить всех',
  log: 'Вызовы этой сессии',
  logNote: 'Хранится только в памяти – без путей, имён и содержимого.',
  noCalls: 'Вызовов пока не было.',
  colTime: 'Время',
  colClient: 'Клиент',
  colTool: 'Инструмент',
  colCount: 'Элементы',
  colOutcome: 'Результат',
  close: 'Закрыть',
  proposalFrom: (client) => `Предложение от «${client}».`,
  proposalCheck: 'Проверьте его перед подтверждением – до этого ничего не произойдёт.',
  proposalKeys: 'Подтвердите кликом или Ctrl/⌘+Enter; один только Enter здесь не сработает.',
  proposalLocked: 'Сначала просмотрите предложение.',
  changedBy: (client) => `«${client}» изменил выбор или целевую папку по MCP.`,
  changedCheck: 'Проверьте, что сделает это окно, прежде чем подтвердить.',
  viewLocked: 'клиент MCP только что изменил вид – подождите немного',
  indicatorChanged: (client) => `MCP: ${client} изменил вид`,
  indicatorChangedTitle: (client) =>
    `«${client}» изменил отметки, курсор или папку по MCP. Пока вы сами их не измените, Копирование, Перемещение и Удаление будут запрашивать подтверждение как для предложения. Нажмите для просмотра журнала.`,
  pairKeys: 'Для разрешения требуется клик. Esc отклоняет.',
  allEntries: (n) =>
    n === 1 ? '1 элемент:' : `Все ${n} ${ruForm(n, 'элемент', 'элемента', 'элементов')}:`,
  renameList: 'Имена заданы предложением; правила не применяются.',
  mkdirList: 'Имена заданы предложением.',
};
