import { Translation } from '../../core/i18n/i18n';
import type { LOCAL_SERVER_EN } from './local-server-texts';

export const LOCAL_SERVER_DE: Translation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokaler Webserver',
  openInBrowser: 'Im Browser öffnen',
  copyUrl: 'URL kopieren',
  openFolder: 'Ordner öffnen',
  stopServer: 'Server stoppen',
  stopAll: 'Alle Server stoppen',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) => `${count} Server`,
  chipTitleOne: (name, url, dir) => `Lokaler Webserver: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `${count} lokale Webserver aktiv`,
  stopQuickTitle: (name, port) => `Lokalen Webserver stoppen (${name} :${port})`,
  openRunning: (port) => `Im lokalen Webserver öffnen (:${port})`,
  stopRunning: (port) => `Lokalen Webserver stoppen (:${port})`,
  started: (url) => `Lokaler Webserver läuft unter ${url}`,
  stopped: (name, port) => `Lokaler Webserver gestoppt (${name} :${port})`,
  stoppedAll: 'Alle lokalen Webserver gestoppt',
  copiedUrl: (url) => `${url} kopiert`,
};
