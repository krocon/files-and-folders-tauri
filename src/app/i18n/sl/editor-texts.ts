import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Besedilo datoteke',
  opening: 'Odpiranje urejevalnika …',
  retry: 'Poskusi znova',
  save: 'Shrani',
  saving: 'Shranjevanje …',
  readOnly: 'Samo za branje',
  lossy: (encoding) =>
    `Nekateri bajti te datoteke v kodiranju ${encoding} nimajo pomena. Pri shranjevanju bi se izgubili, zato je datoteka samo za branje – izberite kodiranje, v katerem je bila zapisana.`,
  changed: 'To datoteko je spremenil drug program.',
  gone: 'Ta datoteka ne obstaja več.',
  reload: 'Znova naloži',
  keepMine: 'Obdrži moje besedilo',
  dismiss: 'Skrij sporočilo',
  saveAsUtf8: 'Shrani kot UTF-8',
  position: (line, column) => `Vrst. ${line}, stolp. ${column}`,
  selected: (chars) =>
    counted({ one: 'izbran', two: 'izbrana', few: 'izbrani', other: 'izbranih' })(chars),
  encoding: (name) => `Kodiranje: ${name}`,
  readAs: 'Znova preberi kot',
  saveAs: 'Shrani kot',
  lineEnding: 'Konci vrstic',
  mixed: (kind) => `${kind} (mešano)`,
  wrap: 'Prelomi vrstice',
  closeTitle: 'Želite shraniti spremembe?',
  closeMessage: (name) => `V datoteki »${name}« so spremembe, ki niso shranjene.`,
  dontSave: 'Ne shrani',
  keepEditing: 'Nadaljuj urejanje',
  conflictTitle: 'Datoteka se je spremenila',
  conflictMessage: (name) =>
    `Drug program je spremenil ali izbrisal datoteko »${name}«, potem ko ste jo odprli. Če jo prepišete, vaša različica zamenja njegovo; če jo znova naložite, svoje spremembe zavržete.`,
  overwrite: 'Prepiši',
  reloadTitle: 'Želite zavreči svoje spremembe?',
  reloadMessage: (name) =>
    `Če datoteko »${name}« znova preberete, zavržete spremembe, ki jih niste shranili.`,
};
