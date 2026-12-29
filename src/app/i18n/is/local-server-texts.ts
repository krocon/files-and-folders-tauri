import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Staðbundinn vefþjónn',
  openInBrowser: 'Opna í vafra',
  copyUrl: 'Afrita vefslóð',
  openFolder: 'Opna möppu',
  stopServer: 'Stöðva þjón',
  stopAll: 'Stöðva alla þjóna',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => `${count} ${form(count, { one: 'þjónn', other: 'þjónar' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Staðbundinn vefþjónn: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `${count} ${form(count, { one: 'staðbundinn vefþjónn', other: 'staðbundnir vefþjónar' })} í gangi`,
  stopQuickTitle: (name: string, port: number) => `Stöðva staðbundinn vefþjón (${name} :${port})`,
  openRunning: (port: number) => `Opna í staðbundnum vefþjóni (:${port})`,
  stopRunning: (port: number) => `Stöðva staðbundinn vefþjón (:${port})`,
  started: (url: string) => `Staðbundinn vefþjónn í gangi á ${url}`,
  stopped: (name: string, port: number) => `Staðbundinn vefþjónn stöðvaður (${name} :${port})`,
  stoppedAll: 'Allir staðbundnir vefþjónar stöðvaðir',
  copiedUrl: (url: string) => `${url} afritað`,
};
