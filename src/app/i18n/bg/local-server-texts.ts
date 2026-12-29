import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Локален уеб сървър',
  openInBrowser: 'Отваряне в браузъра',
  copyUrl: 'Копиране на URL адреса',
  openFolder: 'Отваряне на папката',
  stopServer: 'Спиране на сървъра',
  stopAll: 'Спиране на всички сървъри',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} ${form(count, { one: 'сървър', other: 'сървъра' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Локален уеб сървър: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `${form(count, { one: 'Работи', other: 'Работят' })} ${count} ${form(count, { one: 'локален уеб сървър', other: 'локални уеб сървъра' })}`,
  stopQuickTitle: (name: string, port: number) =>
    `Спиране на локалния уеб сървър (${name} :${port})`,
  openRunning: (port: number) => `Отваряне в локалния уеб сървър (:${port})`,
  stopRunning: (port: number) => `Спиране на локалния уеб сървър (:${port})`,
  started: (url: string) => `Локалният уеб сървър работи на ${url}`,
  stopped: (name: string, port: number) => `Локалният уеб сървър е спрян (${name} :${port})`,
  stoppedAll: 'Всички локални уеб сървъри са спрени',
  copiedUrl: (url: string) => `Копирано: ${url}`,
};
