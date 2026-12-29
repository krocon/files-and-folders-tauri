import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Servidor Web local',
  openInBrowser: 'Abrir no navegador',
  copyUrl: 'Copiar URL',
  openFolder: 'Abrir pasta',
  stopServer: 'Parar servidor',
  stopAll: 'Parar todos os servidores',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => (count === 1 ? `${count} servidor` : `${count} servidores`),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Servidor Web local: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1
      ? `${count} servidor Web local em execução`
      : `${count} servidores Web locais em execução`,
  stopQuickTitle: (name: string, port: number) => `Parar o servidor Web local (${name} :${port})`,
  openRunning: (port: number) => `Abrir no servidor Web local (:${port})`,
  stopRunning: (port: number) => `Parar o servidor Web local (:${port})`,
  started: (url: string) => `Servidor Web local em execução em ${url}`,
  stopped: (name: string, port: number) => `Servidor Web local parado (${name} :${port})`,
  stoppedAll: 'Todos os servidores Web locais foram parados',
  copiedUrl: (url: string) => `${url} copiado`,
};
