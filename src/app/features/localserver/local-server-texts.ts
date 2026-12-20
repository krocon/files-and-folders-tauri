import { translatable } from '../../core/i18n/i18n';
import { LOCAL_SERVER_DE } from './local-server-texts.de';
import { LOCAL_SERVER_ES } from './local-server-texts.es';
import { LOCAL_SERVER_FR } from './local-server-texts.fr';
import { LOCAL_SERVER_PL } from './local-server-texts.pl';
import { LOCAL_SERVER_RU } from './local-server-texts.ru';

/** Texts of the local static web server indicator, menu and status announcements. */
export const LOCAL_SERVER_EN = {
  menuLabel: 'Local web server',
  openInBrowser: 'Open in browser',
  copyUrl: 'Copy URL',
  openFolder: 'Open folder',
  stopServer: 'Stop server',
  stopAll: 'Stop all servers',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} servers`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Local web server: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} local web servers running`,
  stopQuickTitle: (name: string, port: number) => `Stop local web server (${name} :${port})`,
  openRunning: (port: number) => `Open in local web server (:${port})`,
  stopRunning: (port: number) => `Stop local web server (:${port})`,
  started: (url: string) => `Local web server running at ${url}`,
  stopped: (name: string, port: number) => `Local web server stopped (${name} :${port})`,
  stoppedAll: 'All local web servers stopped',
  copiedUrl: (url: string) => `Copied ${url}`,
};

export const LOCAL_SERVER_TEXTS = translatable('localServer', LOCAL_SERVER_EN, {
  de: LOCAL_SERVER_DE,
  fr: LOCAL_SERVER_FR,
  es: LOCAL_SERVER_ES,
  pl: LOCAL_SERVER_PL,
  ru: LOCAL_SERVER_RU,
});
