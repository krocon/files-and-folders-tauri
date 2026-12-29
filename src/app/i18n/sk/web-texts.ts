import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts only the browser version has; Rust's messages come through `describeFsError`. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Bez spojenia so serverom. Skúša sa znova…',
  lost: 'Server bol reštartovaný. Ak chcete pokračovať, načítajte stránku znova.',
  reload: 'Načítať znova',
  noAnswer: 'Bez spojenia so serverom.',
  badAnswer: (status: number) => `Bez spojenia so serverom (HTTP ${status}).`,
  password: 'Server znova žiada heslo. Načítajte stránku znova.',
  wait: 'Príliš veľa nesprávnych hesiel – počkajte minútu a skúste to znova.',
};
