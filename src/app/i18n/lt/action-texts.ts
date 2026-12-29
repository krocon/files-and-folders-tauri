import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Numatytieji spartieji klavišai',
  shortcutFile: 'Sparčiųjų klavišų failas',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ (${id}) nėra tinkamas spartusis klavišas.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: „${raw}“ (${id}) yra rezervuotas, todėl jo nepaisyta.`,
  unknownDefault: (id: string) => `Numatytieji spartieji klavišai: nežinomas veiksmas ${id}.`,
  unknownOverride: (id: string) => `Sparčiųjų klavišų failas: nežinomo veiksmo ${id} nepaisyta.`,
  conflict: (s: string, owner: string, id: string) =>
    `Spartųjį klavišą ${s} naudoja ${owner} ir ${id}; jis lieka ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Spartusis klavišas ${first} blokuoja klavišų seką ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: spartusis klavišas „${shortcut}“ netinkamas.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: spartųjį klavišą ${shortcut} jau naudoja „${owner}“.`,
  comingIn: (label: string, prompt: string) => `${label} – dar neįgyvendinta (planas ${prompt}).`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Nepavyko įkelti sparčiųjų klavišų: ${message}`,
  saveFailed: (message: string) => `Nepavyko įrašyti sparčiųjų klavišų: ${message}`,
  menuFailed: (message: string) => `Meniu: ${message}`,
  jobsUnavailable: (message: string) => `Užduotys neprieinamos: ${message}`,
  themesLoadFailed: (message: string) => `Nepavyko įkelti spalvų schemų: ${message}`,
  themesSaveFailed: (message: string) => `Nepavyko įrašyti spalvų schemų: ${message}`,
  cancel: 'Atšaukti',
};
