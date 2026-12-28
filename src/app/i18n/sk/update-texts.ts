import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the update check (075). */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Vyhľadať aktualizácie',
  checking: 'Zisťuje sa najnovšia verzia na GitHube…',
  upToDate: (v: string) => `Máte najnovšiu verziu (${v}).`,
  available: (v: string) => `Dostupná je verzia ${v}.`,
  yours: (v: string) => `Vy máte verziu ${v}.`,
  published: (date: string) => `Zverejnené ${date}.`,
  notes: 'Poznámky k vydaniu',
  notesCut: '(skrátené – úplné poznámky sú na stránke vydania)',
  skipped: 'Túto verziu ste sa rozhodli preskočiť.',
  failed: 'Kontrola zlyhala.',
  privacy: 'Jedna požiadavka na GitHub, žiadne osobné údaje.',
  openPage: 'Otvoriť stránku vydania',
  skip: 'Preskočiť túto verziu',
  unskip: 'Znova pripomínať',
  retry: 'Skúsiť znova',
  close: 'Zavrieť',
  hint: (v: string) => `Dostupná je aplikácia Files and Folders ${v}.`,
  details: 'Podrobnosti…',
  dismiss: 'Skryť',
  aboutCheck: 'Vyhľadať aktualizácie',
};
