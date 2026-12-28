import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Vietinis žiniatinklio serveris',
  openInBrowser: 'Atidaryti naršyklėje',
  copyUrl: 'Kopijuoti URL',
  openFolder: 'Atidaryti aplanką',
  stopServer: 'Sustabdyti serverį',
  stopAll: 'Sustabdyti visus serverius',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) =>
    `${count} ${form(count, { one: 'serveris', few: 'serveriai', other: 'serverių' })}`,
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Vietinis žiniatinklio serveris: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) => `Veikiančių vietinių žiniatinklio serverių: ${count}`,
  stopQuickTitle: (name: string, port: number) =>
    `Sustabdyti vietinį žiniatinklio serverį (${name} :${port})`,
  openRunning: (port: number) => `Atidaryti vietiniame žiniatinklio serveryje (:${port})`,
  stopRunning: (port: number) => `Sustabdyti vietinį žiniatinklio serverį (:${port})`,
  started: (url: string) => `Vietinis žiniatinklio serveris veikia adresu ${url}`,
  stopped: (name: string, port: number) =>
    `Vietinis žiniatinklio serveris sustabdytas (${name} :${port})`,
  stoppedAll: 'Visi vietiniai žiniatinklio serveriai sustabdyti',
  copiedUrl: (url: string) => `Nukopijuota: ${url}`,
};
