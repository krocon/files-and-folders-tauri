import { NO_MODIFIERS } from '../../../core/actions/shortcut';
import { BUTTON_SETS, modifierSet, ModifierSet, setsForPlatform } from './button-config';

describe('button configuration', () => {
  it('has six known actions per modifier set, View first: no button moves while a key is held', () => {
    for (const set of Object.keys(BUTTON_SETS) as ModifierSet[]) {
      expect(BUTTON_SETS[set], set).toHaveLength(6);
      expect(BUTTON_SETS[set][0], set).toBe('OPEN_VIEW_DLG');
    }
    expect(BUTTON_SETS.default).toEqual([
      'OPEN_VIEW_DLG',
      'OPEN_EDIT_DLG',
      'OPEN_COPY_DLG',
      'OPEN_MOVE_DLG',
      'OPEN_MKDIR_DLG',
      'OPEN_DELETE_DLG',
    ]);
    expect(BUTTON_SETS.shift[3]).toBe('OPEN_RENAME_DLG');
    // Ctrl/⌘/⌃+F4 is the built-in editor
    expect(BUTTON_SETS.ctrl[1]).toBe('OPEN_INTERNAL_EDITOR');
    expect(BUTTON_SETS.cmd[1]).toBe('OPEN_INTERNAL_EDITOR');
  });

  it('picks the set for the held modifiers (⌘ > Alt > Shift; Ctrl on Windows/Linux)', () => {
    expect(modifierSet(NO_MODIFIERS, 'macos')).toBe('default');
    expect(modifierSet({ ...NO_MODIFIERS, shift: true }, 'macos')).toBe('shift');
    expect(modifierSet({ ...NO_MODIFIERS, alt: true, shift: true }, 'linux')).toBe('alt');
    expect(modifierSet({ ...NO_MODIFIERS, mod: true, alt: true }, 'macos')).toBe('cmd');
    expect(modifierSet({ ...NO_MODIFIERS, mod: true }, 'windows')).toBe('ctrl');
  });

  it('macOS has a set for ⌃, too, after ⌘ and before ⌥', () => {
    expect(modifierSet({ ...NO_MODIFIERS, ctrl: true }, 'macos')).toBe('ctrl');
    expect(modifierSet({ ...NO_MODIFIERS, ctrl: true, alt: true }, 'macos')).toBe('ctrl');
    expect(modifierSet({ ...NO_MODIFIERS, ctrl: true, mod: true }, 'macos')).toBe('cmd');
    expect(setsForPlatform('macos')).toEqual(['default', 'shift', 'cmd', 'ctrl', 'alt']);
    expect(setsForPlatform('linux')).toEqual(['default', 'shift', 'ctrl', 'alt']);
  });
});
