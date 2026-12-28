import { onTestFinished, vi } from 'vitest';
import { forgetLanguage, setLanguage } from '../app/core/i18n/i18n';
import { Language, LanguageInfo, LANGUAGES } from '../app/core/i18n/languages';

/**
 * Other texts (or a failure) for `lang` until the test ends. The specs share one module: without
 * tidying up, the next one would find these instead of the real ones.
 */
export function fakeLanguage(lang: Language, load: LanguageInfo['load']) {
  forgetLanguage(lang);
  const spy = vi.spyOn(LANGUAGES[lang], 'load').mockImplementation(load);
  onTestFinished(() => {
    spy.mockRestore();
    setLanguage('en');
    forgetLanguage(lang);
  });
  return spy;
}
