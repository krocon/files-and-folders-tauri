import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { noun } from './words';

const servers = noun('fhreastalaí', 'fhreastalaí', 'bhfreastalaí', 'freastalaí');
const localServers = noun(
  'fhreastalaí gréasáin logánta',
  'fhreastalaí gréasáin logánta',
  'bhfreastalaí gréasáin logánta',
  'freastalaí gréasáin logánta',
);

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Freastalaí gréasáin logánta',
  openInBrowser: 'Oscail sa bhrabhsálaí',
  copyUrl: 'Cóipeáil an URL',
  openFolder: 'Oscail an fillteán',
  stopServer: 'Stop an freastalaí',
  stopAll: 'Stop gach freastalaí',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => servers(count),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Freastalaí gréasáin logánta: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `Tá ${localServers(count)} ag rith`,
  stopQuickTitle: (name: string, port: number) =>
    `Stop an freastalaí gréasáin logánta (${name} :${port})`,
  openRunning: (port: number) => `Oscail sa fhreastalaí gréasáin logánta (:${port})`,
  stopRunning: (port: number) => `Stop an freastalaí gréasáin logánta (:${port})`,
  started: (url: string) => `Tá an freastalaí gréasáin logánta ag rith ag ${url}`,
  stopped: (name: string, port: number) =>
    `Stopadh an freastalaí gréasáin logánta (${name} :${port})`,
  stoppedAll: 'Stopadh gach freastalaí gréasáin logánta',
  copiedUrl: (url: string) => `Cóipeáladh ${url}`,
};
