import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Пречица: ${keys}`,
  inDialogs: 'У дијалозима',
  enterKey: 'Главно дугме (обојено, десно) – ради и из поља за текст или поља за потврду',
  escKey: 'Отказује или затвара; отворен списак или мени у дијалогу затвара се први',
  modKey: 'Остала дугмад: свако приказује своју пречицу',
  modShiftKey: 'Неповратна дугмад као што је „Трајно избриши“ – никада са Enter',
};
