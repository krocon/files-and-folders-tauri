import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Server web local',
  openInBrowser: 'Deschide în browser',
  copyUrl: 'Copiază URL-ul',
  openFolder: 'Deschide dosarul',
  stopServer: 'Oprește serverul',
  stopAll: 'Oprește toate serverele',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => counted('server', 'servere')(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Server web local: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `${counted('server web local', 'servere web locale')(count)} ${form(count, { one: 'pornit', other: 'pornite' })}`,
  stopQuickTitle: (name: string, port: number) => `Oprește serverul web local (${name} :${port})`,
  openRunning: (port: number) => `Deschide în serverul web local (:${port})`,
  stopRunning: (port: number) => `Oprește serverul web local (:${port})`,
  started: (url: string) => `Serverul web local rulează la ${url}`,
  stopped: (name: string, port: number) => `Serverul web local a fost oprit (${name} :${port})`,
  stoppedAll: 'Toate serverele web locale au fost oprite',
  copiedUrl: (url: string) => `S-a copiat ${url}`,
};
