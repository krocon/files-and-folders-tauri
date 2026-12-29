import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Sneltoets: ${keys}`,
  inDialogs: 'In dialoogvensters',
  enterKey: 'Hoofdknop (de gekleurde rechts) – ook vanuit een tekstveld of selectievakje',
  escKey: 'Annuleren of sluiten; een geopende lijst of een geopend menu sluit eerst',
  modKey: 'Andere knoppen: elke knop toont zijn sneltoets',
  modShiftKey: 'Onomkeerbare knoppen zoals “Definitief verwijderen” – nooit met Enter',
};
