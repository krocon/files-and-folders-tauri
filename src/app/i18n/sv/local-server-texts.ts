import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokal webbserver',
  openInBrowser: 'Öppna i webbläsare',
  copyUrl: 'Kopiera URL',
  openFolder: 'Öppna mapp',
  stopServer: 'Stoppa servern',
  stopAll: 'Stoppa alla servrar',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} servrar`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokal webbserver: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} lokala webbservrar är igång`,
  stopQuickTitle: (name: string, port: number) => `Stoppa lokal webbserver (${name} :${port})`,
  openRunning: (port: number) => `Öppna i lokal webbserver (:${port})`,
  stopRunning: (port: number) => `Stoppa lokal webbserver (:${port})`,
  started: (url: string) => `Den lokala webbservern är igång på ${url}`,
  stopped: (name: string, port: number) => `Den lokala webbservern har stoppats (${name} :${port})`,
  stoppedAll: 'Alla lokala webbservrar har stoppats',
  copiedUrl: (url: string) => `${url} har kopierats`,
};
