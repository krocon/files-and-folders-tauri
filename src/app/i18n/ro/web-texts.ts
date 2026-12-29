import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Nu există conexiune cu serverul. Se încearcă din nou…',
  lost: 'Serverul a fost repornit. Reîncărcați pagina pentru a continua.',
  reload: 'Reîncarcă',
  noAnswer: 'Nu există conexiune cu serverul.',
  badAnswer: (status: number) => `Nu există conexiune cu serverul (HTTP ${status}).`,
  password: 'Serverul cere din nou parola. Reîncărcați pagina.',
  wait: 'Prea multe parole greșite – așteptați un minut, apoi încercați din nou.',
};
