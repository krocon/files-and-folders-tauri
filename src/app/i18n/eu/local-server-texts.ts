import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Tokiko web-zerbitzaria',
  openInBrowser: 'Ireki nabigatzailean',
  copyUrl: 'Kopiatu URLa',
  openFolder: 'Ireki karpeta',
  stopServer: 'Gelditu zerbitzaria',
  stopAll: 'Gelditu zerbitzari guztiak',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} zerbitzari`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Tokiko web-zerbitzaria: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `Tokiko ${count} web-zerbitzari martxan`,
  stopQuickTitle: (name: string, port: number) =>
    `Gelditu tokiko web-zerbitzaria (${name} :${port})`,
  openRunning: (port: number) => `Ireki tokiko web-zerbitzarian (:${port})`,
  stopRunning: (port: number) => `Gelditu tokiko web-zerbitzaria (:${port})`,
  started: (url: string) => `Tokiko web-zerbitzaria martxan dago hemen: ${url}`,
  stopped: (name: string, port: number) => `Tokiko web-zerbitzaria gelditu da (${name} :${port})`,
  stoppedAll: 'Tokiko web-zerbitzari guztiak gelditu dira',
  copiedUrl: (url: string) => `Kopiatuta: ${url}`,
};
