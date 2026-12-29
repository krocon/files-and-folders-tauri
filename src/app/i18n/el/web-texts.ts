import type { WEB_EN } from '../../../web/web-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const web: PartialTranslation<typeof WEB_EN> = {
  interrupted: 'Δεν υπάρχει σύνδεση με τον διακομιστή. Γίνεται νέα προσπάθεια…',
  lost: 'Ο διακομιστής επανεκκινήθηκε. Φορτώστε ξανά τη σελίδα για να συνεχίσετε.',
  reload: 'Επαναφόρτωση',
  noAnswer: 'Δεν υπάρχει σύνδεση με τον διακομιστή.',
  badAnswer: (status: number) => `Δεν υπάρχει σύνδεση με τον διακομιστή (HTTP ${status}).`,
  password: 'Ο διακομιστής ζητά ξανά τον κωδικό πρόσβασης. Επαναφορτώστε τη σελίδα.',
  wait: 'Πάρα πολλοί λάθος κωδικοί πρόσβασης – περιμένετε ένα λεπτό και δοκιμάστε ξανά.',
};
