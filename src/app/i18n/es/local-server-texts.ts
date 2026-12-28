import { PartialTranslation } from '../../core/i18n/i18n';
import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Servidor web local',
  openInBrowser: 'Abrir en el navegador',
  copyUrl: 'Copiar URL',
  openFolder: 'Abrir carpeta',
  stopServer: 'Detener servidor',
  stopAll: 'Detener todos los servidores',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) => `${count} servidores`,
  chipTitleOne: (name, url, dir) => `Servidor web local: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `${count} servidores web locales activos`,
  stopQuickTitle: (name, port) => `Detener servidor web local (${name} :${port})`,
  openRunning: (port) => `Abrir en servidor web local (:${port})`,
  stopRunning: (port) => `Detener servidor web local (:${port})`,
  started: (url) => `Servidor web local ejecutándose en ${url}`,
  stopped: (name, port) => `Servidor web local detenido (${name} :${port})`,
  stoppedAll: 'Todos los servidores web locales detenidos',
  copiedUrl: (url) => `${url} copiado`,
};
