import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the MCP interface (071). */
export const mcp: PartialTranslation<typeof MCP_EN> = {
  // pairing
  pairTitle: 'Доступ праз MCP',
  pairQuestion: (client: string) => `«${client}» хоча працаваць з Files and Folders.`,
  pairWhat:
    'Праграма зможа бачыць адкрытыя папкі, укладкі і пазначаныя файлы, шукаць і параўноўваць у дазволеных папках, кіраваць выглядам і прапаноўваць аперацыі з файламі. Без вашага пацвярджэння ў гэтым акне нічога не капіюецца, не перамяшчаецца, не перайменоўваецца і не выдаляецца.',
  pairName:
    'Назву паведамляе сама праграма, праверыць яе нельга. Калі вы яе не запускалі, забараніце доступ.',
  pairContentOn: 'Змесціва файлаў можна чытаць («Налады» → «MCP»).',
  pairContentOff: 'Змесціва файлаў чытаць нельга («Налады» → «MCP»).',
  deny: 'Забараніць',
  once: 'Дазволіць адзін раз',
  always: 'Дазваляць заўсёды',
  // indicator and log
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) => `MCP: ${counted('кліент', 'кліенты', 'кліентаў')(n)}`,
  indicatorTitle: (clients: string) =>
    `Падключаны праз MCP: ${clients} – пстрыкніце, каб адкрыць журнал`,
  logTitle: 'MCP',
  off: 'MCP выключаны. Ніхто не праслухоўвае падключэнні. Уключыць: «Налады» → «MCP».',
  listening:
    'MCP уключаны. Падключацца могуць толькі праграмы вашага ўліковага запісу на гэтым камп’ютары.',
  notListening: (reason: string) => `MCP уключаны, але не прымае падключэнняў: ${reason}`,
  reasons: {
    unsupported: 'на гэтай платформе пакуль недаступна.',
    in_use: 'MCP ужо абслугоўвае іншая запушчаная копія Files and Folders.',
    socket_path_too_long: 'шлях да сокета занадта доўгі для гэтай сістэмы.',
    io: 'не ўдалося стварыць сокет.',
    not_available: 'хатняя папка невядомая.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'невядомая прычына.',
  clients: 'Падключаны',
  noClients: 'Ніводзін кліент не падключаны.',
  since: (time: string) => `з ${time}`,
  calls: (n: number) => counted('выклік', 'выклікі', 'выклікаў')(n),
  notPaired: 'яшчэ не дазволена',
  disconnect: 'Адключыць',
  disconnectAll: 'Адключыць усіх',
  log: 'Выклікі гэтага сеанса',
  logNote: 'Захоўваецца толькі ў памяці – без шляхоў, назваў і змесціва.',
  noCalls: 'Выклікаў пакуль няма.',
  colTime: 'Час',
  colClient: 'Кліент',
  colTool: 'Інструмент',
  colCount: 'Элементы',
  colOutcome: 'Вынік',
  close: 'Закрыць',
  // proposals
  proposalFrom: (client: string) => `Прапанова ад «${client}».`,
  proposalCheck:
    'Праверце яе, перш чым пацвердзіць – без вашага пацвярджэння нічога не адбудзецца.',
  proposalKeys: 'Пацвердзіце пстрычкай або Ctrl/⌘+Enter; проста Enter тут нічога не робіць.',
  proposalLocked: 'Спачатку азнаёмцеся з прапановай.',
  changedBy: (client: string) => `«${client}» змяніў праз MCP выбар або прызначэнне.`,
  changedCheck: 'Перш чым пацвердзіць, праверце, што зробіць гэта акно.',
  viewLocked: 'кліент MCP толькі што змяніў выгляд – пачакайце крыху',
  indicatorChanged: (client: string) => `MCP: ${client} змяніў выгляд`,
  indicatorChangedTitle: (client: string) =>
    `«${client}» змяніў праз MCP пазнакі, курсор або папку. Пакуль вы не зменіце іх самі, «Капіяваць», «Перамясціць» і «Выдаліць» будуць пытацца, як пры прапанове. Пстрыкніце, каб адкрыць журнал.`,
  pairKeys: 'Дазволіць можна толькі пстрычкай. Esc забараняе.',
  allEntries: (n: number) =>
    n === 1 ? '1 элемент:' : `Усе ${counted('элемент', 'элементы', 'элементаў')(n)}:`,
  renameList: 'Назвы задае прапанова; правілы не дзейнічаюць.',
  mkdirList: 'Назвы задае прапанова.',
};
