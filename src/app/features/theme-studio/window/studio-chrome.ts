import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { applicableToken, completeTokens } from '../../../core/theme/theme-logic';

/**
 * The studio's own look (design 084 E8): the plain built-in light or dark scheme, chosen
 * by the draft's light/dark switch – never by its colours. So the tool stays readable
 * whatever the draft looks like, and does not flip while a colour is dragged.
 */
export function applyChrome(doc: Document, dark: boolean): void {
  const root = doc.documentElement;
  for (const [name, value] of Object.entries(completeTokens(dark ? DARK : LIGHT, LIGHT, DARK))) {
    if (applicableToken(name, value)) {
      root.style.setProperty(name, value);
    }
  }
  root.dataset['theme'] = dark ? 'dark' : 'light';
  root.style.colorScheme = dark ? 'dark' : 'light';
}
