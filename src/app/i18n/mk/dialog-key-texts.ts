import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Кратенка: ${keys}`,
  inDialogs: 'Во дијалози',
  enterKey: 'Главно копче (обоеното десно) – и од текстуално поле или поле за избор',
  escKey: 'Откажува или затвора; прво се затвора отворен список или мени во дијалогот',
  modKey: 'Други копчиња: секое ја покажува својата кратенка',
  modShiftKey: 'Неповратни копчиња како „Избриши трајно“ – никогаш со Enter',
};
