import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Servidor web local',
  openInBrowser: 'Obre al navegador',
  copyUrl: 'Copia l’URL',
  openFolder: 'Obre la carpeta',
  stopServer: 'Atura el servidor',
  stopAll: 'Atura tots els servidors',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => (count === 1 ? '1 servidor' : `${count} servidors`),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Servidor web local: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1 ? '1 servidor web local en marxa' : `${count} servidors web locals en marxa`,
  stopQuickTitle: (name: string, port: number) => `Atura el servidor web local (${name} :${port})`,
  openRunning: (port: number) => `Obre al servidor web local (:${port})`,
  stopRunning: (port: number) => `Atura el servidor web local (:${port})`,
  started: (url: string) => `Servidor web local en marxa a ${url}`,
  stopped: (name: string, port: number) => `S’ha aturat el servidor web local (${name} :${port})`,
  stoppedAll: 'S’han aturat tots els servidors web locals',
  copiedUrl: (url: string) => `S’ha copiat ${url}`,
};
