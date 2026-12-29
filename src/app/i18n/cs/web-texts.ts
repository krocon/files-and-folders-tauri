import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texty, které má jen verze v prohlížeči. */
export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Žádné spojení se serverem. Zkouší se znovu…',
  lost: 'Server byl restartován. Chcete-li pokračovat, načtěte stránku znovu.',
  reload: 'Načíst znovu',
  noAnswer: 'Žádné spojení se serverem.',
  badAnswer: (status: number) => `Žádné spojení se serverem (HTTP ${status}).`,
  password: 'Server znovu vyžaduje heslo. Načtěte stránku znovu.',
  wait: 'Příliš mnoho nesprávných hesel – počkejte minutu a zkuste to znovu.',
};
