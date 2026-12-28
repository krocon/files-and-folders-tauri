import type { LOCAL_SERVER_EN } from '../../features/localserver/local-server-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const localServer: PartialTranslation<typeof LOCAL_SERVER_EN> = {
  menuLabel: 'Lokalni spletni strežnik',
  openInBrowser: 'Odpri v brskalniku',
  copyUrl: 'Kopiraj naslov URL',
  openFolder: 'Odpri mapo',
  stopServer: 'Ustavi strežnik',
  stopAll: 'Ustavi vse strežnike',
  chipOne: (name, port) => `${name} :${port}`,
  chipMany: (count) =>
    counted({
      one: 'strežnik',
      two: 'strežnika',
      few: 'strežniki',
      other: 'strežnikov',
    })(count),
  chipTitleOne: (name, url, dir) => `Lokalni spletni strežnik: ${name} (${url}) — ${dir}`,
  chipTitleMany: (count) => `Delujoči lokalni spletni strežniki: ${count}`,
  stopQuickTitle: (name, port) => `Ustavi lokalni spletni strežnik (${name} :${port})`,
  openRunning: (port) => `Odpri v lokalnem spletnem strežniku (:${port})`,
  stopRunning: (port) => `Ustavi lokalni spletni strežnik (:${port})`,
  started: (url) => `Lokalni spletni strežnik deluje na ${url}`,
  stopped: (name, port) => `Lokalni spletni strežnik je ustavljen (${name} :${port})`,
  stoppedAll: 'Vsi lokalni spletni strežniki so ustavljeni',
  copiedUrl: (url) => `Kopirano: ${url}`,
};
