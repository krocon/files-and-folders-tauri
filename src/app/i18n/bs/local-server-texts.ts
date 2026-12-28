import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokalni web-server',
  openInBrowser: 'Otvori u pregledniku',
  copyUrl: 'Kopiraj URL',
  openFolder: 'Otvori fasciklu',
  stopServer: 'Zaustavi server',
  stopAll: 'Zaustavi sve servere',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { one: 'server', few: 'servera', other: 'servera' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokalni web-server: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `Pokrenuti lokalni web-serveri: ${count}`,
  stopQuickTitle: (name: string, port: number) => `Zaustavi lokalni web-server (${name} :${port})`,
  openRunning: (port: number) => `Otvori na lokalnom web-serveru (:${port})`,
  stopRunning: (port: number) => `Zaustavi lokalni web-server (:${port})`,
  started: (url: string) => `Lokalni web-server radi na ${url}`,
  stopped: (name: string, port: number) => `Lokalni web-server je zaustavljen (${name} :${port})`,
  stoppedAll: 'Svi lokalni web-serveri su zaustavljeni',
  copiedUrl: (url: string) => `Kopirano: ${url}`,
};
