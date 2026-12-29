import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokale Webserver',
  openInBrowser: 'Am Browser opmaachen',
  copyUrl: 'URL kopéieren',
  openFolder: 'Dossier opmaachen',
  stopServer: 'Server stoppen',
  stopAll: 'All Servere stoppen',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} Serveren`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokale Webserver: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} lokal Webservere lafen`,
  stopQuickTitle: (name: string, port: number) => `Lokale Webserver stoppen (${name} :${port})`,
  openRunning: (port: number) => `Am lokale Webserver opmaachen (:${port})`,
  stopRunning: (port: number) => `Lokale Webserver stoppen (:${port})`,
  started: (url: string) => `De lokale Webserver leeft op ${url}`,
  stopped: (name: string, port: number) => `Lokale Webserver gestoppt (${name} :${port})`,
  stoppedAll: 'All lokal Webservere gestoppt',
  copiedUrl: (url: string) => `${url} kopéiert`,
};
