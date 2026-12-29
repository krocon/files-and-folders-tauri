import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokale webserver',
  openInBrowser: 'Openen in browser',
  copyUrl: 'URL kopiëren',
  openFolder: 'Map openen',
  stopServer: 'Server stoppen',
  stopAll: 'Alle servers stoppen',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} servers`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokale webserver: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} lokale webservers actief`,
  stopQuickTitle: (name: string, port: number) => `Lokale webserver stoppen (${name} :${port})`,
  openRunning: (port: number) => `Openen in lokale webserver (:${port})`,
  stopRunning: (port: number) => `Lokale webserver stoppen (:${port})`,
  started: (url: string) => `Lokale webserver actief op ${url}`,
  stopped: (name: string, port: number) => `Lokale webserver gestopt (${name} :${port})`,
  stoppedAll: 'Alle lokale webservers gestopt',
  copiedUrl: (url: string) => `${url} gekopieerd`,
};
