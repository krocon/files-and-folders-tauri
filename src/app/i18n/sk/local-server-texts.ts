import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokálny webový server',
  openInBrowser: 'Otvoriť v prehliadači',
  copyUrl: 'Kopírovať adresu URL',
  openFolder: 'Otvoriť priečinok',
  stopServer: 'Zastaviť server',
  stopAll: 'Zastaviť všetky servery',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { one: 'server', few: 'servery', other: 'serverov' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokálny webový server: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    form(count, {
      one: `Beží ${count} lokálny webový server`,
      few: `Bežia ${count} lokálne webové servery`,
      other: `Beží ${count} lokálnych webových serverov`,
    }),
  stopQuickTitle: (name: string, port: number) =>
    `Zastaviť lokálny webový server (${name} :${port})`,
  openRunning: (port: number) => `Otvoriť na lokálnom webovom serveri (:${port})`,
  stopRunning: (port: number) => `Zastaviť lokálny webový server (:${port})`,
  started: (url: string) => `Lokálny webový server beží na adrese ${url}`,
  stopped: (name: string, port: number) => `Lokálny webový server zastavený (${name} :${port})`,
  stoppedAll: 'Všetky lokálne webové servery sú zastavené',
  copiedUrl: (url: string) => `Skopírované: ${url}`,
};
