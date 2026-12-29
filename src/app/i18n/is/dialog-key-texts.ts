import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the dialog keys (057). */
export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  /** Tooltip of a dialog button with a key, e.g. "Shortcut: ⌘⇧D". */
  shortcut: (keys: string) => `Flýtilykill: ${keys}`,
  /** Section "In dialogs" of the ⌨ shortcuts dialog. */
  inDialogs: 'Í samskiptagluggum',
  enterKey: 'Aðalhnappur (litaði hnappurinn til hægri) – líka úr textareit eða gátreit',
  escKey: 'Hætta við eða loka; opinn listi eða valmynd í glugganum lokast fyrst',
  modKey: 'Aðrir hnappar: hver þeirra sýnir flýtilykilinn sinn',
  modShiftKey: 'Óafturkræfir hnappar eins og „Eyða varanlega“ – aldrei með Enter',
};
