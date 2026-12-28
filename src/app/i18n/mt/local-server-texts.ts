import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, servers } from './words';

const localServers = counted('server tal-web lokali', 'servers tal-web lokali');

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Server tal-web lokali',
  openInBrowser: 'Iftaħ fil-brawżer',
  copyUrl: 'Ikkopja l-URL',
  openFolder: 'Iftaħ il-folder',
  stopServer: 'Waqqaf is-server',
  stopAll: 'Waqqaf is-servers kollha',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => servers(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Server tal-web lokali: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1 ? `1 server tal-web lokali għaddej` : `${localServers(count)} għaddejjin`,
  stopQuickTitle: (name: string, port: number) =>
    `Waqqaf is-server tal-web lokali (${name} :${port})`,
  openRunning: (port: number) => `Iftaħ fis-server tal-web lokali (:${port})`,
  stopRunning: (port: number) => `Waqqaf is-server tal-web lokali (:${port})`,
  started: (url: string) => `Is-server tal-web lokali għaddej fuq ${url}`,
  stopped: (name: string, port: number) => `Is-server tal-web lokali twaqqaf (${name} :${port})`,
  stoppedAll: 'Is-servers tal-web lokali kollha twaqqfu',
  copiedUrl: (url: string) => `Ikkopjat ${url}`,
};
