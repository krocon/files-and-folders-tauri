import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Llwybr byr: ${keys}`,
  inDialogs: 'Mewn deialogau',
  enterKey: 'Y prif fotwm (yr un lliwgar ar y dde) – hefyd o faes testun neu flwch ticio',
  escKey: 'Canslo neu gau; bydd rhestr neu ddewislen agored y tu mewn yn cau’n gyntaf',
  modKey: 'Botymau eraill: mae pob un yn dangos ei lwybr byr',
  modShiftKey: 'Botymau na ellir eu dadwneud megis “Dileu’n barhaol” – byth gydag Enter',
};
