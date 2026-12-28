import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Достъп през MCP',
  pairQuestion: (client: string) => `„${client}“ иска да работи с Files and Folders.`,
  pairWhat:
    'Ще може да вижда отворените папки, разделите и маркираните файлове, да търси и сравнява в разрешените папки, да управлява изгледа и да предлага операции с файлове. Нищо не се копира, премества, преименува или изтрива без вашето потвърждение в този прозорец.',
  pairName:
    'Името идва от самата програма и не може да се провери. Забранете, ако не сте я стартирали вие.',
  pairContentOn: 'Съдържанието на файловете може да се чете (Настройки → MCP).',
  pairContentOff: 'Съдържанието на файловете не може да се чете (Настройки → MCP).',
  deny: 'Забраняване',
  once: 'Разрешаване веднъж',
  always: 'Разрешаване винаги',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${n} ${form(n, { one: 'клиент', other: 'клиента' })}`,
  indicatorTitle: (clients: string) => `Свързани през MCP: ${clients} – щракнете за дневника`,
  logTitle: 'MCP',
  off: 'MCP е изключен. Нищо не слуша. Включва се от Настройки → MCP.',
  listening:
    'MCP е включен. Могат да се свързват само програми от вашия потребителски акаунт на този компютър.',
  notListening: (reason: string) => `MCP е включен, но не слуша: ${reason}`,
  reasons: {
    unsupported: 'още не е наличен на тази платформа.',
    in_use: 'друго работещо копие на Files and Folders вече обслужва MCP.',
    socket_path_too_long: 'пътят до сокета е твърде дълъг за тази система.',
    io: 'сокетът не можа да се създаде.',
    not_available: 'домашната папка е неизвестна.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'неизвестна причина.',
  clients: 'Свързани',
  noClients: 'Няма свързан клиент.',
  since: (time: string) => `от ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'извикване', other: 'извиквания' })}`,
  notPaired: 'още не е разрешен',
  disconnect: 'Прекъсване',
  disconnectAll: 'Прекъсване на всички',
  log: 'Извиквания в тази сесия',
  logNote: 'Пазят се само в паметта – без пътища, имена и съдържание.',
  noCalls: 'Още няма извиквания.',
  colTime: 'Час',
  colClient: 'Клиент',
  colTool: 'Инструмент',
  colCount: 'Елементи',
  colOutcome: 'Резултат',
  close: 'Затваряне',
  // proposals
  proposalFrom: (client: string) => `Предложение от „${client}“.`,
  proposalCheck: 'Проверете го, преди да потвърдите – дотогава нищо не се случва.',
  proposalKeys: 'Потвърдете с щракване или Ctrl/⌘+Enter; само Enter тук не прави нищо.',
  proposalLocked: 'Първо разгледайте предложението.',
  changedBy: (client: string) => `„${client}“ промени избора или целта през MCP.`,
  changedCheck: 'Проверете какво би направил този диалог, преди да потвърдите.',
  viewLocked: 'клиент на MCP току-що промени изгледа – изчакайте малко',
  indicatorChanged: (client: string) => `MCP: ${client} промени изгледа`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ промени маркирането, курсора или папката през MCP. Докато не ги промените сами, копирането, преместването и изтриването питат като при предложение. Щракнете за дневника.`,
  pairKeys: 'За разрешаване е нужно щракване. Esc забранява.',
  allEntries: (n: number) => (n === 1 ? '1 елемент:' : `Всички ${n} елемента:`),
  renameList: 'Имената са зададени от предложението; правилата не важат.',
  mkdirList: 'Имената са зададени от предложението.',
};
