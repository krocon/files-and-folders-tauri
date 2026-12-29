import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Servidor web local',
  openInBrowser: 'Abrir no navegador',
  copyUrl: 'Copiar o URL',
  openFolder: 'Abrir o cartafol',
  stopServer: 'Deter o servidor',
  stopAll: 'Deter todos os servidores',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => (count === 1 ? '1 servidor' : `${count} servidores`),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Servidor web local: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1 ? '1 servidor web local en marcha' : `${count} servidores web locais en marcha`,
  stopQuickTitle: (name: string, port: number) => `Deter o servidor web local (${name} :${port})`,
  openRunning: (port: number) => `Abrir no servidor web local (:${port})`,
  stopRunning: (port: number) => `Deter o servidor web local (:${port})`,
  started: (url: string) => `Servidor web local en marcha en ${url}`,
  stopped: (name: string, port: number) => `Servidor web local detido (${name} :${port})`,
  stoppedAll: 'Todos os servidores web locais detidos',
  copiedUrl: (url: string) => `Copiouse ${url}`,
};
