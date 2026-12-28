import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Server web locale',
  openInBrowser: 'Apri nel browser',
  copyUrl: 'Copia URL',
  openFolder: 'Apri cartella',
  stopServer: 'Arresta server',
  stopAll: 'Arresta tutti i server',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} server`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Server web locale: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} server web locali in esecuzione`,
  stopQuickTitle: (name: string, port: number) => `Arresta server web locale (${name} :${port})`,
  openRunning: (port: number) => `Apri nel server web locale (:${port})`,
  stopRunning: (port: number) => `Arresta server web locale (:${port})`,
  started: (url: string) => `Server web locale in esecuzione su ${url}`,
  stopped: (name: string, port: number) => `Server web locale arrestato (${name} :${port})`,
  stoppedAll: 'Tutti i server web locali sono stati arrestati',
  copiedUrl: (url: string) => `Copiato: ${url}`,
};
