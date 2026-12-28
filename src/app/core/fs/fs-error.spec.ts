import { describeFsError, toFsError } from './fs-error';
import { formatSize } from '../../shared/format';

describe('toFsError', () => {
  it('passes through backend errors', () => {
    expect(toFsError({ code: 'not_found', message: 'gone', path: 'C:\\Daten' })).toEqual({
      code: 'not_found',
      message: 'gone',
      path: 'C:\\Daten',
    });
  });

  it('maps unknown codes and plain errors to "unknown"', () => {
    expect(toFsError({ code: 'weird', message: 'x' }).code).toBe('unknown');
    expect(toFsError(new Error('boom'))).toEqual({ code: 'unknown', message: 'boom', path: null });
    expect(toFsError('text').message).toBe('text');
  });

  it('describes every error code', () => {
    expect(describeFsError(toFsError({ code: 'permission_denied', message: '' }))).toContain(
      'Access denied',
    );
    expect(describeFsError(toFsError('x'))).toBeTruthy();
    // the editor (design 090): own texts in every language, with what the message names
    const editor = [
      'file_too_large',
      'not_text',
      'changed_on_disk',
      'unmappable_char',
      'save_interrupted',
      'save_incomplete',
      'too_many_editors',
    ];
    for (const code of editor) {
      const e = toFsError({ code, message: '€ (3:14)', path: '/data/.fnf-edit-0-x.part' });
      expect(e.code).toBe(code);
      expect(describeFsError(e)).not.toBe(describeFsError(toFsError('x')));
    }
    const describe = (code: string) =>
      describeFsError(toFsError({ code, message: '€ (3:14)', path: '/data/x.part' }));
    expect(describe('unmappable_char')).toContain('€ (3:14)');
    expect(describe('save_interrupted')).toContain('/data/x.part');
    // the live colour editor (design 084): own texts, not Rust's technical message
    for (const code of ['window_not_allowed', 'invalid_message']) {
      const e = toFsError({ code, message: 'technical' });
      expect(e.code).toBe(code);
      expect(describeFsError(e)).toMatch(/window/);
    }
  });
});

describe('formatSize', () => {
  it('formats bytes with binary units', () => {
    expect(formatSize(null)).toBe('');
    expect(formatSize(0)).toBe('0 B');
    expect(formatSize(1023)).toBe('1023 B');
    expect(formatSize(1536)).toBe('1.5 KB');
    expect(formatSize(50 * 1024 * 1024)).toBe('50 MB');
  });
});
