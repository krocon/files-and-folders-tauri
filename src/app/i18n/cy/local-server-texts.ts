import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const servers = (n: number) => `${n} ${form(n, { two: 'weinydd', other: 'gweinydd' })}`;

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Gweinydd gwe lleol',
  openInBrowser: 'Agor yn y porwr',
  copyUrl: 'Copïo’r URL',
  openFolder: 'Agor y ffolder',
  stopServer: 'Stopio’r gweinydd',
  stopAll: 'Stopio pob gweinydd',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => servers(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Gweinydd gwe lleol: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `Mae ${servers(count)} gwe lleol yn rhedeg`,
  stopQuickTitle: (name: string, port: number) => `Stopio’r gweinydd gwe lleol (${name} :${port})`,
  openRunning: (port: number) => `Agor yn y gweinydd gwe lleol (:${port})`,
  stopRunning: (port: number) => `Stopio’r gweinydd gwe lleol (:${port})`,
  started: (url: string) => `Mae’r gweinydd gwe lleol yn rhedeg ar ${url}`,
  stopped: (name: string, port: number) => `Stopiwyd y gweinydd gwe lleol (${name} :${port})`,
  stoppedAll: 'Stopiwyd pob gweinydd gwe lleol',
  copiedUrl: (url: string) => `Copïwyd ${url}`,
};
