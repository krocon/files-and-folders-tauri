import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokal webserver',
  openInBrowser: 'Åpne i nettleser',
  copyUrl: 'Kopier URL',
  openFolder: 'Åpne mappen',
  stopServer: 'Stopp serveren',
  stopAll: 'Stopp alle servere',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => (count === 1 ? '1 server' : `${count} servere`),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokal webserver: ${name} (${url}) – ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1 ? '1 lokal webserver kjører' : `${count} lokale webservere kjører`,
  stopQuickTitle: (name: string, port: number) => `Stopp lokal webserver (${name} :${port})`,
  openRunning: (port: number) => `Åpne i lokal webserver (:${port})`,
  stopRunning: (port: number) => `Stopp lokal webserver (:${port})`,
  started: (url: string) => `Lokal webserver kjører på ${url}`,
  stopped: (name: string, port: number) => `Lokal webserver er stoppet (${name} :${port})`,
  stoppedAll: 'Alle lokale webservere er stoppet',
  copiedUrl: (url: string) => `${url} er kopiert`,
};
