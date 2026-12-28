import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the built-in editor's window (design 090). */
export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Filens text',
  opening: 'Öppnar redigeraren …',
  retry: 'Försök igen',
  save: 'Spara',
  saving: 'Sparar …',
  readOnly: 'Skrivskyddad',
  lossy: (encoding: string) =>
    `Vissa byte i den här filen är inte giltiga i ${encoding}. De skulle gå förlorade om filen sparades, därför är den skrivskyddad – välj den kodning den skrevs i.`,
  changed: 'Ett annat program har ändrat den här filen.',
  gone: 'Den här filen finns inte längre.',
  reload: 'Läs in igen',
  keepMine: 'Behåll min text',
  dismiss: 'Dölj meddelandet',
  saveAsUtf8: 'Spara som UTF-8',
  position: (line: number, column: number) => `Rad ${line}, kol ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 markerat' : `${chars} markerade`),
  encoding: (name: string) => `Kodning: ${name}`,
  readAs: 'Läs in igen som',
  saveAs: 'Spara som',
  lineEnding: 'Radslut',
  mixed: (kind: string) => `${kind} (blandat)`,
  wrap: 'Radbryt',
  closeTitle: 'Vill du spara ändringarna?',
  closeMessage: (name: string) => `”${name}” har ändringar som inte har sparats.`,
  dontSave: 'Spara inte',
  keepEditing: 'Fortsätt redigera',
  conflictTitle: 'Filen har ändrats',
  conflictMessage: (name: string) =>
    `Ett annat program har ändrat eller tagit bort ”${name}” efter att du öppnade filen. Om du skriver över ersätts den versionen med din; om du läser in igen går dina ändringar förlorade.`,
  overwrite: 'Skriv över',
  reloadTitle: 'Vill du förkasta dina ändringar?',
  reloadMessage: (name: string) =>
    `Om du läser in ”${name}” igen går de ändringar du inte har sparat förlorade.`,
};
