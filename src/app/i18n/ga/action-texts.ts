import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Mapa eochracha réamhshocraithe',
  shortcutFile: 'Comhad aicearraí',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: ní aicearra bailí é “${raw}” le haghaidh ${id}.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: tá “${raw}” le haghaidh ${id} in áirithe agus rinneadh neamhaird de.`,
  unknownDefault: (id: string) => `Mapa eochracha réamhshocraithe: gníomh anaithnid ${id}.`,
  unknownOverride: (id: string) =>
    `Comhad aicearraí: rinneadh neamhaird den ghníomh anaithnid ${id}.`,
  conflict: (s: string, owner: string, id: string) =>
    `Tá an t-aicearra ${s} in úsáid ag ${owner} agus ag ${id}; coinníonn ${owner} é.`,
  chordBlocked: (first: string, s: string) =>
    `Cuireann an t-aicearra ${first} bac ar an gcorda ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: níl an t-aicearra “${shortcut}” bailí.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: tá an t-aicearra ${shortcut} in úsáid cheana ag “${owner}”.`,
  comingIn: (label: string, prompt: string) => `${label} – le teacht i leid ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Níorbh fhéidir na haicearraí méarchláir a lódáil: ${message}`,
  saveFailed: (message: string) => `Níorbh fhéidir na haicearraí méarchláir a shábháil: ${message}`,
  menuFailed: (message: string) => `Roghchlár: ${message}`,
  jobsUnavailable: (message: string) => `Níl tascanna ar fáil: ${message}`,
  themesLoadFailed: (message: string) =>
    `Níorbh fhéidir na scéimeanna dathanna a lódáil: ${message}`,
  themesSaveFailed: (message: string) =>
    `Níorbh fhéidir na scéimeanna dathanna a shábháil: ${message}`,
  cancel: 'Cealaigh',
};
