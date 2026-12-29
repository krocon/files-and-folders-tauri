// Made from ../sr/local-server-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokalni veb-server',
  openInBrowser: 'Otvori u pregledaču',
  copyUrl: 'Kopiraj URL',
  openFolder: 'Otvori fasciklu',
  stopServer: 'Zaustavi server',
  stopAll: 'Zaustavi sve servere',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { one: 'server', few: 'servera', other: 'servera' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Lokalni veb-server: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    form(count, {
      one: `Radi ${count} lokalni veb-server`,
      few: `Rade ${count} lokalna veb-servera`,
      other: `Radi ${count} lokalnih veb-servera`,
    }),
  stopQuickTitle: (name: string, port: number) => `Zaustavi lokalni veb-server (${name} :${port})`,
  openRunning: (port: number) => `Otvori u lokalnom veb-serveru (:${port})`,
  stopRunning: (port: number) => `Zaustavi lokalni veb-server (:${port})`,
  started: (url: string) => `Lokalni veb-server radi na ${url}`,
  stopped: (name: string, port: number) => `Lokalni veb-server je zaustavljen (${name} :${port})`,
  stoppedAll: 'Svi lokalni veb-serveri su zaustavljeni',
  copiedUrl: (url: string) => `Kopirano: ${url}`,
};
