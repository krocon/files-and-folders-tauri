import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Zoeken naar updates',
  checking: 'Nieuwste versie opvragen bij GitHub…',
  upToDate: (v: string) => `Je hebt de nieuwste versie (${v}).`,
  available: (v: string) => `Versie ${v} is beschikbaar.`,
  yours: (v: string) => `Je hebt versie ${v}.`,
  published: (date: string) => `Gepubliceerd op ${date}.`,
  notes: 'Release-opmerkingen',
  notesCut: '(ingekort – de volledige opmerkingen staan op de releasepagina)',
  skipped: 'Je hebt ervoor gekozen deze versie over te slaan.',
  failed: 'De controle is mislukt.',
  privacy: 'Eén verzoek aan GitHub, geen persoonlijke gegevens.',
  openPage: 'Releasepagina openen',
  skip: 'Deze versie overslaan',
  unskip: 'Toch weer melden',
  retry: 'Opnieuw proberen',
  close: 'Sluiten',
  hint: (v: string) => `Files and Folders ${v} is beschikbaar.`,
  details: 'Details…',
  dismiss: 'Verbergen',
  aboutCheck: 'Zoeken naar updates',
};
