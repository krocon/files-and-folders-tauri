import type { UPDATE_EN } from '../../features/update/update-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty vyhledávání aktualizací. */
export const update: PartialTranslation<typeof UPDATE_EN> = {
  title: 'Vyhledat aktualizace',
  checking: 'Zjišťování nejnovější verze na GitHubu…',
  upToDate: (v: string) => `Máte nejnovější verzi (${v}).`,
  available: (v: string) => `Verze ${v} je k dispozici.`,
  yours: (v: string) => `Máte verzi ${v}.`,
  published: (date: string) => `Zveřejněno ${date}.`,
  notes: 'Poznámky k vydání',
  notesCut: '(zkráceno – úplné poznámky jsou na stránce vydání)',
  skipped: 'Tuto verzi jste se rozhodli přeskočit.',
  failed: 'Vyhledání aktualizací se nezdařilo.',
  privacy: 'Jeden požadavek na GitHub, žádné osobní údaje.',
  openPage: 'Otevřít stránku vydání',
  skip: 'Přeskočit tuto verzi',
  unskip: 'Znovu připomínat',
  retry: 'Zkusit znovu',
  close: 'Zavřít',
  hint: (v: string) => `Files and Folders ${v} je k dispozici.`,
  details: 'Podrobnosti…',
  dismiss: 'Skrýt',
  aboutCheck: 'Vyhledat aktualizace',
};
