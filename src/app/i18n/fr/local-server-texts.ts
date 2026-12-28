import { PartialTranslation } from '../../core/i18n/i18n';
import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Serveur web local',
  openInBrowser: 'Ouvrir dans le navigateur',
  copyUrl: 'Copier l’URL',
  openFolder: 'Ouvrir le dossier',
  stopServer: 'Arrêter le serveur',
  stopAll: 'Arrêter tous les serveurs',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) => `${count} serveurs`,
  chipTitleOne: (name, url, dir) => `Serveur web local : ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `${count} serveurs web locaux actifs`,
  stopQuickTitle: (name, port) => `Arrêter le serveur web local (${name} :${port})`,
  openRunning: (port) => `Ouvrir dans le serveur web local (:${port})`,
  stopRunning: (port) => `Arrêter le serveur web local (:${port})`,
  started: (url) => `Serveur web local démarré sur ${url}`,
  stopped: (name, port) => `Serveur web local arrêté (${name} :${port})`,
  stoppedAll: 'Tous les serveurs web locaux ont été arrêtés',
  copiedUrl: (url) => `${url} copié`,
};
