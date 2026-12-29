import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokal webserver',
  openInBrowser: 'Åbn i browser',
  copyUrl: 'Kopiér URL',
  openFolder: 'Åbn mappe',
  stopServer: 'Stop server',
  stopAll: 'Stop alle servere',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} servere`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokal webserver: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} lokale webservere kører`,
  stopQuickTitle: (name: string, port: number) => `Stop lokal webserver (${name} :${port})`,
  openRunning: (port: number) => `Åbn i lokal webserver (:${port})`,
  stopRunning: (port: number) => `Stop lokal webserver (:${port})`,
  started: (url: string) => `Lokal webserver kører på ${url}`,
  stopped: (name: string, port: number) => `Lokal webserver stoppet (${name} :${port})`,
  stoppedAll: 'Alle lokale webservere er stoppet',
  copiedUrl: (url: string) => `${url} kopieret`,
};
