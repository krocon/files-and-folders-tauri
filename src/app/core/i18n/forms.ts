import { Language, LANGUAGES } from './languages';

/** The forms of a word by number; a form that is not given is `other`. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { readonly other: string };

/** Picks the form for a number by the rules of `lang` (design 091 E6): `forms('sl')(2, {…})`. */
export function forms(lang: Language): (n: number, words: PluralForms) => string {
  let rules: Intl.PluralRules | undefined;
  return (n, words) =>
    words[(rules ??= new Intl.PluralRules(LANGUAGES[lang].locale)).select(n)] ?? words.other;
}
