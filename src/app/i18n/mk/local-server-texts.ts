import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Локален веб-сервер',
  openInBrowser: 'Отвори во прелистувач',
  copyUrl: 'Копирај URL',
  openFolder: 'Отвори папка',
  stopServer: 'Запри сервер',
  stopAll: 'Запри ги сите сервери',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} ${form(count, { one: 'сервер', other: 'сервери' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Локален веб-сервер: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `${form(count, { one: 'Работи', other: 'Работат' })} ${count} ${form(count, { one: 'локален веб-сервер', other: 'локални веб-сервери' })}`,
  stopQuickTitle: (name: string, port: number) =>
    `Запри го локалниот веб-сервер (${name} :${port})`,
  openRunning: (port: number) => `Отвори во локален веб-сервер (:${port})`,
  stopRunning: (port: number) => `Запри го локалниот веб-сервер (:${port})`,
  started: (url: string) => `Локалниот веб-сервер работи на ${url}`,
  stopped: (name: string, port: number) => `Локалниот веб-сервер е запрен (${name} :${port})`,
  stoppedAll: 'Сите локални веб-сервери се запрени',
  copiedUrl: (url: string) => `Копирано: ${url}`,
};
