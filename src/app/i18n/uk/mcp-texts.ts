import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Доступ через MCP',
  pairQuestion: (client: string) => `«${client}» хоче працювати з Files and Folders.`,
  pairWhat:
    'Він може бачити відкриті папки, вкладки й позначені файли, шукати та порівнювати в дозволених папках, керувати виглядом і пропонувати операції з файлами. Нічого не буде скопійовано, переміщено, перейменовано чи видалено без вашого підтвердження в цьому вікні.',
  pairName:
    'Цю назву повідомляє сама програма, перевірити її неможливо. Якщо ви її не запускали, забороніть доступ.',
  pairContentOn: 'Читати вміст файлів дозволено («Налаштування» → «MCP»).',
  pairContentOff: 'Читати вміст файлів не дозволено («Налаштування» → «MCP»).',
  deny: 'Заборонити',
  once: 'Дозволити один раз',
  always: 'Дозволяти завжди',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${counted('клієнт', 'клієнти', 'клієнтів')(n)}`,
  indicatorTitle: (clients: string) =>
    `Підключено через MCP: ${clients} – клацніть, щоб побачити журнал`,
  logTitle: 'MCP',
  off: 'MCP вимкнено. Ніщо не очікує підключень. Увімкнути: «Налаштування» → «MCP».',
  listening:
    'MCP увімкнено. Підключатися можуть лише програми вашого облікового запису на цьому комп’ютері.',
  notListening: (reason: string) => `MCP увімкнено, але підключення не приймаються: ${reason}`,
  reasons: {
    unsupported: 'на цій платформі ще недоступно.',
    in_use: 'MCP уже обслуговує інший запущений Files and Folders.',
    socket_path_too_long: 'шлях до сокета задовгий для цієї системи.',
    io: 'не вдалося створити сокет.',
    not_available: 'домашня папка невідома.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'невідома причина.',
  clients: 'Підключено',
  noClients: 'Жодного клієнта не підключено.',
  since: (time: string) => `з ${time}`,
  calls: (n: number) => counted('виклик', 'виклики', 'викликів')(n),
  notPaired: 'ще не дозволено',
  disconnect: 'Від’єднати',
  disconnectAll: 'Від’єднати всіх',
  log: 'Виклики цього сеансу',
  logNote: 'Зберігається лише в пам’яті – без шляхів, назв і вмісту.',
  noCalls: 'Викликів ще не було.',
  colTime: 'Час',
  colClient: 'Клієнт',
  colTool: 'Інструмент',
  colCount: 'Елементи',
  colOutcome: 'Результат',
  close: 'Закрити',
  // proposals
  proposalFrom: (client: string) => `Пропозиція від «${client}».`,
  proposalCheck: 'Перевірте її перед підтвердженням – доти нічого не станеться.',
  proposalKeys: 'Підтвердьте клацанням або Ctrl/⌘+Enter; сам Enter тут нічого не робить.',
  proposalLocked: 'Спершу перегляньте пропозицію.',
  changedBy: (client: string) => `«${client}» змінив позначення або призначення через MCP.`,
  changedCheck: 'Перш ніж підтвердити, перевірте, що зробить це діалогове вікно.',
  viewLocked: 'клієнт MCP щойно змінив вигляд – зачекайте мить',
  indicatorChanged: (client: string) => `MCP: ${client} змінив вигляд`,
  indicatorChangedTitle: (client: string) =>
    `«${client}» змінив позначки, курсор або папку через MCP. Доки ви самі їх не зміните, «Копіювати», «Перемістити» та «Видалити» запитуватимуть, як для пропозиції. Клацніть, щоб побачити журнал.`,
  pairKeys: 'Щоб дозволити, потрібно клацнути. Esc забороняє.',
  allEntries: (n: number) => (n === 1 ? '1 елемент:' : `Усі ${entries(n)}:`),
  renameList: 'Назви задано пропозицією; правила не застосовуються.',
  mkdirList: 'Назви задано пропозицією.',
};
