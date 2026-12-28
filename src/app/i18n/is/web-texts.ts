import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Engin tenging við þjóninn. Reyni aftur…',
  lost: 'Þjónninn var endurræstur. Endurlestu síðuna til að halda áfram.',
  reload: 'Endurlesa',
  noAnswer: 'Engin tenging við þjóninn.',
  badAnswer: (status: number) => `Engin tenging við þjóninn (HTTP ${status}).`,
  password: 'Þjónninn biður aftur um lykilorðið. Endurlestu síðuna.',
  wait: 'Of mörg röng lykilorð – bíddu í eina mínútu og reyndu svo aftur.',
};
