import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Sem ligação ao servidor. A tentar novamente…',
  lost: 'O servidor foi reiniciado. Carregue a página novamente para continuar.',
  reload: 'Recarregar',
  noAnswer: 'Sem ligação ao servidor.',
  badAnswer: (status: number) => `Sem ligação ao servidor (HTTP ${status}).`,
  password: 'O servidor pede novamente a palavra-passe. Recarregue a página.',
  wait: 'Demasiadas palavras-passe erradas – aguarde um minuto e tente novamente.',
};
