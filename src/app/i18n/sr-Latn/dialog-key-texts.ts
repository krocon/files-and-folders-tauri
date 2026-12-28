// Made from ../sr/dialog-key-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Prečica: ${keys}`,
  inDialogs: 'U dijalozima',
  enterKey: 'Glavno dugme (obojeno, desno) – radi i iz polja za tekst ili polja za potvrdu',
  escKey: 'Otkazuje ili zatvara; otvoren spisak ili meni u dijalogu zatvara se prvi',
  modKey: 'Ostala dugmad: svako prikazuje svoju prečicu',
  modShiftKey: 'Nepovratna dugmad kao što je „Trajno izbriši“ – nikada sa Enter',
};
