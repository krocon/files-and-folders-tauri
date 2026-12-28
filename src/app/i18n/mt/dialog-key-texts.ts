import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Shortcut: ${keys}`,
  inDialogs: 'Fid-djalogi',
  enterKey:
    'Il-buttuna prinċipali (dik bil-kulur, fuq il-lemin) – anke minn kamp tat-test jew kaxxa tal-immarkar',
  escKey: 'Ikkanċella jew agħlaq; lista jew menu miftuħ ġewwa jingħalaq l-ewwel',
  modKey: 'Buttuni oħra: kull waħda turi x-shortcut tagħha',
  modShiftKey:
    'Buttuni li ma jistgħux jitreġġgħu lura, bħal “Ħassar b’mod permanenti” – qatt b’Enter',
};
