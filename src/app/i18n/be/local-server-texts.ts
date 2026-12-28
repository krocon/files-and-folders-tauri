import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Лакальны вэб-сервер',
  openInBrowser: 'Адкрыць у браўзеры',
  copyUrl: 'Капіяваць URL',
  openFolder: 'Адкрыць папку',
  stopServer: 'Спыніць сервер',
  stopAll: 'Спыніць усе серверы',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => counted('сервер', 'серверы', 'сервераў')(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Лакальны вэб-сервер: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `Працуе ${counted('лакальны вэб-сервер', 'лакальныя вэб-серверы', 'лакальных вэб-сервераў')(count)}`,
  stopQuickTitle: (name: string, port: number) => `Спыніць лакальны вэб-сервер (${name} :${port})`,
  openRunning: (port: number) => `Адкрыць на лакальным вэб-серверы (:${port})`,
  stopRunning: (port: number) => `Спыніць лакальны вэб-сервер (:${port})`,
  started: (url: string) => `Лакальны вэб-сервер працуе па адрасе ${url}`,
  stopped: (name: string, port: number) => `Лакальны вэб-сервер спынены (${name} :${port})`,
  stoppedAll: 'Усе лакальныя вэб-серверы спынены',
  copiedUrl: (url: string) => `Скапіявана: ${url}`,
};
