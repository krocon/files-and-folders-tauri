import type { MCP_EN } from '../../features/mcp/mcp-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const mcp: PartialTranslation<typeof MCP_EN> = {
  pairTitle: 'Приступ преко протокола MCP',
  pairQuestion: (client: string) => `„${client}“ жели да ради са програмом Files and Folders.`,
  pairWhat:
    'Може да види отворене фасцикле, картице и означене датотеке, да претражује и упоређује у дозвољеним фасциклама, да управља приказом и да предлаже радње са датотекама. Ништа се не копира, не премешта, не преименује и не брише без ваше потврде у овом прозору.',
  pairName:
    'Име потиче од самог програма и не може да се провери. Одбијте ако га нисте ви покренули.',
  pairContentOn: 'Садржај датотека сме да се чита (Подешавања → MCP).',
  pairContentOff: 'Садржај датотека не може да се чита (Подешавања → MCP).',
  deny: 'Одбиј',
  once: 'Дозволи једном',
  always: 'Увек дозволи',
  indicator: (client: string) => `MCP: ${client}`,
  indicatorMany: (n: number) =>
    `MCP: ${n} ${form(n, { one: 'клијент', few: 'клијента', other: 'клијената' })}`,
  indicatorTitle: (clients: string) =>
    `Повезано преко протокола MCP: ${clients} – кликните за дневник`,
  logTitle: 'MCP',
  off: 'MCP је искључен. Ништа не ослушкује. Укључите га под Подешавања → MCP.',
  listening:
    'MCP је укључен. Могу да се повежу само програми вашег корисничког налога на овом рачунару.',
  notListening: (reason: string) => `MCP је укључен, али не ослушкује: ${reason}`,
  reasons: {
    unsupported: 'још није доступно на овој платформи.',
    in_use: 'други покренути Files and Folders већ опслужује MCP.',
    socket_path_too_long: 'путања сокета је предугачка за овај систем.',
    io: 'сокет није било могуће направити.',
    not_available: 'лична фасцикла није позната.',
  } as Readonly<Record<string, string>>,
  unknownReason: 'непознат разлог.',
  clients: 'Повезано',
  noClients: 'Ниједан клијент није повезан.',
  since: (time: string) => `од ${time}`,
  calls: (n: number) => `${n} ${form(n, { one: 'позив', few: 'позива', other: 'позива' })}`,
  notPaired: 'још није дозвољено',
  disconnect: 'Прекини везу',
  disconnectAll: 'Прекини све везе',
  log: 'Позиви у овој сесији',
  logNote: 'Чува се само у меморији – без путања, имена и садржаја.',
  noCalls: 'Још нема позива.',
  colTime: 'Време',
  colClient: 'Клијент',
  colTool: 'Алатка',
  colCount: 'Ставке',
  colOutcome: 'Резултат',
  close: 'Затвори',
  proposalFrom: (client: string) => `Предлог клијента „${client}“.`,
  proposalCheck: 'Проверите га пре него што потврдите – до тада се ништа не дешава.',
  proposalKeys: 'Потврдите кликом или са Ctrl/⌘+Enter; сам Enter овде не ради ништа.',
  proposalLocked: 'Најпре погледајте предлог.',
  changedBy: (client: string) => `„${client}“ је преко протокола MCP променио избор или одредиште.`,
  changedCheck: 'Проверите шта би овај дијалог урадио пре него што потврдите.',
  viewLocked: 'MCP клијент је управо променио приказ – сачекајте тренутак',
  indicatorChanged: (client: string) => `MCP: ${client} је променио приказ`,
  indicatorChangedTitle: (client: string) =>
    `„${client}“ је преко протокола MCP променио ознаке, курсор или фасциклу. Док их сами не промените, „Копирај“, „Премести“ и „Избриши“ питају као за предлог. Кликните за дневник.`,
  pairKeys: 'За дозволу је потребан клик. Esc одбија.',
  allEntries: (n: number) => (n === 1 ? '1 ставка:' : `Све ставке, укупно ${entries(n)}:`),
  renameList: 'Имена задаје предлог; правила се не примењују.',
  mkdirList: 'Имена задаје предлог.',
};
