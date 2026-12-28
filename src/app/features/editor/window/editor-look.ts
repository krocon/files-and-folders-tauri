import { blend, contrastRatio, Rgba } from '../../../core/theme/color';
import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { fixContrast, formatColor } from '../../../core/theme/contrast-fix';
import { ContrastPair, resolveColor, tokenValueOk } from '../../../core/theme/theme-logic';

type Colors = Readonly<Record<string, string>>;

/** The colours of code in editlicious' own schemes "paper" (light) and "one" (dark). */
const LIGHT_SYNTAX: Colors = {
  comment: '#8a8f98',
  string: '#2f7d32',
  keyword: '#8e44ad',
  number: '#b5532b',
  constant: '#b5532b',
  type: '#1f6fb2',
  function: '#0b6e8c',
  tag: '#1f6fb2',
  attribute: '#8a6d00',
  operator: '#6b6f78',
  punct: '#6b6f78',
  heading: '#1f6fb2',
  code: '#b5532b',
  link: '#2f6fdf',
  invalid: '#b42318',
  inserted: '#2f7d32',
  deleted: '#b42318',
  changed: '#8a6d00',
  'log-error': '#c62828',
  'log-warning': '#b26a00',
  'log-info': '#1f6fb2',
  'log-debug': '#8a8f98',
};
const DARK_SYNTAX: Colors = {
  comment: '#6b7280',
  string: '#a5d6a7',
  keyword: '#c792ea',
  number: '#f78c6c',
  constant: '#f78c6c',
  type: '#82aaff',
  function: '#7fd1e8',
  tag: '#82aaff',
  attribute: '#ffcb6b',
  operator: '#89ddff',
  punct: '#8f96a3',
  heading: '#82aaff',
  code: '#f78c6c',
  link: '#8fbcff',
  invalid: '#f97066',
  inserted: '#a5d6a7',
  deleted: '#f97066',
  changed: '#ffcb6b',
  'log-error': '#ff6b6b',
  'log-warning': '#ffb74d',
  'log-info': '#82aaff',
  'log-debug': '#6b7280',
};

/** Bars, lists and dialogs of the component ← tokens of the app. */
const FRAME: Colors = {
  '--color-bg': '--color-footer-bg',
  '--color-surface': '--color-dialog-bg',
  '--color-surface-2': '--color-button-bg',
  '--color-text': '--color-dialog-text',
  '--color-text-muted': '--color-dialog-text',
  '--color-border': '--color-dialog-border',
  '--color-accent': '--color-button-primary-bg',
  '--color-accent-text': '--color-button-primary-text',
  '--color-focus': '--color-dialog-focus',
  '--color-error': '--color-dialog-danger-text',
  '--color-warning': '--color-dialog-danger-text',
  '--color-backdrop': '--color-backdrop',
  '--color-hover': '--color-button-bg',
};

/** The background never moves: the names are those `fixContrast` protects. */
const BG = '--color-list-bg';
const TEXT_RATIO = 4.5;
const LINE_RATIO = 3;

/**
 * The variables of `<editlicious-editor scheme="none">` for a colour scheme of the app
 * (design 090 E8): text and background of the file list, the frame as in dialogs, and the
 * colours of code moved just far enough to be readable on that background. Pure.
 */
export function editorLook(tokens: Colors, dark: boolean): Record<string, string> {
  const base = (dark ? DARK : LIGHT).tokens;
  const color = (name: string): Rgba =>
    resolveColor(name, tokens) ?? resolveColor(name, base) ?? { r: 128, g: 128, b: 128, a: 1 };
  const bg = blend(color(BG), color('--color-bg'));

  const syntax = Object.entries(dark ? DARK_SYNTAX : LIGHT_SYNTAX);
  const wanted: Record<string, string> = {
    [BG]: formatColor(bg),
    '--ed-text': formatColor(color('--color-list-text')),
    '--ed-gutter-text': formatColor(color('--color-muted')),
    '--ed-caret': formatColor(color('--color-accent')),
  };
  for (const [kind, value] of syntax) {
    wanted[`--syn-${kind}`] = value;
  }
  const pairs = Object.keys(wanted)
    .filter((fg) => fg !== BG)
    .map((fg): ContrastPair => ({
      fg,
      bg: BG,
      label: fg,
      min: fg === '--ed-gutter-text' || fg === '--ed-caret' ? LINE_RATIO : TEXT_RATIO,
    }));
  const { [BG]: background, ...out } = fixContrast(wanted, pairs).tokens;
  out['--ed-bg'] = out['--ed-gutter-bg'] = background;
  out['--syn-variable'] = out['--ed-gutter-text-active'] = out['--ed-text'];

  const text = resolveColor('--ed-text', out)!;
  const veil = (name: string, alpha: number) => formatColor(veilOf(color(name), alpha, text, bg));
  out['--ed-selection'] = veil('--color-accent', 0.35);
  out['--ed-selection-inactive'] = veil('--color-muted', 0.25);
  out['--ed-current-line'] = veil('--color-muted', 0.1);
  out['--ed-search-match'] = veil('--color-search-hit', 0.6);
  out['--ed-search-current'] = veil('--color-search-hit', 1);
  out['--ed-whitespace'] = out['--ed-indent-guide'] = formatColor({
    ...color('--color-muted'),
    a: 0.3,
  });
  out['--ed-scrollbar'] = formatColor({ ...color('--color-scrollbar-thumb'), a: 0.7 });
  out['--ed-scrollbar-hover'] = formatColor(color('--color-scrollbar-thumb'));

  for (const [name, token] of Object.entries(FRAME)) {
    out[name] = formatColor(color(token));
  }
  const shadow = tokens['--shadow-popup'];
  if (shadow && !shadow.includes('var(') && tokenValueOk('--shadow-popup', shadow)) {
    out['--shadow-popup'] = shadow;
  }
  return out;
}

/** `color` as a tint behind the text, as strong as the text on it stays readable. */
function veilOf(color: Rgba, alpha: number, text: Rgba, bg: Rgba): Rgba {
  for (let a = alpha; a > 0.02; a -= 0.02) {
    const tint = { ...color, a };
    if (contrastRatio(text, blend(tint, bg)) >= TEXT_RATIO + 0.05) {
      return tint;
    }
  }
  return { ...color, a: 0 };
}
