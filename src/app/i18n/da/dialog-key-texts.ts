import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Genvej: ${keys}`,
  inDialogs: 'I dialoger',
  enterKey: 'Hovedknap (den farvede til højre) – også fra et tekstfelt eller afkrydsningsfelt',
  escKey: 'Annullér eller luk; en åben liste eller menu i dialogen lukkes først',
  modKey: 'Andre knapper: hver af dem viser sin genvej',
  modShiftKey: 'Knapper, der ikke kan fortrydes, f.eks. ”Slet permanent” – aldrig med Enter',
};
