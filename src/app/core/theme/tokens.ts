/**
 * Catalog of the theme tokens (design 013 E2/§3): the one place for the editor,
 * the contrast check and the completeness tests. Values live in
 * `src/styles.css` and the built-in schemes `themes/*.json`.
 */
import { phrasebook } from '../i18n/i18n';
import { THEME_LABELS_DE } from './theme-labels.de';
import { THEME_LABELS_ES } from './theme-labels.es';
import { THEME_LABELS_FR } from './theme-labels.fr';
import { THEME_LABELS_PL } from './theme-labels.pl';
import { THEME_LABELS_RU } from './theme-labels.ru';

export type TokenGroup =
  | 'general'
  | 'list'
  | 'icons'
  | 'activePanel'
  | 'header'
  | 'footer'
  | 'shell'
  | 'dialog'
  | 'scrollbar'
  | 'tooltip'
  | 'usage';

/** `color` gets a colour picker; the others only a text field. */
export type TokenKind = 'color' | 'length' | 'font' | 'shadow';

export interface TokenDef {
  readonly name: string;
  readonly group: TokenGroup;
  readonly label: string;
  /** The English label (search finds it in every language). */
  readonly en?: string;
  readonly kind: TokenKind;
}

/** Token, group and contrast labels by their English text (design 015). */
export const themeLabel = phrasebook('themeLabels', {
  de: THEME_LABELS_DE,
  fr: THEME_LABELS_FR,
  es: THEME_LABELS_ES,
  pl: THEME_LABELS_PL,
  ru: THEME_LABELS_RU,
});

const GROUP_LABELS_EN: Readonly<Record<TokenGroup, string>> = {
  general: 'General',
  list: 'File list',
  icons: 'File icons',
  activePanel: 'Active panel',
  header: 'Panel header and tabs',
  footer: 'Status line and button bar',
  shell: 'Shell',
  dialog: 'Dialogs',
  scrollbar: 'Scrollbar',
  tooltip: 'Tooltip',
  usage: 'Disk usage',
};

/** Group labels in the current language. */
export const GROUP_LABELS: Readonly<Record<TokenGroup, string>> = new Proxy(GROUP_LABELS_EN, {
  get: (target, prop) => themeLabel(Reflect.get(target, prop) as string),
});

/** English group labels (completeness test). */
export const GROUP_LABEL_SOURCES: readonly string[] = Object.values(GROUP_LABELS_EN);

const t = (
  name: string,
  group: TokenGroup,
  label: string,
  kind: TokenKind = 'color',
): TokenDef => ({
  name,
  group,
  get label() {
    return themeLabel(label);
  },
  en: label,
  kind,
});

export const TOKENS: readonly TokenDef[] = [
  t('--color-bg', 'general', 'Window background'),
  t('--color-surface', 'general', 'Surface'),
  t('--color-surface-raised', 'general', 'Raised surface'),
  t('--color-text', 'general', 'Text'),
  t('--color-muted', 'general', 'Muted text'),
  t('--color-border', 'general', 'Border'),
  t('--color-accent', 'general', 'Accent'),
  t('--color-accent-text', 'general', 'Text on accent'),
  t('--color-focus', 'general', 'Focus ring'),
  t('--color-selection', 'general', 'Selection (menus, lists)'),
  t('--color-selection-text', 'general', 'Text on selection'),
  t('--color-danger', 'general', 'Danger'),
  t('--color-on-danger', 'general', 'Text on danger'),
  t('--color-danger-bg', 'general', 'Error panel background'),
  t('--color-danger-text', 'general', 'Error panel text'),
  t('--color-favorite', 'general', 'Favourite star'),
  t('--color-search-hit', 'general', 'Search hit background'),
  t('--color-splitter', 'general', 'Splitter'),
  t('--color-splitter-active', 'general', 'Splitter (dragging)'),
  t('--color-overview-bg', 'general', 'Image overview background'),
  t('--color-overview-tile', 'general', 'Image overview tile'),
  t('--color-overview-text', 'general', 'Image overview text'),
  t('--color-backdrop', 'general', 'Dialog backdrop'),
  t('--shadow-popup', 'general', 'Popup shadow', 'shadow'),
  t('--color-menu-bg', 'general', 'Menu background (Actions menu, folder menu)'),
  t('--color-menu-text', 'general', 'Menu text (Actions menu, folder menu)'),

  t('--color-list-bg', 'list', 'Background'),
  t('--color-list-text', 'list', 'Text'),
  t('--color-list-border', 'list', 'Lines'),
  t('--color-list-row-border', 'list', 'Row lines'),
  t('--color-list-header-bg', 'list', 'Column header background'),
  t('--color-list-header-text', 'list', 'Column header text'),
  t('--color-row-hover', 'list', 'Row under the mouse'),
  t('--color-group-alt-bg', 'list', 'Every other group (duplicates)'),
  t('--color-diff-added', 'list', 'Compare: added lines'),
  t('--color-diff-removed', 'list', 'Compare: removed lines'),
  t('--color-diff-changed', 'list', 'Compare: changed lines'),
  t('--color-cursor-bg', 'list', 'Cursor background'),
  t('--color-cursor-text', 'list', 'Cursor text'),
  t('--color-cursor-inactive-bg', 'list', 'Cursor background, inactive panel'),
  t('--color-cursor-inactive-text', 'list', 'Cursor text, inactive panel'),
  t('--color-marked', 'list', 'Marked text'),
  t('--color-marked-bg', 'list', 'Marked background'),
  t('--color-cursor-marked-text', 'list', 'Marked text under the cursor'),
  t('--color-hidden-text', 'list', 'Hidden entries'),
  t('--color-symlink-text', 'list', 'Symbolic links'),
  t('--color-error-text', 'list', 'Unreadable entries'),
  t('--font-list', 'list', 'Font', 'font'),
  t('--font-size-list', 'list', 'Font size', 'length'),

  t('--color-icon-folder', 'icons', 'Folders'),
  t('--color-icon-document', 'icons', 'Documents'),
  t('--color-icon-image', 'icons', 'Images'),
  t('--color-icon-video', 'icons', 'Videos'),
  t('--color-icon-audio', 'icons', 'Audio'),
  t('--color-icon-archive', 'icons', 'Archives'),
  t('--color-icon-code', 'icons', 'Code'),
  t('--color-icon-executable', 'icons', 'Programs'),

  t('--color-active-list-bg', 'activePanel', 'List background'),
  t('--color-active-list-text', 'activePanel', 'List text'),
  t('--color-active-list-header-bg', 'activePanel', 'Column header background'),
  t('--color-active-list-border', 'activePanel', 'List lines'),
  t('--color-active-list-row-border', 'activePanel', 'Row lines'),
  t('--color-active-marked', 'activePanel', 'Marked text'),
  t('--color-active-marked-bg', 'activePanel', 'Marked background'),
  t('--color-active-marked-icon', 'activePanel', 'Marked icon'),
  t('--color-active-panel-accent', 'activePanel', 'Accent line'),
  t('--color-active-header-bg', 'activePanel', 'Header background'),
  t('--color-active-panel-tab-bg', 'activePanel', 'Selected tab background'),
  t('--color-active-panel-tab-text', 'activePanel', 'Selected tab text'),

  t('--color-header-bg', 'header', 'Background'),
  t('--color-header-text', 'header', 'Text'),
  t('--color-header-border', 'header', 'Border'),
  t('--color-header-input-bg', 'header', 'Input background'),
  t('--color-header-input-text', 'header', 'Input text'),
  t('--color-header-input-border', 'header', 'Input border'),
  t('--color-tab-text', 'header', 'Tab text'),
  t('--color-tab-selected-bg', 'header', 'Selected tab background'),
  t('--color-tab-selected-text', 'header', 'Selected tab text'),
  t('--color-header-focus', 'header', 'Focus ring'),

  t('--color-footer-bg', 'footer', 'Background'),
  t('--color-footer-text', 'footer', 'Text'),
  t('--color-status-marked', 'footer', 'Marked values in the status line'),
  t('--color-footer-border', 'footer', 'Border'),
  t('--color-footer-button-bg', 'footer', 'Button background'),
  t('--color-footer-button-text', 'footer', 'Button text'),
  t('--color-footer-button-border', 'footer', 'Button border'),
  t('--color-shortcut-bg', 'footer', 'Shortcut badge background'),
  t('--color-shortcut-text', 'footer', 'Shortcut badge text'),
  t('--color-footer-error-text', 'footer', 'Warning text'),
  t('--color-footer-focus', 'footer', 'Focus ring'),
  t('--color-footer-accent', 'footer', 'Accent (busy, attention)'),
  t('--color-task-bar', 'footer', 'Progress on the Tasks button'),
  t('--color-badge-bg', 'footer', 'Count badge background (Tasks)'),
  t('--color-badge-text', 'footer', 'Count badge text (Tasks)'),

  t('--color-shell-bg', 'shell', 'Background'),
  t('--color-shell-text', 'shell', 'Text'),
  t('--color-shell-prompt', 'shell', 'Prompt (folder)'),
  t('--color-shell-error-text', 'shell', 'Error output'),
  t('--color-shell-info-text', 'shell', 'Messages (exit code …)'),
  t('--color-shell-border', 'shell', 'Border'),
  t('--color-terminal-bg', 'shell', 'Terminal background'),
  t('--color-terminal-text', 'shell', 'Terminal text'),
  t('--color-terminal-cursor', 'shell', 'Terminal cursor'),
  t('--color-terminal-selection', 'shell', 'Terminal selection'),

  t('--color-dialog-bg', 'dialog', 'Background'),
  t('--color-dialog-text', 'dialog', 'Text'),
  t('--color-dialog-border', 'dialog', 'Border'),
  t('--color-input-bg', 'dialog', 'Input background'),
  t('--color-input-text', 'dialog', 'Input text'),
  t('--color-input-border', 'dialog', 'Input border'),
  t('--color-button-bg', 'dialog', 'Button background'),
  t('--color-button-text', 'dialog', 'Button text'),
  t('--color-button-border', 'dialog', 'Button border'),
  t('--color-button-primary-bg', 'dialog', 'Primary button background'),
  t('--color-button-primary-text', 'dialog', 'Primary button text'),
  t('--color-dialog-focus', 'dialog', 'Focus ring'),
  t('--color-dialog-danger-text', 'dialog', 'Warning text in dialogs'),

  t('--color-scrollbar-track', 'scrollbar', 'Track'),
  t('--color-scrollbar-thumb', 'scrollbar', 'Thumb'),
  t('--color-scrollbar-thumb-border', 'scrollbar', 'Thumb border'),
  t('--color-scrollbar-thumb-active', 'scrollbar', 'Thumb (hover, dragging)'),

  t('--color-tooltip-bg', 'tooltip', 'Background'),
  t('--color-tooltip-text', 'tooltip', 'Text'),
  t('--color-tooltip-input-bg', 'tooltip', 'Input background'),
  t('--color-tooltip-input-text', 'tooltip', 'Input text'),
  t('--color-usage-1', 'usage', 'Chart colour 1'),
  t('--color-usage-2', 'usage', 'Chart colour 2'),
  t('--color-usage-3', 'usage', 'Chart colour 3'),
  t('--color-usage-4', 'usage', 'Chart colour 4'),
  t('--color-usage-5', 'usage', 'Chart colour 5'),
  t('--color-usage-6', 'usage', 'Chart colour 6'),
  t('--color-usage-7', 'usage', 'Chart colour 7'),
  t('--color-usage-8', 'usage', 'Chart colour 8'),
  t('--color-usage-files', 'usage', 'Small files (together)'),
  t('--color-usage-rest', 'usage', 'Small entries (rest)'),
  t('--color-usage-unreadable', 'usage', 'Unreadable folders'),
  t('--color-usage-free', 'usage', 'Free space'),
  t('--color-usage-uncounted', 'usage', 'Not counted'),
  t('--color-usage-bar', 'usage', 'Share bar in the list'),
];

export const TOKEN_NAMES: ReadonlySet<string> = new Set(TOKENS.map((d) => d.name));

export function tokenDef(name: string): TokenDef | undefined {
  return TOKENS.find((d) => d.name === name);
}
