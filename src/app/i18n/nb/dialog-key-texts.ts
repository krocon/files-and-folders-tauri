import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Hurtigtast: ${keys}`,
  inDialogs: 'I dialoger',
  enterKey: 'Hovedknappen (den fargede til høyre) – også fra et tekstfelt eller en avkrysningsboks',
  escKey: 'Avbryt eller lukk; en åpen liste eller meny i dialogen lukkes først',
  modKey: 'Andre knapper: hver av dem viser hurtigtasten sin',
  modShiftKey: 'Knapper som ikke kan angres, som «Slett permanent» – aldri med Enter',
};
