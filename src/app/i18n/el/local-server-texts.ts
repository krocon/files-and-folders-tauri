import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Τοπικός διακομιστής ιστού',
  openInBrowser: 'Άνοιγμα στο πρόγραμμα περιήγησης',
  copyUrl: 'Αντιγραφή URL',
  openFolder: 'Άνοιγμα φακέλου',
  stopServer: 'Διακοπή διακομιστή',
  stopAll: 'Διακοπή όλων των διακομιστών',
  chipOne: (name: string, port: number) => `${name} :${port}`,
  chipMany: (count: number) => (count === 1 ? `${count} διακομιστής` : `${count} διακομιστές`),
  chipTitleOne: (name: string, url: string, dir: string) =>
    `Τοπικός διακομιστής ιστού: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count: number) =>
    count === 1
      ? `Εκτελείται ${count} τοπικός διακομιστής ιστού`
      : `Εκτελούνται ${count} τοπικοί διακομιστές ιστού`,
  stopQuickTitle: (name: string, port: number) =>
    `Διακοπή τοπικού διακομιστή ιστού (${name} :${port})`,
  openRunning: (port: number) => `Άνοιγμα στον τοπικό διακομιστή ιστού (:${port})`,
  stopRunning: (port: number) => `Διακοπή τοπικού διακομιστή ιστού (:${port})`,
  started: (url: string) => `Ο τοπικός διακομιστής ιστού εκτελείται στο ${url}`,
  stopped: (name: string, port: number) =>
    `Ο τοπικός διακομιστής ιστού σταμάτησε (${name} :${port})`,
  stoppedAll: 'Όλοι οι τοπικοί διακομιστές ιστού σταμάτησαν',
  copiedUrl: (url: string) => `Αντιγράφηκε: ${url}`,
};
