import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Kiirklahv: ${keys}`,
  inDialogs: 'Dialoogides',
  enterKey: 'Põhinupp (paremal, värviline) – ka tekstiväljalt või märkeruudult',
  escKey: 'Loobu või sule; kõigepealt sulgub selles avatud loend või menüü',
  modKey: 'Muud nupud: igaühe kiirklahv on nupul näha',
  modShiftKey:
    'Nupud, mille mõju ei saa tagasi võtta, nt „Kustuta jäädavalt” – mitte kunagi Enteriga',
};
