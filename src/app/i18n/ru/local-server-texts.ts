import { PartialTranslation } from '../../core/i18n/i18n';
import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Локальный веб-сервер',
  openInBrowser: 'Открыть в браузере',
  copyUrl: 'Копировать URL',
  openFolder: 'Открыть папку',
  stopServer: 'Остановить сервер',
  stopAll: 'Остановить все серверы',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) => `Серверы: ${count}`,
  chipTitleOne: (name, url, dir) => `Локальный веб-сервер: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `Активных локальных веб-серверов: ${count}`,
  stopQuickTitle: (name, port) => `Остановить локальный веб-сервер (${name} :${port})`,
  openRunning: (port) => `Открыть в локальном веб-сервере (:${port})`,
  stopRunning: (port) => `Остановить локальный веб-сервер (:${port})`,
  started: (url) => `Локальный веб-сервер запущен: ${url}`,
  stopped: (name, port) => `Локальный веб-сервер остановлен (${name} :${port})`,
  stoppedAll: 'Все локальные веб-серверы остановлены',
  copiedUrl: (url) => `Скопировано: ${url}`,
};
