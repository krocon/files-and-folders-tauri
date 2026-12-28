import { computed, signal } from '@angular/core';
import { Language, LanguagePack, LANGUAGES, matchLanguage } from './languages';

/**
 * Runtime i18n without a library (designs 015 E5, 091). English is the source and always
 * there; the texts of the other languages are loaded when they are chosen ({@link useLanguage}).
 * A catalog is a typed object of strings and functions. {@link translatable} returns a proxy
 * that reads the language signal on every access – templates and `computed`s follow a
 * language switch without a reload, and components keep `readonly t = XX_TEXTS`.
 */
export type { Language } from './languages';
export type TranslatedLanguage = Exclude<Language, 'en'>;

/** Same keys and signatures as the English catalog, strings widened. */
export type Translation<T> = T extends (...args: infer A) => infer R
  ? (...args: A) => Translation<R>
  : T extends string
    ? string
    : T extends readonly (infer E)[]
      ? readonly Translation<E>[]
      : T extends object
        ? { readonly [K in keyof T]: Translation<T[K]> }
        : T;

/** Like {@link Translation}, but any key may be missing: English is shown for it (091 E3). */
export type PartialTranslation<T> = T extends
  string | readonly unknown[] | ((...args: never[]) => unknown)
  ? Translation<T>
  : T extends object
    ? { readonly [K in keyof T]?: PartialTranslation<T[K]> }
    : Translation<T>;

const current = signal<Language>('en');

/** The UI language (reactive). */
export const language = current.asReadonly();

const packs = new Map<Language, LanguagePack>([['en', {}]]);
let wanted: Language = 'en';

/** Switches at once; the texts must be there ({@link useLanguage} loads them first). */
export function setLanguage(lang: Language): void {
  if (!packs.has(lang)) {
    throw new Error(`The texts of "${lang}" are not loaded`);
  }
  wanted = lang;
  current.set(lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

/**
 * Loads the texts of `lang` if needed and switches to it. The last call wins; if the texts
 * cannot be loaded it rejects and the language stays as it is.
 */
export async function useLanguage(lang: Language): Promise<void> {
  wanted = lang;
  if (!packs.has(lang)) {
    const { default: pack } = await LANGUAGES[lang].load();
    packs.set(lang, pack);
  }
  if (wanted === lang) {
    setLanguage(lang);
  }
}

/** For specs: the next {@link useLanguage} loads the texts again. */
export function forgetLanguage(lang: Language): void {
  if (lang !== 'en') {
    packs.delete(lang);
  }
}

function systemLocales(): readonly string[] {
  if (typeof navigator === 'undefined') {
    return [];
  }
  return navigator.languages?.length ? navigator.languages : [navigator.language];
}

/** The language of the system: first preferred supported language, else English. */
export function systemLanguage(locales: readonly string[] = systemLocales()): Language {
  for (const tag of locales) {
    const matched = matchLanguage(tag);
    if (matched) {
      return matched;
    }
  }
  return 'en';
}

/**
 * Locale for `Intl` (dates, numbers, plurals): the system locale if it is in the UI
 * language (keeps the region: `de-AT`, `en-GB`), else the UI language with the
 * system's region (`en-DE`: English words, German date order), else the language.
 */
export function localeFor(lang: Language, locales: readonly string[] = systemLocales()): string {
  const sys = locales[0] ?? '';
  // not only the same base: `sr-Latn-RS` has the wrong script for `sr`
  if (matchLanguage(sys) === lang && supported(sys)) {
    return sys;
  }
  const own = LANGUAGES[lang].locale;
  const region = sys.split('-').find((p, i) => i > 0 && /^[A-Za-z]{2}$/.test(p));
  const mixed = region ? `${lang}-${region.toUpperCase()}` : '';
  return mixed && own.startsWith(lang) && supported(mixed) ? mixed : own;
}

function supported(tag: string): boolean {
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([tag]).length > 0;
  } catch {
    return false;
  }
}

/** The `Intl` locale of the current language (reactive). */
export const locale = computed(() => localeFor(current()));

/** All catalogs in English (completeness test). */
export const CATALOGS = new Map<string, object>();
/** Names of the phrase books: keyed by the English text (long label lists, e.g. colour tokens). */
export const PHRASEBOOKS = new Set<string>();

const isPlain = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** `tr` with everything it lacks taken from `en`, also inside of objects. */
function filled(en: Record<string, unknown>, tr: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...tr };
  for (const [key, source] of Object.entries(en)) {
    // not `tr[key]` alone: every object has a `valueOf`
    const own = Object.hasOwn(tr, key) ? tr[key] : undefined;
    if (own === undefined) {
      out[key] = source;
    } else if (isPlain(source) && isPlain(own)) {
      out[key] = filled(source, own);
    }
  }
  return out;
}

/** A catalog that follows the language; what a translation lacks is English. */
export function translatable<T extends object>(name: string, en: T): Translation<T> {
  CATALOGS.set(name, en);
  let last: { readonly own: object; readonly texts: object } | null = null;
  const texts = (): object => {
    const own = packs.get(current())?.[name];
    if (!own) {
      return en;
    }
    if (last?.own !== own) {
      last = { own, texts: filled(en as Record<string, unknown>, own as Record<string, unknown>) };
    }
    return last.texts;
  };
  return new Proxy(en, {
    get: (_, prop, receiver) => Reflect.get(texts(), prop, receiver),
  }) as unknown as Translation<T>;
}

/** Translates an English text through a phrase book (reactive); unknown texts stay English. */
export function phrasebook(name: string): (en: string) => string {
  PHRASEBOOKS.add(name);
  return (en) => {
    const own = packs.get(current())?.[name] as Record<string, string> | undefined;
    return own && Object.hasOwn(own, en) ? own[en] : en;
  };
}

const pluralRules = computed(() => new Intl.PluralRules(locale()));

/** `one` / `few` / `many` / `other` for `n` in the current language. */
export function plural(n: number): Intl.LDMLPluralRule {
  return pluralRules().select(n);
}
