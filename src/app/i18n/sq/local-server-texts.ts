import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const servers = (count: number) => (count === 1 ? '1 server' : `${count} serverë`);

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Serveri lokal i uebit',
  openInBrowser: 'Hap në shfletues',
  copyUrl: 'Kopjo URL-në',
  openFolder: 'Hap dosjen',
  stopServer: 'Ndalo serverin',
  stopAll: 'Ndalo të gjithë serverët',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => servers(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Serveri lokal i uebit: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1
      ? '1 server lokal i uebit është në punë'
      : `${count} serverë lokalë të uebit janë në punë`,
  stopQuickTitle: (name: string, port: number) =>
    `Ndalo serverin lokal të uebit (${name} :${port})`,
  openRunning: (port: number) => `Hap në serverin lokal të uebit (:${port})`,
  stopRunning: (port: number) => `Ndalo serverin lokal të uebit (:${port})`,
  started: (url: string) => `Serveri lokal i uebit është në punë te ${url}`,
  stopped: (name: string, port: number) => `Serveri lokal i uebit u ndal (${name} :${port})`,
  stoppedAll: 'U ndalën të gjithë serverët lokalë të uebit',
  copiedUrl: (url: string) => `U kopjua ${url}`,
};
