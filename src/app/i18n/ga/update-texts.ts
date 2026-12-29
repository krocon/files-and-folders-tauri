import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Lorg nuashonruithe',
  checking: 'An leagan is déanaí á lorg ar GitHub…',
  upToDate: (v: string) => `Tá an leagan is déanaí agat (${v}).`,
  available: (v: string) => `Tá leagan ${v} ar fáil.`,
  yours: (v: string) => `Tá leagan ${v} agat.`,
  published: (date: string) => `Foilsithe: ${date}.`,
  notes: 'Nótaí eisiúna',
  notesCut: '(giorraithe – tá na nótaí iomlána ar leathanach na heisiúna)',
  skipped: 'Roghnaigh tú an leagan seo a scipeáil.',
  failed: 'Theip ar an tseiceáil.',
  privacy: 'Iarratas amháin chuig GitHub, gan sonraí pearsanta.',
  openPage: 'Oscail leathanach na heisiúna',
  skip: 'Scipeáil an leagan seo',
  unskip: 'Cuir i gcuimhne dom arís',
  retry: 'Atriail',
  close: 'Dún',
  hint: (v: string) => `Tá Files and Folders ${v} ar fáil.`,
  details: 'Sonraí…',
  dismiss: 'Folaigh',
  aboutCheck: 'Lorg nuashonruithe',
};
