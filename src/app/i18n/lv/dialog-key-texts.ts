import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Īsinājumtaustiņš: ${keys}`,
  inDialogs: 'Dialoglodziņos',
  enterKey: 'Galvenā poga (krāsainā labajā pusē) – arī no teksta lauka vai izvēles rūtiņas',
  escKey: 'Atcelt vai aizvērt; ja iekšā ir atvērts saraksts vai izvēlne, vispirms aizver to',
  modKey: 'Citas pogas: uz katras ir redzams tās īsinājumtaustiņš',
  modShiftKey: 'Neatgriezenisku darbību pogas, piemēram, „Dzēst neatgriezeniski” – nekad ar Enter',
};
