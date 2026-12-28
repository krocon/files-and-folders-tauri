import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Tarkista päivitykset',
  checking: 'Kysytään uusinta versiota GitHubista…',
  upToDate: (v: string) => `Sinulla on uusin versio (${v}).`,
  available: (v: string) => `Versio ${v} on saatavilla.`,
  yours: (v: string) => `Sinulla on versio ${v}.`,
  published: (date: string) => `Julkaistu ${date}.`,
  notes: 'Julkaisutiedot',
  notesCut: '(lyhennetty – täydelliset tiedot ovat julkaisusivulla)',
  skipped: 'Valitsit tämän version ohittamisen.',
  failed: 'Tarkistus epäonnistui.',
  privacy: 'Yksi pyyntö GitHubiin, ei henkilötietoja.',
  openPage: 'Avaa julkaisusivu',
  skip: 'Ohita tämä versio',
  unskip: 'Muistuta taas',
  retry: 'Yritä uudelleen',
  close: 'Sulje',
  hint: (v: string) => `Files and Folders ${v} on saatavilla.`,
  details: 'Lisätietoja…',
  dismiss: 'Piilota',
  aboutCheck: 'Tarkista päivitykset',
};
