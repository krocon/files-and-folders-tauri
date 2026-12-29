import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Yerel web sunucusu',
  openInBrowser: 'Tarayıcıda aç',
  copyUrl: 'URL’yi kopyala',
  openFolder: 'Klasörü aç',
  stopServer: 'Sunucuyu durdur',
  stopAll: 'Tüm sunucuları durdur',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} sunucu`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Yerel web sunucusu: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} yerel web sunucusu çalışıyor`,
  stopQuickTitle: (name: string, port: number) => `Yerel web sunucusunu durdur (${name} :${port})`,
  openRunning: (port: number) => `Yerel web sunucusunda aç (:${port})`,
  stopRunning: (port: number) => `Yerel web sunucusunu durdur (:${port})`,
  started: (url: string) => `Yerel web sunucusu çalışıyor: ${url}`,
  stopped: (name: string, port: number) => `Yerel web sunucusu durduruldu (${name} :${port})`,
  stoppedAll: 'Tüm yerel web sunucuları durduruldu',
  copiedUrl: (url: string) => `Kopyalandı: ${url}`,
};
