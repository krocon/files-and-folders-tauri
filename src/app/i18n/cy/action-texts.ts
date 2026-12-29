import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Map bysellau rhagosodedig',
  shortcutFile: 'Ffeil llwybrau byr',
  invalidShortcut: (source: string, raw: string, id: string) =>
    `${source}: nid yw “${raw}” ar gyfer ${id} yn llwybr byr dilys.`,
  reservedShortcut: (source: string, raw: string, id: string) =>
    `${source}: mae “${raw}” ar gyfer ${id} wedi’i gadw i’r system ac fe’i hanwybyddwyd.`,
  unknownDefault: (id: string) => `Map bysellau rhagosodedig: gweithred anhysbys ${id}.`,
  unknownOverride: (id: string) => `Ffeil llwybrau byr: anwybyddwyd y weithred anhysbys ${id}.`,
  conflict: (s: string, owner: string, id: string) =>
    `Mae dwy weithred yn defnyddio’r llwybr byr ${s}: ${owner}, ${id}; mae’n aros gyda ${owner}.`,
  chordBlocked: (first: string, s: string) =>
    `Mae’r llwybr byr ${first} yn rhwystro’r cyfuniad ${s}.`,
  extraInvalid: (label: string, shortcut: string) =>
    `${label}: nid yw’r llwybr byr “${shortcut}” yn ddilys.`,
  extraTaken: (label: string, shortcut: string, owner: string) =>
    `${label}: mae “${owner}” eisoes yn defnyddio’r llwybr byr ${shortcut}.`,
  comingIn: (label: string, prompt: string) => `${label} – yn dod ym mhrompt ${prompt}.`,
  failed: (label: string, message: string) => `${label}: ${message}`,
  loadFailed: (message: string) => `Methwyd llwytho’r llwybrau byr bysellfwrdd: ${message}`,
  saveFailed: (message: string) => `Methwyd cadw’r llwybrau byr bysellfwrdd: ${message}`,
  menuFailed: (message: string) => `Dewislen: ${message}`,
  jobsUnavailable: (message: string) => `Nid yw tasgau ar gael: ${message}`,
  themesLoadFailed: (message: string) => `Methwyd llwytho’r cynlluniau lliw: ${message}`,
  themesSaveFailed: (message: string) => `Methwyd cadw’r cynlluniau lliw: ${message}`,
  cancel: 'Canslo',
};
