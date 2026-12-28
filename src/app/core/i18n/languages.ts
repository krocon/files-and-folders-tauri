/** Texts of one language: catalog name → its texts (what is missing stays English). */
export type LanguagePack = Readonly<Record<string, object>>;

export interface LanguageInfo {
  /** Its own name, as the settings show it. */
  readonly name: string;
  /** For `Intl` when the system names no region (BCP 47). */
  readonly locale: string;
  readonly load: () => Promise<{ readonly default: LanguagePack }>;
}

const l = (name: string, locale: string, load: LanguageInfo['load']): LanguageInfo => ({
  name,
  locale,
  load,
});

/**
 * The languages of the UI (design 091), sorted by their own names; each is loaded when it is
 * chosen. The same codes stand in `settings-schema.json` and `theme_studio/messages.rs`.
 */
export const LANGUAGES = {
  bs: l('Bosanski', 'bs-BA', () => import('../../i18n/bs')),
  ca: l('Català', 'ca-ES', () => import('../../i18n/ca')),
  cs: l('Čeština', 'cs-CZ', () => import('../../i18n/cs')),
  // Serbian with the month names of Montenegro; `sr-ME` alone would leave the script open
  cnr: l('Crnogorski', 'sr-Latn-ME', () => import('../../i18n/cnr')),
  cy: l('Cymraeg', 'cy-GB', () => import('../../i18n/cy')),
  da: l('Dansk', 'da-DK', () => import('../../i18n/da')),
  de: l('Deutsch', 'de-DE', () => import('../../i18n/de')),
  et: l('Eesti', 'et-EE', () => import('../../i18n/et')),
  en: l('English', 'en-GB', () => Promise.resolve({ default: {} })),
  es: l('Español', 'es-ES', () => import('../../i18n/es')),
  eu: l('Euskara', 'eu-ES', () => import('../../i18n/eu')),
  fr: l('Français', 'fr-FR', () => import('../../i18n/fr')),
  ga: l('Gaeilge', 'ga-IE', () => import('../../i18n/ga')),
  gl: l('Galego', 'gl-ES', () => import('../../i18n/gl')),
  hr: l('Hrvatski', 'hr-HR', () => import('../../i18n/hr')),
  is: l('Íslenska', 'is-IS', () => import('../../i18n/is')),
  it: l('Italiano', 'it-IT', () => import('../../i18n/it')),
  lv: l('Latviešu', 'lv-LV', () => import('../../i18n/lv')),
  lb: l('Lëtzebuergesch', 'lb-LU', () => import('../../i18n/lb')),
  lt: l('Lietuvių', 'lt-LT', () => import('../../i18n/lt')),
  hu: l('Magyar', 'hu-HU', () => import('../../i18n/hu')),
  mt: l('Malti', 'mt-MT', () => import('../../i18n/mt')),
  nl: l('Nederlands', 'nl-NL', () => import('../../i18n/nl')),
  nb: l('Norsk', 'nb-NO', () => import('../../i18n/nb')),
  pl: l('Polski', 'pl-PL', () => import('../../i18n/pl')),
  pt: l('Português', 'pt-PT', () => import('../../i18n/pt')),
  ro: l('Română', 'ro-RO', () => import('../../i18n/ro')),
  sq: l('Shqip', 'sq-AL', () => import('../../i18n/sq')),
  sk: l('Slovenčina', 'sk-SK', () => import('../../i18n/sk')),
  sl: l('Slovenščina', 'sl-SI', () => import('../../i18n/sl')),
  // not `sr-RS`: its month names are Cyrillic
  'sr-Latn': l('Srpski', 'sr-Latn-RS', () => import('../../i18n/sr-Latn')),
  fi: l('Suomi', 'fi-FI', () => import('../../i18n/fi')),
  sv: l('Svenska', 'sv-SE', () => import('../../i18n/sv')),
  tr: l('Türkçe', 'tr-TR', () => import('../../i18n/tr')),
  el: l('Ελληνικά', 'el-GR', () => import('../../i18n/el')),
  be: l('Беларуская', 'be-BY', () => import('../../i18n/be')),
  bg: l('Български', 'bg-BG', () => import('../../i18n/bg')),
  mk: l('Македонски', 'mk-MK', () => import('../../i18n/mk')),
  ru: l('Русский', 'ru-RU', () => import('../../i18n/ru')),
  sr: l('Српски', 'sr-RS', () => import('../../i18n/sr')),
  uk: l('Українська', 'uk-UA', () => import('../../i18n/uk')),
};

export type Language = keyof typeof LANGUAGES;
export const LANGUAGE_CODES = Object.keys(LANGUAGES) as Language[];

/** Tags a system uses for one of them. */
const ALIASES = new Map<string, Language>([
  ['no', 'nb'],
  ['nn', 'nb'],
  ['mo', 'ro'],
  ['sh', 'sr-Latn'],
  ['sr-me', 'cnr'],
  ['sr-latn-me', 'cnr'],
  ['sr-cyrl-me', 'cnr'],
]);

/** The language for a tag like `de-AT`, `sr-Latn-RS` or `de_DE.UTF-8`. */
export function matchLanguage(tag: string | null | undefined): Language | undefined {
  const parts = (tag ?? '')
    .trim()
    .toLowerCase()
    .replace(/[.@].*$/, '')
    .split(/[-_]/);
  for (; parts.length > 0; parts.pop()) {
    const part = parts.join('-');
    const match = ALIASES.get(part) ?? LANGUAGE_CODES.find((c) => c.toLowerCase() === part);
    if (match) {
      return match;
    }
  }
  return undefined;
}
