import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Локални веб-сервер',
  openInBrowser: 'Отвори у прегледачу',
  copyUrl: 'Копирај URL',
  openFolder: 'Отвори фасциклу',
  stopServer: 'Заустави сервер',
  stopAll: 'Заустави све сервере',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { one: 'сервер', few: 'сервера', other: 'сервера' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Локални веб-сервер: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    form(count, {
      one: `Ради ${count} локални веб-сервер`,
      few: `Раде ${count} локална веб-сервера`,
      other: `Ради ${count} локалних веб-сервера`,
    }),
  stopQuickTitle: (name: string, port: number) => `Заустави локални веб-сервер (${name} :${port})`,
  openRunning: (port: number) => `Отвори у локалном веб-серверу (:${port})`,
  stopRunning: (port: number) => `Заустави локални веб-сервер (:${port})`,
  started: (url: string) => `Локални веб-сервер ради на ${url}`,
  stopped: (name: string, port: number) => `Локални веб-сервер је заустављен (${name} :${port})`,
  stoppedAll: 'Сви локални веб-сервери су заустављени',
  copiedUrl: (url: string) => `Копирано: ${url}`,
};
