import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count as counted } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Paikallinen verkkopalvelin',
  openInBrowser: 'Avaa selaimessa',
  copyUrl: 'Kopioi URL-osoite',
  openFolder: 'Avaa kansio',
  stopServer: 'Pysäytä palvelin',
  stopAll: 'Pysäytä kaikki palvelimet',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => counted(count, 'palvelin', 'palvelinta'),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Paikallinen verkkopalvelin: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `${counted(count, 'paikallinen verkkopalvelin', 'paikallista verkkopalvelinta')} käynnissä`,
  stopQuickTitle: (name: string, port: number) =>
    `Pysäytä paikallinen verkkopalvelin (${name} :${port})`,
  openRunning: (port: number) => `Avaa paikallisessa verkkopalvelimessa (:${port})`,
  stopRunning: (port: number) => `Pysäytä paikallinen verkkopalvelin (:${port})`,
  started: (url: string) => `Paikallinen verkkopalvelin käynnissä osoitteessa ${url}`,
  stopped: (name: string, port: number) =>
    `Paikallinen verkkopalvelin pysäytetty (${name} :${port})`,
  stoppedAll: 'Kaikki paikalliset verkkopalvelimet pysäytetty',
  copiedUrl: (url: string) => `Kopioitu: ${url}`,
};
