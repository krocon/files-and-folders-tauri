import type { Translation } from '../../core/i18n/i18n';
import type { DIALOG_KEY_EN } from './dialog-key-texts';

/** Русские тексты клавиш в диалогах (057). */
export const DIALOG_KEY_RU: Translation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys) => `Сочетание: ${keys}`,
  inDialogs: 'В диалогах',
  enterKey: 'Основная кнопка (выделенная цветом справа) – также из текстового поля или флажка',
  escKey: 'Отмена или закрытие; открытый внутри список или меню закрывается сначала',
  modKey: 'Другие кнопки: на каждой указано её сочетание клавиш',
  modShiftKey:
    'Необратимые кнопки, например «Удалить безвозвратно» – никогда не срабатывают по Enter',
};
