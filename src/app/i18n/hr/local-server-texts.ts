import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the local static web server indicator, menu and status announcements. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokalni web-poslužitelj',
  openInBrowser: 'Otvori u pregledniku',
  copyUrl: 'Kopiraj URL',
  openFolder: 'Otvori mapu',
  stopServer: 'Zaustavi poslužitelj',
  stopAll: 'Zaustavi sve poslužitelje',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) =>
    `${count} ${form(count, { one: 'poslužitelj', few: 'poslužitelja', other: 'poslužitelja' })}`,
  chipTitleOne: (name, url, dir) => `Lokalni web-poslužitelj: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `Pokrenuti lokalni web-poslužitelji: ${count}`,
  stopQuickTitle: (name, port) => `Zaustavi lokalni web-poslužitelj (${name} :${port})`,
  openRunning: (port) => `Otvori u lokalnom web-poslužitelju (:${port})`,
  stopRunning: (port) => `Zaustavi lokalni web-poslužitelj (:${port})`,
  started: (url) => `Lokalni web-poslužitelj radi na ${url}`,
  stopped: (name, port) => `Lokalni web-poslužitelj zaustavljen (${name} :${port})`,
  stoppedAll: 'Svi lokalni web-poslužitelji zaustavljeni',
  copiedUrl: (url) => `Kopirano: ${url}`,
};
