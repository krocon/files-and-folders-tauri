import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const servers = counted('сервер', 'сервери', 'серверів');

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Локальний вебсервер',
  openInBrowser: 'Відкрити у браузері',
  copyUrl: 'Копіювати URL',
  openFolder: 'Відкрити папку',
  stopServer: 'Зупинити сервер',
  stopAll: 'Зупинити всі сервери',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => servers(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Локальний вебсервер: ${name} (${url}) – ${dir}`,
  chipTitleMany: (count: number) => `Працює локальних вебсерверів: ${count}`,
  stopQuickTitle: (name: string, port: number) => `Зупинити локальний вебсервер (${name} :${port})`,
  openRunning: (port: number) => `Відкрити на локальному вебсервері (:${port})`,
  stopRunning: (port: number) => `Зупинити локальний вебсервер (:${port})`,
  started: (url: string) => `Локальний вебсервер працює: ${url}`,
  stopped: (name: string, port: number) => `Локальний вебсервер зупинено (${name} :${port})`,
  stoppedAll: 'Усі локальні вебсервери зупинено',
  copiedUrl: (url: string) => `Скопійовано ${url}`,
};
