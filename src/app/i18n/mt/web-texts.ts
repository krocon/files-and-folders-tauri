import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'M’hemmx konnessjoni mas-server. Qed jerġa’ jipprova…',
  lost: 'Is-server reġa’ nbeda. Erġa’ għabbi l-paġna biex tkompli.',
  reload: 'Erġa’ għabbi',
  noAnswer: 'M’hemmx konnessjoni mas-server.',
  badAnswer: (status: number) => `M’hemmx konnessjoni mas-server (HTTP ${status}).`,
  password: 'Is-server qed jerġa’ jitlob il-password. Erġa’ għabbi l-paġna.',
  wait: 'Wisq passwords ħżiena – stenna minuta, imbagħad erġa’ pprova.',
};
