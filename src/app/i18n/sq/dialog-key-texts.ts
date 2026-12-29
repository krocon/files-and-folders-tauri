import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Shkurtorja: ${keys}`,
  inDialogs: 'Në dialogë',
  enterKey:
    'Butoni kryesor (ai me ngjyrë në të djathtë) – edhe nga një fushë teksti ose kuti zgjedhjeje',
  escKey: 'Anulo ose mbyll; një listë ose meny e hapur brenda mbyllet e para',
  modKey: 'Butonat e tjerë: secili e tregon shkurtoren e vet',
  modShiftKey: 'Butona të pakthyeshëm si „Fshi përgjithmonë“ – kurrë me Enter',
};
