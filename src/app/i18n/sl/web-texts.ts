import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Ni povezave s strežnikom. Poskušanje znova…',
  lost: 'Strežnik je bil znova zagnan. Za nadaljevanje znova naložite stran.',
  reload: 'Znova naloži',
  noAnswer: 'Ni povezave s strežnikom.',
  badAnswer: (status) => `Ni povezave s strežnikom (HTTP ${status}).`,
  password: 'Strežnik znova zahteva geslo. Znova naložite stran.',
  wait: 'Preveč napačnih gesel – počakajte minuto in nato poskusite znova.',
};
