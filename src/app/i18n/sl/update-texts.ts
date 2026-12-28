import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Preverjanje posodobitev',
  checking: 'Poizvedovanje pri GitHubu o najnovejši različici…',
  upToDate: (v) => `Imate najnovejšo različico (${v}).`,
  available: (v) => `Na voljo je različica ${v}.`,
  yours: (v) => `Imate različico ${v}.`,
  published: (date) => `Objavljeno ${date}.`,
  notes: 'Opombe ob izdaji',
  notesCut: '(skrajšano – celotne opombe so na strani izdaje)',
  skipped: 'Izbrali ste, da to različico preskočite.',
  failed: 'Preverjanje ni uspelo.',
  privacy: 'Ena zahteva strežniku GitHub, brez osebnih podatkov.',
  openPage: 'Odpri stran izdaje',
  skip: 'Preskoči to različico',
  unskip: 'Znova me opomni',
  retry: 'Poskusi znova',
  close: 'Zapri',
  hint: (v) => `Na voljo je Files and Folders ${v}.`,
  details: 'Podrobnosti…',
  dismiss: 'Skrij',
  aboutCheck: 'Preveri posodobitve',
};
