import type { Translation } from '../../core/i18n/i18n';
import type { DIALOG_KEY_EN } from './dialog-key-texts';

/** Polskie teksty klawiszy w oknach dialogowych (057). */
export const DIALOG_KEY_PL: Translation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys) => `Skrót: ${keys}`,
  inDialogs: 'W oknach dialogowych',
  enterKey: 'Przycisk główny (kolorowy po prawej) – także z pola tekstowego lub pola wyboru',
  escKey: 'Anuluj lub zamknij; otwarta lista lub menu w środku zamyka się jako pierwsze',
  modKey: 'Pozostałe przyciski: każdy pokazuje swój skrót',
  modShiftKey: 'Nieodwracalne przyciski, takie jak „Usuń trwale” – nigdy za pomocą Enter',
};
