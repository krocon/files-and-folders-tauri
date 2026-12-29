import type { ACTION_EN } from '../../core/actions/action-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const actionMessages: PartialTranslation<typeof ACTION_EN> = {
  defaultKeymap: 'Map bysellau rhagosodedig',
  shortcutFile: 'Ffeil llwybrau byr',
  invalidShortcut: (source: string, raw: string, action: string) =>
    `${source}: nid yw “${raw}” ar gyfer “${action}” yn llwybr byr dilys.`,
  reservedShortcut: (source: string, shortcut: string, action: string) =>
    `${source}: mae ${shortcut} ar gyfer “${action}” wedi’i neilltuo ac fe’i hanwybyddwyd.`,
  unknownDefault: (id: string) => `Map bysellau rhagosodedig: gweithred anhysbys “${id}”.`,
  unknownOverride: (id: string) => `Ffeil llwybrau byr: anwybyddwyd y weithred anhysbys “${id}”.`,
  conflict: (s: string, owner: string, action: string) =>
    `Mae dwy weithred yn defnyddio’r llwybr byr ${s}: “${owner}”, “${action}”; “${owner}” sy’n ei gadw.`,
  chordWins: (s: string, action: string, chord: string, owner: string) =>
    `Nid yw ${s} ar gyfer “${action}” yn cael unrhyw effaith: mae’n dechrau ${chord} (“${owner}”).`,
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
