import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty místního webového serveru. */
export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Místní webový server',
  openInBrowser: 'Otevřít v prohlížeči',
  copyUrl: 'Kopírovat URL',
  openFolder: 'Otevřít složku',
  stopServer: 'Zastavit server',
  stopAll: 'Zastavit všechny servery',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { one: 'server', few: 'servery', other: 'serverů' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Místní webový server: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    `Běží ${count} ${form(count, { one: 'místní webový server', few: 'místní webové servery', other: 'místních webových serverů' })}`,
  stopQuickTitle: (name: string, port: number) =>
    `Zastavit místní webový server (${name} :${port})`,
  openRunning: (port: number) => `Otevřít na místním webovém serveru (:${port})`,
  stopRunning: (port: number) => `Zastavit místní webový server (:${port})`,
  started: (url: string) => `Místní webový server běží na ${url}`,
  stopped: (name: string, port: number) => `Místní webový server zastaven (${name} :${port})`,
  stoppedAll: 'Všechny místní webové servery zastaveny',
  copiedUrl: (url: string) => `Zkopírováno: ${url}`,
};
