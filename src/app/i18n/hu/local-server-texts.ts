import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Helyi webkiszolgáló',
  openInBrowser: 'Megnyitás böngészőben',
  copyUrl: 'URL-cím másolása',
  openFolder: 'Mappa megnyitása',
  stopServer: 'Kiszolgáló leállítása',
  stopAll: 'Összes kiszolgáló leállítása',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} kiszolgáló`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Helyi webkiszolgáló: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `${count} helyi webkiszolgáló fut`,
  stopQuickTitle: (name: string, port: number) =>
    `Helyi webkiszolgáló leállítása (${name} :${port})`,
  openRunning: (port: number) => `Megnyitás helyi webkiszolgálón (:${port})`,
  stopRunning: (port: number) => `Helyi webkiszolgáló leállítása (:${port})`,
  started: (url: string) => `A helyi webkiszolgáló fut, címe: ${url}`,
  stopped: (name: string, port: number) => `A helyi webkiszolgáló leállt (${name} :${port})`,
  stoppedAll: 'Minden helyi webkiszolgáló leállt',
  copiedUrl: (url: string) => `Másolva: ${url}`,
};
