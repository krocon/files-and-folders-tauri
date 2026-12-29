import { PartialTranslation } from '../../core/i18n/i18n';
import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokalny serwer WWW',
  openInBrowser: 'Otwórz w przeglądarce',
  copyUrl: 'Kopiuj adres URL',
  openFolder: 'Otwórz folder',
  stopServer: 'Zatrzymaj serwer',
  stopAll: 'Zatrzymaj wszystkie serwery',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) => `Serwery: ${count}`,
  chipTitleOne: (name, url, dir) => `Lokalny serwer WWW: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `Uruchomione lokalne serwery WWW: ${count}`,
  stopQuickTitle: (name, port) => `Zatrzymaj lokalny serwer WWW (${name} :${port})`,
  openRunning: (port) => `Otwórz w lokalnym serwerze WWW (:${port})`,
  stopRunning: (port) => `Zatrzymaj lokalny serwer WWW (:${port})`,
  started: (url) => `Lokalny serwer WWW działa pod adresem ${url}`,
  stopped: (name, port) => `Zatrzymano lokalny serwer WWW (${name} :${port})`,
  stoppedAll: 'Zatrzymano wszystkie lokalne serwery WWW',
  copiedUrl: (url) => `Skopiowano ${url}`,
};
