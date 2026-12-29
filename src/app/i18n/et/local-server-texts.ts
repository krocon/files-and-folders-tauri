import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Kohalik veebiserver',
  openInBrowser: 'Ava brauseris',
  copyUrl: 'Kopeeri URL',
  openFolder: 'Ava kaust',
  stopServer: 'Peata server',
  stopAll: 'Peata kõik serverid',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} ${count === 1 ? 'server' : 'serverit'}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Kohalik veebiserver: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `Töötab ${count} ${count === 1 ? 'kohalik veebiserver' : 'kohalikku veebiserverit'}`,
  stopQuickTitle: (name: string, port: number) => `Peata kohalik veebiserver (${name} :${port})`,
  openRunning: (port: number) => `Ava kohalikus veebiserveris (:${port})`,
  stopRunning: (port: number) => `Peata kohalik veebiserver (:${port})`,
  started: (url: string) => `Kohalik veebiserver töötab aadressil ${url}`,
  stopped: (name: string, port: number) => `Kohalik veebiserver peatati (${name} :${port})`,
  stoppedAll: 'Kõik kohalikud veebiserverid peatati',
  copiedUrl: (url: string) => `Kopeeriti ${url}`,
};
