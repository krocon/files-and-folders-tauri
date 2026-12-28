import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Vietējais tīmekļa serveris',
  openInBrowser: 'Atvērt pārlūkā',
  copyUrl: 'Kopēt URL',
  openFolder: 'Atvērt mapi',
  stopServer: 'Apturēt serveri',
  stopAll: 'Apturēt visus serverus',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { zero: 'serveru', one: 'serveris', other: 'serveri' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Vietējais tīmekļa serveris: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    form(count, {
      one: `Darbojas ${count} vietējais tīmekļa serveris`,
      other: `Darbojas ${count} vietējie tīmekļa serveri`,
    }),
  stopQuickTitle: (name: string, port: number) =>
    `Apturēt vietējo tīmekļa serveri (${name} :${port})`,
  openRunning: (port: number) => `Atvērt vietējā tīmekļa serverī (:${port})`,
  stopRunning: (port: number) => `Apturēt vietējo tīmekļa serveri (:${port})`,
  started: (url: string) => `Vietējais tīmekļa serveris darbojas: ${url}`,
  stopped: (name: string, port: number) => `Vietējais tīmekļa serveris apturēts (${name} :${port})`,
  stoppedAll: 'Visi vietējie tīmekļa serveri apturēti',
  copiedUrl: (url: string) => `Nokopēts: ${url}`,
};
