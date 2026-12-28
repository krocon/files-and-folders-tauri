import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Värskenduste otsimine',
  checking: 'Uusima versiooni küsimine GitHubilt…',
  upToDate: (v: string) => `Teil on uusim versioon (${v}).`,
  available: (v: string) => `Saadaval on versioon ${v}.`,
  yours: (v: string) => `Teil on versioon ${v}.`,
  published: (date: string) => `Avaldatud: ${date}.`,
  notes: 'Väljalaskemärkmed',
  notesCut: '(lühendatud – täielikud märkmed on väljalaske lehel)',
  skipped: 'Otsustasite selle versiooni vahele jätta.',
  failed: 'Kontrollimine nurjus.',
  privacy: 'Üks päring GitHubile, ilma isikuandmeteta.',
  openPage: 'Ava väljalaske leht',
  skip: 'Jäta see versioon vahele',
  unskip: 'Tuleta uuesti meelde',
  retry: 'Proovi uuesti',
  close: 'Sule',
  hint: (v: string) => `Saadaval on Files and Folders ${v}.`,
  details: 'Üksikasjad…',
  dismiss: 'Sule',
  aboutCheck: 'Otsi värskendusi',
};
